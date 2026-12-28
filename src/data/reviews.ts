// Real client reviews, kept word for word. To add one, copy a block.
export interface Review {
  name: string;
  date: string; // year-month-day
  quote: string;
  work: string;
}

export const reviews: Review[] = [
  {
    name: "u/Forward-Spell-8164",
    date: "2026-11-26",
    quote: "perfect! thank u din at good job!",
    work: "Eye adjustment edit in a photo",
  },
  {
    name: "u/spacebearx0x",
    date: "2026-11-30",
    quote: "100% recommended! Lodicakes!\u00a0👏",
    work: "Shirt crease cleanup in a photo",
  },
  {
    name: "u/HonestAd8064",
    date: "2026-12-19",
    quote: "I love it!!",
    work: "File sorting and video editing for a Vietnam reel",
  },
  {
    name: "u/idkkkidccc",
    date: "2026-12-20",
    quote: "thank youu!!\u00a0💗",
    work: "Retouching for a graduation photo",
  },
];

// Payment screenshots, such as "/assets/proof/one.webp". Blur names and account details first.
// The section shows once this list has a picture.
export const paymentProofs: string[] = [];
