// The server code of the site. It answers /api/chat, and Cloudflare serves every other address from dist.
// The AI is Cloudflare Workers AI, which is free up to a daily amount and needs no API key.
import { SYSTEM_PROMPT } from "./prompt";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

interface AIResponse {
  choices?: { message?: { content?: string | null }; finish_reason?: string }[];
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CHAT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  AI?: { run(model: string, input: object): Promise<AIResponse> };
}

// Some models need a paid plan. Before you change this, read the Workers AI pricing page.
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const MAX_BODY = 20_000; // characters
const MAX_MESSAGES = 11;
const MAX_TEXT = { user: 500, assistant: 3000 }; // the chat box also stops at 500

const fail = (status: number, error: string) => Response.json({ error }, { status });

// Returns null if the request does not look like one from our chat box
function readMessages(body: string): Message[] | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  const list = (data as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || list.length === 0 || list.length > MAX_MESSAGES) return null;
  const messages: Message[] = [];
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
  if (!env.AI) return fail(503, "The AI chat is off");

  try {
    const response = await env.AI.run(MODEL, {
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_completion_tokens: 800,
      // Short answers from known facts do not need thinking, which would use up the free amount faster
      chat_template_kwargs: { enable_thinking: false },
    });
    const choice = response.choices?.[0];
    const reply = choice?.message?.content?.trim();
    // A cut-off answer is not useful, so the page shows a prepared answer instead
    if (!reply || choice?.finish_reason !== "stop") {
      console.error("No usable answer:", choice?.finish_reason);
      return fail(502, "No answer");
    }
    return Response.json({ reply });
  } catch (error) {
    // This also happens when the free amount for the day is used up.
    // The error comes from Cloudflare and does not hold what the visitor wrote.
    console.error("AI error:", error instanceof Error ? error.message : "unknown");
    return fail(502, "No answer");
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname === "/api/chat") return chat(request, env);
    return env.ASSETS.fetch(request);
  },
};
