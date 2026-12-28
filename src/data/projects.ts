// Projects, newest first. One job for one client is one project, no matter how many photos it has.
// Pictures go in public/assets/projects.
// If you replace a picture but keep its name, raise the ?v= number so browsers load the new one.
import { services } from "./services";

export interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Pair {
  before: Picture;
  after: Picture;
}

export interface Project {
  slug: string; // the end of the page address, such as /projects/shirt-crease-cleanup/. Do not change it after you share it.
  title: string;
  service: string; // the id of its main service in services.ts
  onHomePage?: boolean; // the home page has room for three
  pairs?: Pair[]; // before and after pictures. The card shows the first pair.
  pictures?: Picture[]; // other pictures. Without a pair, the card shows the first one.
  video?: { youtube: string; vertical?: boolean }; // any YouTube link. "Unlisted" works, "Private" does not.
  needed: string;
  did: string;
  result: string;
  link?: { text: string; url: string };
  review?: string; // the name in reviews.ts
}

const picture = (width: number, height: number) => (src: string, alt: string): Picture => ({
  src: "/assets/projects/" + src, alt, width, height,
});
const tall = picture(640, 720);
const wide = picture(960, 600);

export const projects: Project[] = [
  {
    slug: "graduation-photo-retouch",
    title: "Graduation photo retouch",
    service: "photo-editing",
    onHomePage: true,
    pairs: [{
      before: tall("graduation-before.webp?v=2", "Graduation photo with stray hairs"),
      after: tall("graduation-after.webp?v=2", "Same photo with neat hair and a brighter smile"),
    }],
    needed: "A graduation photo without stray hairs.",
    did: "We cleaned up the hair and brightened the smile.",
    result: "A neat portrait that still looks like the same person.",
    review: "u/idkkkidccc",
  },
  {
    slug: "shirt-crease-cleanup",
    title: "Shirt crease cleanup",
    service: "photo-editing",
    onHomePage: true,
    pairs: [{
      before: tall("shirt-before.webp?v=3", "Black shirt with creases"),
      after: tall("shirt-after.webp?v=3", "Same shirt with the creases smoothed"),
    }],
    needed: "A good photo, but the shirt had deep creases.",
    did: "We smoothed the creases and kept the natural folds.",
    result: "The shirt looks freshly ironed.",
    review: "u/spacebearx0x",
  },
  {
    slug: "background-and-shadow-removal",
    title: "Background and shadow removal",
    service: "photo-editing",
    onHomePage: true,
    pairs: [{
      before: tall("product-before.webp?v=3", "Product jar on gray with a shadow"),
      after: tall("product-after.webp?v=2", "Same jar on clean white"),
    }],
    needed: "A product photo on plain white.",
    did: "We removed the gray background and the shadow.",
    result: "A clean picture, ready for an online shop.",
  },
  {
    slug: "hand-drawing-turned-into-a-logo",
    title: "Hand drawing turned into a logo",
    service: "photo-editing",
    pairs: [{
      before: wide("cat-before.webp?v=2", "Cat face drawn on black leather"),
      after: wide("cat-after.webp?v=2", "Same cat face as a clean digital logo"),
    }],
    needed: "A digital version of a cat drawn on black leather.",
    did: "We redrew it with clean lines and solid colors.",
    result: "A logo file made from the original drawing.",
  },
  {
    slug: "deebugger-studios-website",
    title: "Deebugger Studios website",
    service: "business-website",
    pictures: [{ src: "/assets/this-website.webp?v=4", alt: "Top of the Deebugger Studios website", width: 960, height: 600 }],
    needed: "Our own site, to show our work and take quote requests.",
    did: "We designed and coded it ourselves.",
    result: "The site you are on now.",
    link: { text: "View the code", url: "https://github.com/andreaorbase/deebugger_studios" },
  },
];

// Stop the build on a mistake that would break a page
for (const p of projects) {
  if (!services.some((s) => s.id === p.service)) throw new Error(`Project "${p.slug}": no service has the id "${p.service}"`);
  if (services.some((s) => s.id === p.slug)) throw new Error(`Project "${p.slug}": a service page already uses this address`);
  if (!p.pairs?.length && !p.pictures?.length) throw new Error(`Project "${p.slug}": add a pair or a picture for the card`);
}

export const projectsFor = (serviceId: string) => projects.filter((p) => p.service === serviceId);
