// Services and their starting prices in pesos.
// The id is the link for Reddit posts, such as /#video-editing or /projects/video-editing/. Do not change it after you share it.
export interface Service {
  id: string;
  name: string;
  shortName: string; // for the buttons on the Projects pages
  group: "Create" | "Build";
  icon: string; // from src/components/Icons.astro
  pesos: number | null; // null shows "Ask for a quote"
  unit?: string;
  what: string;
  includes?: string[]; // only for the Build group
}

export const services: Service[] = [
  {
    id: "photo-editing",
    name: "Photo editing",
    shortName: "Photo",
    group: "Create",
    icon: "i-photo",
    pesos: 150,
    unit: "per photo",
    what: "Retouching, color correction, background removal",
  },
  {
    id: "video-editing",
    name: "Video editing",
    shortName: "Video",
    group: "Create",
    icon: "i-video",
    pesos: 200,
    unit: "per video",
    what: "Reels, TikToks, Shorts, events, captions, audio cleanup",
  },
  {
    id: "multimedia-editing",
    name: "Multimedia editing",
    shortName: "Multimedia",
    group: "Create",
    icon: "i-layers",
    pesos: 300,
    unit: "per project",
    what: "Slideshows, social media packs, simple motion graphics",
  },
  {
    id: "business-website",
    name: "Small business website",
    shortName: "Websites",
    group: "Build",
    icon: "i-browser",
    pesos: 2500,
    what: "Websites for your menu, products or portfolio, made for phones and computers",
    includes: [
      "Up to 5 pages, made for phones and computers",
      "Your menu, products or portfolio",
      "Basic SEO and analytics",
    ],
  },
  {
    id: "custom-software",
    name: "Custom software",
    shortName: "Custom software",
    group: "Build",
    icon: "i-terminal",
    pesos: null,
    what: "Booking systems, internal tools and other software made for your business",
    includes: ["Booking systems and internal tools", "Made for the way your business works"],
  },
];

export const serviceGroups = (["Create", "Build"] as const).map((name) => ({
  name,
  services: services.filter((s) => s.group === name),
}));

export const pesos = (n: number) => "₱" + n.toLocaleString("en-US");

// Opens the quote form with the service, and the project if there is one, already filled in
export function quoteLink(serviceId: string, projectTitle?: string) {
  const query = new URLSearchParams({ service: serviceId });
  if (projectTitle) query.set("project", projectTitle);
  return `/?${query}#send`;
}
