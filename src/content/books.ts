// Everything the book sections show. To add a book, copy an entry, put its
// cover in public/images/books/ and use its Amazon address
// (https://www.amazon.com/dp/<ASIN>).
//
// Reviews: short excerpts from real reader reviews, with the reviewer's name
// and where it was posted.

export type Review = {
  quote: string;
  by: string; // e.g. "Marti, Amazon review"
};

export type Book = {
  slug: string;
  title: string;
  series?: string;
  tag: string; // e.g. "Book 1 · Magical realism"
  cover: string;
  amazon: string;
  rating?: { score: string; source: "Amazon" | "Goodreads" };
  hook?: string; // a line shown in italics before the description
  description: string;
  review?: Review;
};

export const AUTHOR_PAGE = "https://www.amazon.com/stores/author/B00AQHXOOG";

// The new release, shown in the hero at the top of the page.
export const featured = {
  title: "In Passing",
  hook: "Any day could be your last.",
  description:
    "Courtney Ellett’s end is much closer than she imagined. After catching a common cold, she does what just about every mother of young children does: ignores it and keeps going. When her health quickly declines, Courtney has to give up the ghost. But for some reason she can’t actually move on. She is stuck watching her family as they struggle to carry on without her, wishing she knew how to finally collect her heavenly reward.",
  cover: "/images/books/in-passing.jpg",
  coverWidth: 900,
  coverHeight: 1391,
  amazon: "https://www.amazon.com/dp/B0H6RLVKXG",
  reviewLink: "https://www.amazon.com/review/create-review?asin=B0H6RLVKXG",
  details: "Paperback · 249 pages · June 2026",
  isbn: "9798184356631",
  pages: 249,
  published: "2026-06-27",
};

// Shown in the "What readers are saying" band under the hero.
export const praise: (Review & { book: string })[] = [
  {
    quote: "A dark, gritty and deeply touching family portrait of the Klein sisters and their generational trauma.",
    by: "Sheena, Goodreads",
    book: "The Klein Girls",
  },
  {
    quote: "Shauna McGuiness’ writing talent and imagination is off the charts.",
    by: "Goodreads reader",
    book: "Will Travel",
  },
  {
    quote: "Extremely clever, spine-chilling, mysterious and colorful.",
    by: "Marti, Amazon",
    book: "The Axe’s Daughter",
  },
];

export const seriesBooks: Book[] = [
  {
    slug: "axes-daughter",
    title: "The Axe’s Daughter",
    series: "The Axe’s Daughter",
    tag: "Book 1 · Magical realism",
    cover: "/images/books/axe1.jpg",
    amazon: "https://www.amazon.com/dp/B09T754DPR",
    rating: { score: "5.0", source: "Amazon" },
    description:
      "Lizzie Borden is ready to dance at the same pole her late mother did, until she learns her mother was really a trapeze artist in an enchanted carnival run by Lizzie’s grandfather, Monsieur Mesonges. Lizzie gains a sprawling new family, and discovers her father’s side wants her dead.",
    review: {
      quote: "The story, with its stunning twists and turns, is extremely clever, spine-chilling, mysterious and colorful.",
      by: "Marti, Amazon review",
    },
  },
  {
    slug: "maid-in-the-sun",
    title: "The Axe’s Daughter: Maid in the Sun",
    series: "The Axe’s Daughter",
    tag: "Book 2 · Magical realism",
    cover: "/images/books/axe2.jpg",
    amazon: "https://www.amazon.com/dp/B0B56Y6TSP",
    rating: { score: "5.0", source: "Amazon" },
    description:
      "The carnival is called to Santa Cruz, California, to rescue one of its own. On the boardwalk, Lizzie hunts a mysterious fugitive, and some of the people chasing the same quarry turn out to be family.",
    review: { quote: "Full of love, suspense, mystery, and magic.", by: "Ian, Amazon review" },
  },
  {
    slug: "all-the-worlds-a-carnival",
    title: "The Axe’s Daughter: All the World’s a Carnival",
    series: "The Axe’s Daughter",
    tag: "Book 3 · Magical realism",
    cover: "/images/books/axe3.jpg",
    amazon: "https://www.amazon.com/dp/B0CLBV8XKV",
    hook: "The show must go on.",
    description:
      "Now a full member of Monsieur Mesonges’ Carnival, Lizzie arrives in Ashland, Oregon, where a magical Shield is locked in a small-town jail. To free a carnival brother, she has to fall back on the skills she thought she’d left behind and charm the truth out of the warden.",
  },
];

export const standaloneBooks: Book[] = [
  {
    slug: "klein-girls",
    title: "The Klein Girls",
    tag: "Psychological horror · 2022",
    cover: "/images/books/klein.jpg",
    amazon: "https://www.amazon.com/dp/B0BGYW1MYX",
    rating: { score: "4.7", source: "Goodreads" },
    hook: "Careful, or The Bad will get you.",
    description:
      "Nine-year-old Viola finds peace in the barn on Klein Farm, even though her mother insists it holds The Bad, and even though she keeps remembering things that never happened to her. Generations of Kleins have been born on the farm. None of them seem to have been happy, and some of their lives ended in violence, including Viola’s.",
    review: {
      quote: "The well developed characters and the seamless way the story evolved was mesmerizing.",
      by: "Susan, Goodreads review",
    },
  },
  {
    slug: "will-travel",
    title: "Will Travel",
    tag: "Time-travel science fiction · 2021",
    cover: "/images/books/willtravel.jpg",
    amazon: "https://www.amazon.com/dp/B09LH1QSR9",
    rating: { score: "4.6", source: "Amazon" },
    hook: "The clock is ticking.",
    description:
      "Time travel is real, and nine-year-old Will North knows how it works. Will doesn’t speak, but a henchman from the future is determined to get his secret anyway. Will’s alcoholic mother, and her sober future self, have to find him before the damage can’t be undone.",
    review: { quote: "Will Travel is a book of surprises.", by: "Rebecca Hood, Amazon review" },
  },
  {
    slug: "necromancers-garden",
    title: "Necromancer’s Garden",
    tag: "Young adult · 2021",
    cover: "/images/books/necromancer.jpg",
    amazon: "https://www.amazon.com/dp/B097YWYX3X",
    description:
      "Rose of Sharon can raise the dead, a gift that makes her an outcast in the isolated community known as the People’s Land. Through letters she finds a friend in her cousin Chrys, who lives Outside. As Chrys’s mother fights cancer, Chrys sets out to rescue Rose of Sharon.",
  },
  {
    slug: "frankie-in-paris",
    title: "Frankie in Paris",
    tag: "Young adult · Her debut novel",
    cover: "/images/books/frankie.jpg",
    amazon: "https://www.amazon.com/dp/B00APSL7FE",
    hook: "Frankie has never been, well, normal.",
    description:
      "She has telekinetic powers, and when her unconventional grandmother Lulu offers her a trip to France, Lulu’s antics keep dragging Frankie into rescues that test her control. Along the way Frankie learns that family who choose you as their travel partner are a gift. Frankie spent a week as a #1 bestselling YA title.",
    review: {
      quote: "McGuiness has created a wonderful story full of delightful characters.",
      by: "Amazon reader review",
    },
  },
];

// Anthologies with Shauna's short stories, poetry and micro fiction, shown in
// the "Short Stories & Poetry" section. Covers live in public/images/anthologies/
// (scripts/fetch-anthology-covers.sh downloads them from the old Wix site).
export type Anthology = {
  slug: string;
  title: string;
  kind: string; // e.g. "Short story"
  editor?: string;
  // Shauna's piece(s), in quotes, e.g. "“Grampy’s Rock”". A value starting
  // with "TODO" shows highlighted in yellow as a placeholder until it's filled in.
  contribution?: string;
  isNew?: boolean; // shows a "New" label on the cover
  description: string;
  cover: string;
  amazon: string;
};

export const anthologies: Anthology[] = [
  {
    slug: "chicken-soup-miracles",
    title: "Chicken Soup for the Soul: Miracles and Other Wonders",
    kind: "Short story",
    contribution: "TODO: story title",
    isNew: true,
    description:
      "101 true stories of hope and divine intervention: unexpected grace, everyday magic and moments that defy explanation.",
    cover: "/images/anthologies/chicken-soup-miracles.jpg",
    amazon: "https://a.co/d/0giwrWmM",
  },
  {
    slug: "chicken-soup",
    title: "Chicken Soup for the Soul: Christmas Is in the Air",
    kind: "Short story",
    contribution: "“Grampy’s Rock”",
    description:
      "101 true holiday stories about giving, gratitude and kindness, with holiday ideas and gift suggestions. Stories are suitable for children, and 25 cents from each sale goes to Toys for Tots.",
    cover: "/images/anthologies/chicken-soup.jpg",
    amazon: "https://www.amazon.com/dp/1611590701",
  },
  {
    slug: "hashtag-the-horizon",
    title: "Hashtag the Horizon",
    kind: "Stories & poems",
    contribution: "TODO: story or poem title",
    editor: "Scott Christopher Beebe",
    description:
      "Fifty writers from six continents answer one prompt, “the horizon,” with stories and poems across genres from horror and mystery to humor.",
    cover: "/images/anthologies/hashtag-horizon.jpg",
    amazon: "https://www.amazon.com/dp/B086B73GQ8",
  },
  {
    slug: "prompting-the-moon",
    title: "Prompting the Moon",
    kind: "Stories & poems",
    contribution: "TODO: story or poem title",
    editor: "Scott Christopher Beebe",
    description:
      "The fourth Steering 23 anthology: moon-themed writing by 78 writers from around the world, drawn from the Twitter writing community.",
    cover: "/images/anthologies/prompting-the-moon.jpg",
    amazon: "https://www.amazon.com/dp/B08D4V8HQX",
  },
  {
    slug: "poetry-in-13-volume-one",
    title: "Poetry in 13: Volume One",
    kind: "Poetry",
    contribution: "TODO: poem title(s)",
    editor: "Scott Christopher Beebe",
    description:
      "Thirteen-word poems from 37 poets, each written to a daily prompt word as part of the #Poetryin13 challenge.",
    cover: "/images/anthologies/poetry-in-13-v1.jpg",
    amazon: "https://www.amazon.com/dp/B08BDK53G7",
  },
  {
    slug: "poetry-in-13-volume-two",
    title: "Poetry in 13: Volume Two",
    kind: "Poetry",
    contribution: "TODO: poem title(s)",
    editor: "Scott Christopher Beebe",
    description:
      "The second #Poetryin13 collection grows to about 60 poets and more than 500 thirteen-word poems.",
    cover: "/images/anthologies/poetry-in-13-v2.jpg",
    // TODO: swap in the Volume Two product page. The old site linked Volume One by mistake.
    amazon: "https://www.amazon.com/s?k=Poetry+in+13+Volume+Two+Scott+Christopher+Beebe",
  },
  {
    slug: "crispy-rooftop",
    title: "Crispy Rooftop Conversation Stories",
    kind: "Micro fiction",
    contribution: "TODO: story title(s)",
    editor: "Scott Christopher Beebe",
    description:
      "More than 900 tweet-length stories by 121 writers, told entirely in dialogue: no tags, no action lines.",
    cover: "/images/anthologies/crispy-rooftop.jpg",
    amazon: "https://www.amazon.com/dp/1712572555",
  },
  {
    slug: "flashing-conversation",
    title: "Flashing Conversation Stories",
    kind: "Micro fiction",
    contribution: "TODO: story title(s)",
    editor: "Scott Christopher Beebe",
    description:
      "About 500 dialogue-only micro stories by 68 writers from the #ConverStory prompt, spanning science fiction, mystery, horror and history.",
    cover: "/images/anthologies/flashing-conversation.jpg",
    amazon: "https://www.amazon.com/dp/B08HTL1BC3",
  },
  {
    slug: "avalanches-in-poetry",
    title: "Avalanches in Poetry",
    kind: "Poetry",
    contribution: "TODO: poem title(s)",
    description:
      "A bookzine inspired by Leonard Cohen, gathering poetry, quotes, artwork and stories from many contributors.",
    cover: "/images/anthologies/avalanches.jpg",
    amazon: "https://www.amazon.com/dp/B07ZHZGCC3",
  },
];
