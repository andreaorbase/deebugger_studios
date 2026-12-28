// Work samples. Pictures go in public/assets/work.
// If you replace a picture but keep its name, raise the ?v= number so browsers load the new one.
export interface Picture {
  src: string;
  alt: string;
}

export interface Edit {
  title: string;
  before: Picture;
  after: Picture;
}

export interface Website {
  image: Picture;
  caption: string;
  link: { text: string; url: string };
}

// Tall pictures, 640 x 720
export const edits: Edit[] = [
  {
    title: "Graduation photo retouch",
    before: { src: "/assets/work/graduation-before.webp?v=2", alt: "Graduation photo with stray hairs" },
    after: { src: "/assets/work/graduation-after.webp?v=2", alt: "Same photo with neat hair and a brighter smile" },
  },
  {
    title: "Shirt crease cleanup",
    before: { src: "/assets/work/shirt-before.webp?v=3", alt: "Black shirt with creases" },
    after: { src: "/assets/work/shirt-after.webp?v=3", alt: "Same shirt with the creases smoothed" },
  },
  {
    title: "Background and shadow removal",
    before: { src: "/assets/work/product-before.webp?v=3", alt: "Product jar on gray with a shadow" },
    after: { src: "/assets/work/product-after.webp?v=2", alt: "Same jar on clean white" },
  },
];

// Wide pictures, 960 x 600
export const wideEdits: Edit[] = [
  {
    title: "Hand drawing turned into a logo",
    before: { src: "/assets/work/cat-before.webp?v=2", alt: "Cat face drawn on black leather" },
    after: { src: "/assets/work/cat-after.webp?v=2", alt: "Same cat face as a clean digital logo" },
  },
];

// Websites we built, 960 x 600
export const websites: Website[] = [
  {
    image: { src: "/assets/this-website.webp?v=4", alt: "Top of the Deebugger Studios website" },
    caption: "This website, designed and coded by us.",
    link: { text: "View the code", url: "https://github.com/andreaorbase/deebugger_studios" },
  },
];
