// The server code of the site. It answers /api/chat, and Cloudflare serves every other address from dist.
// The API key stays here as a Cloudflare secret, so visitors never see it.
import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "./prompt";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CHAT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  ANTHROPIC_API_KEY?: string;
}

const MODEL = "claude-haiku-5-5";
const MAX_BODY = 20_000; // characters
const MAX_MESSAGES = 11;
const MAX_TEXT = { user: 500, assistant: 3000 }; // the chat box also stops at 500

const fail = (status: number, error: string) => Response.json({ error }, { status });

// Returns null if the request does not look like one from our chat box
function readMessages(body: string): Anthropic.MessageParam[] | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  const list = (data as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_MESSAGES) return null;
  const messages: Anthropic.MessageParam[] = [];
  for (const item of list) {
    const role: unknown = item?.role;
    const content: unknown = item?.content;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim() || content.length > MAX_TEXT[role]) return null;
    messages.push({ role, content });
  }
  if (messages[0].role !== "user" || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

async function chat(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return fail(405, "Use POST");
  // Stops other websites from using our chat
  if (request.headers.get("Origin") !== new URL(request.url).origin) return fail(403, "Not allowed");
  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (!(await env.CHAT_LIMIT.limit({ key: visitor })).success) return fail(429, "Too many messages");
  const body = await request.text();
  const messages = body.length > MAX_BODY ? null : readMessages(body);
  if (!messages) return fail(400, "Bad message");
  if (!env.ANTHROPIC_API_KEY) return fail(503, "The AI chat is off");

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, timeout: 10_000, maxRetries: 1 });
  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 800,
      // Short answers from known facts do not need thinking, and visitors wait less
      thinking: { type: "disabled" },
      output_config: { effort: "low" },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
    });
    const reply = response.content.map((block) => (block.type === "text" ? block.text : "")).join("").trim();
    // A refusal or a cut-off answer is not useful, so the page shows a prepared answer instead
    if (response.stop_reason !== "end_turn" || !reply) {
      console.error("No usable answer:", response.stop_reason);
      return fail(502, "No answer");
    }
    return Response.json({ reply });
  } catch (error) {
    // Log the kind of error only, never what the visitor wrote
    if (error instanceof Anthropic.AuthenticationError) console.error("Claude did not accept the API key");
    else if (error instanceof Anthropic.RateLimitError) console.error("Claude rate or spending limit reached");
    else if (error instanceof Anthropic.APIError) console.error("Claude API error:", error.status);
    else console.error("Chat failed:", error instanceof Error ? error.name : "unknown");
    return fail(502, "No answer");
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname === "/api/chat") return chat(request, env);
    return env.ASSETS.fetch(request);
  },
};
