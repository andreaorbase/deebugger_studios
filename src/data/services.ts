// Services and their starting prices in pesos.
// The id is the link for Reddit posts, such as /#video-editing. Do not change it after you share it.
export interface Service {
  id: string;
  name: string;
  icon: string; // from src/components/Icons.astro
  pesos: number;
}

export interface EditingService extends Service {
  unit: string;
  what: string;
}

export interface WebsiteService extends Service {
  includes: string[];
}

export const editing: EditingService[] = [
  {
    id: "photo-editing",
    name: "Photo editing",
    icon: "i-photo",
    pesos: 150,
    unit: "per photo",
    what: "Retouching, color correction, background removal",
  },
  {
    id: "video-editing",
    name: "Video editing",
    icon: "i-video",
    pesos: 200,
    unit: "per video",
    what: "Reels, TikToks, Shorts, events, captions, audio cleanup",
  },
  {
    id: "multimedia-editing",
    name: "Multimedia editing",
    icon: "i-layers",
    pesos: 300,
    unit: "per project",
    what: "Slideshows, social media packs, simple motion graphics",
  },
];

export const website: WebsiteService = {
  id: "business-website",
  name: "Small business website",
  icon: "i-browser",
  pesos: 2500,
  includes: [
    "Up to 5 pages, made for phones and computers",
    "Your menu, products or portfolio",
    "Basic SEO and analytics",
  ],
};

export const services: Service[] = [...editing, website];
