// Blog posts. Each post's `body` is an ordered list of content blocks —
// { type: "text", text: "..." } or { type: "image", src: ..., caption: "..." }
// — so a post can mix paragraphs and photos in whatever order the real
// article does. Omit `src` (or the whole image block) if you don't have
// a photo for that spot yet — it's simply skipped, no error, no gap.

// import guptKhalImg from "../assets/blog/gupt-khal-expedition.jpg";
// import guptKhalCamp from "../assets/blog/gupt-khal-camp.jpg";

export const blogPosts = [
  {
    slug: "gupt-khal-expedition",
    title: "Gupt Khal Expedition: The Hidden Col (5,850m / 19,192ft)",
    excerpt: "A first-hand account from trek guide Ankit Bisht on the new Gupt Khal expedition route.",
    date: "4 February 2025",
    category: "Expedition",
    // coverImage: guptKhalImg, // shown on the card + top of the article
    body: [
      { type: "text", text: "I'm Mr. Ankit Bisht, also a trek guide, trek leader and high altitude expedition..." },
      // { type: "image", src: guptKhalCamp, caption: "Camp below the col" },
      // Paste the rest of the real article as more { type: "text", text: "..." }
      // blocks, dropping in { type: "image", ... } blocks wherever a photo
      // belongs in the story.
    ],
  },
  {
    slug: "kuari-pass-winter-trek",
    title: "Kuari Pass Winter Trek",
    excerpt: "Notes from a winter batch on the Kuari Pass route.",
    date: "10 December 2023",
    category: "Trekking",
    body: [
      { type: "text", text: "Paste the real article text here — copy it from https://snowlinetrekkers.com/f/kuari-pass-winter-trek" },
    ],
  },
  {
    slug: "auli-gorson-bugyal-trek-day-hike",
    title: "Auli Gorson Bugyal Trek & Day Hike",
    excerpt: "A day-hike recap from the Auli Gorson Bugyal meadows.",
    date: "28 November 2023",
    category: "Day Hike",
    body: [
      { type: "text", text: "Paste the real article text here once you have the real URL and content." },
    ],
  },
];

export const getBlogPostBySlug = (slug) => blogPosts.find((p) => p.slug === slug);
