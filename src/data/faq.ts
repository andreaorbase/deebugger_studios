// Questions and answers for the FAQ page. Prices come from services.ts, so they never go out of date here.
// Start each answer with the direct answer: search engines and AI tools often quote the first sentence.
import { CONFIG } from "../config";
import { pesos, services } from "./services";

export interface Question {
  q: string;
  a: string;
  link?: { text: string; url: string };
}

function price(id: string) {
  const amount = services.find((s) => s.id === id)!.pesos!;
  const dollars = amount / CONFIG.pesosPerDollar;
  return `${pesos(amount)} (about $${dollars < 10 ? dollars.toFixed(2) : Math.round(dollars)})`;
}

export const faq: { id: string; title: string; questions: Question[] }[] = [
  {
    id: "photo",
    title: "Photo editing",
    questions: [
      { q: "How much does photo editing cost?", a: `Photo editing starts at ${price("photo-editing")} per photo. The exact price depends on the work in the photo, and you get a quote before you pay.`, link: { text: "See all prices", url: "/prices/" } },
      { q: "How long does photo editing take?", a: "Photo edits take less than 24 hours, or sooner if it is urgent. Tell us your deadline when you ask for a quote." },
      { q: "Can you fix a photo that AI edited badly?", a: "Yes. We fix AI edits by hand in Photoshop, such as skin that looks like plastic, a face that changed or details that look wrong. Send us the AI version, and the original photo if you have it." },
      { q: "Will my photo still look natural after editing?", a: "Yes. We change what you ask for and keep the real details, such as skin and fabric texture. You see a preview before you pay, so you can check it first.", link: { text: "Compare before and after", url: "/projects/photo-editing/" } },
      { q: "Can you retouch a graduation photo?", a: "Yes. We can remove stray hairs, smooth the skin lightly, soften lines under the eyes and correct the tooth color, and you still look like yourself.", link: { text: "See a graduation photo retouch", url: "/projects/graduation-photo-retouch/" } },
      { q: "Can you remove wrinkles from clothes in a photo?", a: "Yes. We smooth the creases and keep the natural folds, logos and fabric texture, so the clothes look freshly ironed.", link: { text: "See a shirt crease cleanup", url: "/projects/shirt-crease-cleanup/" } },
      { q: "Can you remove the background from a product photo?", a: "Yes. We can remove the background and the shadow and put the product on clean white, ready for an online shop.", link: { text: "See a background removal", url: "/projects/background-and-shadow-removal/" } },
      { q: "Can you turn a drawing into a digital logo?", a: "Yes. Send a photo of your drawing, and we turn it into clean digital art for a logo or business card. We can keep its hand-drawn look.", link: { text: "See a drawing turned into a logo", url: "/projects/hand-drawing-turned-into-a-logo/" } },
    ],
  },
  {
    id: "video",
    title: "Video and social media",
    questions: [
      { q: "How much does video editing cost?", a: `Video editing starts at ${price("video-editing")} per video. Send us your clips and tell us what you want, and we reply with an exact price.` },
      { q: "What kinds of videos do you edit?", a: "We edit Reels, TikToks, YouTube Shorts and event videos. We can also add captions and clean up the audio." },
      { q: "How fast can you edit a Reel or TikTok?", a: "Video edits take less than 24 hours, or sooner if it is urgent. Send your deadline with your clips." },
      { q: "Do you design Instagram carousels and slideshows?", a: `Yes. Slideshows, social media packs and simple motion graphics start at ${price("multimedia-editing")} per project.`, link: { text: "See an Instagram carousel", url: "/projects/birthday-instagram-carousel/" } },
    ],
  },
  {
    id: "websites",
    title: "Websites and software",
    questions: [
      { q: "How much does a small business website cost?", a: `A small business website starts at ${price("business-website")}. That includes a few simple pages for phones and computers, your menu, products or portfolio, and basic SEO and analytics.`, link: { text: "See websites we made", url: "/projects/business-website/" } },
      { q: "How long does it take to build a website?", a: "It depends on the pages and features you need. We agree on a date with you before we start." },
      { q: "Do you make custom software?", a: "Yes. We build booking systems, internal tools and other software for the way your business works. Describe your idea and we send you a price.", link: { text: "See software we made", url: "/projects/custom-software/" } },
    ],
  },
  {
    id: "ordering",
    title: "Ordering and payment",
    questions: [
      { q: "Do I pay before I see the work?", a: "No. We show you a preview first. If you like it, you pay, and then we send the final files." },
      { q: "How can I pay?", a: "You can pay by PayPal, GCash, Maya, GoTyme or bank transfer." },
      { q: "Are revisions free?", a: "Small revisions are free. Look at the preview and tell us what to change." },
      { q: "How do I send my files?", a: "Paste a link from Google Drive, Dropbox or anywhere else into the quote form. You do not need an account with us." },
      { q: "Can I get the editable files too?", a: "Yes. We send the final output, plus the editable files if you want them." },
      { q: "Do you work with clients outside the Philippines?", a: "Yes. We work online with clients in the Philippines and worldwide." },
    ],
  },
];
