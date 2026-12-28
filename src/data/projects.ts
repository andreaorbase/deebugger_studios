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
  searchText?: string; // the text under the title in Google, up to 155 characters. Without it, the page joins needed, did and result.
  service: string; // the id of its main service in services.ts
  homeSpot?: number; // its place on the home page, 1 to 6. Pick different kinds of work.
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
const smallWide = picture(600, 375);

export const projects: Project[] = [
  {
    slug: "tacloban-commute-guide",
    title: "KomyuTac commute guide",
    searchText: "A web app for Tacloban City commuters: jeepney and multicab routes, stops and fares on a map. Custom software by Deebugger Studios.",
    service: "custom-software",
    homeSpot: 4,
    pictures: [wide("komyutac.webp", "Three phone screens of KomyuTac: a map of Tacloban City, the list of routes and one jeepney route")],
    needed: "An easy way for commuters in Tacloban City to know which jeepney or multicab to take, where to get on and off, and the fare.",
    did: "We are building a web app with a map, a place search and the city's official routes. Routes and fares come from official LTFRB documents.",
    result: "A working app that is online now. It is still in development, and we are adding more route details.",
    link: { text: "Open KomyuTac", url: "https://komyutac.vercel.app" },
  },
  {
    slug: "water-refilling-station-app",
    title: "Water refilling station app",
    searchText: "Custom point-of-sale app for a water refilling station: orders, expenses, customer balances and sales reports, even with no signal.",
    service: "custom-software",
    pictures: [wide("water-station-app.webp", "Three phone screens of the water station app design with sample data: products, sales today and expenses today")],
    needed: "One shared record of orders for a water refilling station in Northern Samar. It had to work on Android phones and iPhones, even with no signal.",
    did: "We built a web app that installs on the phone. Staff can log orders, expenses and unpaid balances offline, and the phones sync when they are online again.",
    result: "One app for daily orders, expenses and sales reports. The pictures show the app design with sample data.",
  },
  {
    slug: "lechon-business-website",
    title: "Alzar's Lechon Haus website",
    searchText: "Website for a lechon business in Allen, Northern Samar, with a price list, photo gallery and orders through Messenger.",
    service: "business-website",
    homeSpot: 2,
    pictures: [wide("lechon-website.webp", "Top of the Alzar's Lechon Haus website, with lechon belly, starting prices and a Messenger order button")],
    needed: "A website for a lechon business in Allen, Northern Samar, where customers can see the prices and order through Messenger.",
    did: "We designed and built the site with a size and price picker, a photo gallery and the steps to order. The order buttons open a Messenger chat.",
    result: "A live site where customers can pick a size, see who it feeds and send an order.",
    link: { text: "Visit the website", url: "https://alzars-lechon-haus.vercel.app" },
  },
  {
    slug: "creative-portfolio-website",
    title: "Christine Guarda portfolio website",
    searchText: "Portfolio website for a communication student: writing, film, radio and design work in a newspaper-style layout.",
    service: "business-website",
    pictures: [wide("portfolio-website.webp", "Works page of the Christine Guarda portfolio website in a newspaper style, with blue headings on cream")],
    needed: "A portfolio website for Christine Guarda, a communication student, with writing, film, radio and design work in one place.",
    did: "We designed and built a site that looks like a newspaper front page. The works are sorted by type, so visitors can find them quickly.",
    result: "A live portfolio with academic work, personal work and a resume.",
    link: { text: "Visit the website", url: "https://christine-guarda.vercel.app" },
  },
  {
    slug: "birthday-instagram-carousel",
    title: "Birthday Instagram carousel design",
    searchText: "Custom birthday Instagram carousel design from a photoshoot: a seamless, swipeable IG layout. For clients in the Philippines and worldwide.",
    service: "multimedia-editing",
    homeSpot: 6,
    pictures: [picture(2000, 500)("birthday-carousel.webp", "Seamless birthday Instagram carousel design with photoshoot pictures and brown fur texture, blurred for privacy")],
    needed: "A birthday Instagram carousel made from photoshoot pictures. The client sent a leopard-print IG carousel layout and asked for the same vibe.",
    did: "We designed a custom layout with fur texture, photo frames, a playing card, zodiac text and a birthday line. The background runs from one slide to the next.",
    result: "A seamless carousel that splits into slides, for a birthday post on Instagram. We blurred it here for privacy.",
  },
  {
    slug: "graduation-photo-retouch",
    title: "Graduation photo retouch",
    searchText: "Graduation photo editing: stray hair removal, natural skin smoothing and teeth whitening. Grad pic retouching for clients in the Philippines and worldwide.",
    service: "photo-editing",
    homeSpot: 1,
    pairs: [{
      before: tall("graduation-before.webp?v=2", "Graduation photo before retouching, with stray hairs"),
      after: tall("graduation-after.webp?v=2", "Graduation photo after retouching, with smooth, darker hair and whiter teeth"),
    }],
    needed: "Graduation photo editing for extra prints of a studio portrait. The client asked for no stray hairs, smoother and darker hair, softer lines under the eyes and smooth skin where needed.",
    did: "We removed the stray hairs, then smoothed and darkened the hair. We softened the under-eye lines, smoothed the skin lightly and corrected the tooth color.",
    result: "A neat, natural grad pic that still looks like the same person.",
    review: "u/idkkkidccc",
  },
  {
    slug: "shirt-crease-cleanup",
    title: "Shirt crease cleanup",
    searchText: "Remove wrinkles from clothes in a photo: natural-looking shirt crease removal and photo retouching for clients in the Philippines and worldwide.",
    service: "photo-editing",
    pairs: [{
      before: tall("shirt-before.webp?v=3", "Black shirt with creases before photo retouching"),
      after: tall("shirt-after.webp?v=3", "Same black shirt after wrinkle removal, with natural folds"),
    }],
    needed: "Shirt wrinkles removed from a photo. The client asked for a natural-looking edit with no AI.",
    did: "We smoothed the creases and kept the natural folds, the logo and the fabric texture.",
    result: "The shirt looks freshly ironed, and the photo still looks real.",
    review: "u/spacebearx0x",
  },
  {
    slug: "background-and-shadow-removal",
    title: "Background and shadow removal",
    service: "photo-editing",
    homeSpot: 3,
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
    title: "Hand-drawn cat and dog logo",
    searchText: "Turn a hand drawing into a digital logo: cat and dog art cleaned up for a logo and business cards. For clients in the Philippines and worldwide.",
    service: "photo-editing",
    homeSpot: 5,
    pairs: [{
      before: wide("cat-before.webp?v=2", "Cat face drawn on black leather"),
      after: wide("cat-after.webp?v=2", "Same cat face as a clean digital logo"),
    }, {
      before: smallWide("cat-body-before.webp", "Curly cat body drawn in chalk"),
      after: smallWide("cat-body-after.webp", "Finished cat logo with its face and curly body on blue"),
    }, {
      before: smallWide("dog-before.webp", "Dog face drawn on black paper"),
      after: smallWide("dog-after.webp", "Same dog face as a clean digital logo"),
    }, {
      before: smallWide("dog-body-before.webp", "Fluffy dog body drawn in chalk"),
      after: smallWide("dog-body-after.webp", "Finished dog logo with its face and fluffy body on pink"),
    }],
    needed: "A logo for business cards, made from the client's own cat and dog drawings. It had to keep its hand-drawn look, with even lighting, a plain black background and each head placed on its body. AI tools kept changing the drawings.",
    did: "We turned each drawing into clean digital art with solid colors, a chalky line and a plain black background. Then we joined the heads and the bodies.",
    result: "A matching cat and dog logo set that still looks drawn by hand.",
  },
  {
    slug: "product-label-number-change",
    title: "Product label number change",
    service: "photo-editing",
    pairs: [{
      before: picture(660, 540)("barcode-before.webp", "Product label with the old barcode number"),
      after: picture(660, 540)("barcode-after.webp", "Same label with the new barcode number"),
    }],
    needed: "New barcode numbers on a photo of a product label.",
    did: "We replaced the numbers and matched the original font, size and angle.",
    result: "The new numbers look like part of the original photo.",
  },
  {
    slug: "eye-alignment-retouch",
    title: "Eye alignment retouch",
    searchText: "Fix uneven eyes in a photo: natural eye alignment and gaze correction for formal portraits. For clients in the Philippines and worldwide.",
    service: "photo-editing",
    pairs: [{
      before: picture(420, 420)("eyes-close-before.webp", "Close-up of an eye that looks away from the camera"),
      after: picture(420, 420)("eyes-close-after.webp", "Same eye, now looking at the camera"),
    }, {
      before: picture(840, 420)("eyes-before.webp", "Two eyes that look in different directions"),
      after: picture(840, 420)("eyes-after.webp", "Same eyes, both looking at the camera"),
    }],
    needed: "Eye correction in a formal outdoor portrait, so that both eyes look at the camera. The client sent the original photo and an example of the look they wanted, because an earlier edit did not get the eyes right.",
    did: "We moved the iris and pupil of one eye into line and matched them to the other eye. The rest of the face stayed the same.",
    result: "Both eyes now look at the camera, and the portrait still looks natural.",
    review: "u/Forward-Spell-8164",
  },
  {
    slug: "deebugger-studios-website",
    title: "Deebugger Studios website",
    service: "business-website",
    pictures: [{ src: "/assets/this-website.webp?v=4", alt: "Top of the Deebugger Studios website", width: 960, height: 600 }],
    needed: "Our own site, to show our work and take quote requests.",
    did: "We designed and coded it ourselves.",
    result: "The site you are on now.",
  },
];

export const homeProjects = projects.filter((p) => p.homeSpot).sort((a, b) => a.homeSpot! - b.homeSpot!);

// Stop the build on a mistake that would break a page
if (homeProjects.map((p) => p.homeSpot).join() !== "1,2,3,4,5,6") throw new Error("Give each homeSpot from 1 to 6 to one project");
for (const p of projects) {
  if (!services.some((s) => s.id === p.service)) throw new Error(`Project "${p.slug}": no service has the id "${p.service}"`);
  if (services.some((s) => s.id === p.slug)) throw new Error(`Project "${p.slug}": a service page already uses this address`);
  if (!p.pairs?.length && !p.pictures?.length) throw new Error(`Project "${p.slug}": add a pair or a picture for the card`);
}

export const projectsFor = (serviceId: string) => projects.filter((p) => p.service === serviceId);
