import Image from "next/image";
import { AnthologyCard } from "@/components/anthology-card";
import { BookCard } from "@/components/book-card";
import { AUTHOR_PAGE, anthologies, featured, praise, seriesBooks, standaloneBooks } from "@/content/books";

const EMAIL = "shauna@mcguiness.net";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shauna McGuiness",
    jobTitle: "Author",
    url: "https://shauna.mcguiness.net/",
    email: `mailto:${EMAIL}`,
    sameAs: [AUTHOR_PAGE],
  },
  {
    "@context": "https://schema.org",
    "@type": "Book",
    name: featured.title,
    author: { "@type": "Person", name: "Shauna McGuiness" },
    isbn: featured.isbn,
    numberOfPages: featured.pages,
    bookFormat: "https://schema.org/Paperback",
    datePublished: featured.published,
    image: `https://shauna.mcguiness.net${featured.cover}`,
    url: featured.amazon,
  },
];

const eyebrow = "text-[13px] font-semibold tracking-[0.18em] uppercase";
const sectionTitle = "font-serif text-[40px] leading-none font-semibold md:text-[56px]";
const groupTitle = `${eyebrow} mb-7 border-b border-ink/10 pb-3 text-forest`;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: the new release */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_70%_at_78%_40%,rgba(201,154,58,0.22),transparent_70%),radial-gradient(ellipse_50%_60%_at_8%_95%,rgba(61,90,52,0.35),transparent_70%),linear-gradient(180deg,var(--color-ink),var(--color-ink-2))] text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:pt-22 md:pb-14">
          <div>
            <p className={`${eyebrow} mb-3.5 text-mustard`}>New novel · Out now</p>
            <h1 className="font-serif text-[64px] leading-[0.9] font-semibold tracking-tight sm:text-[96px] lg:text-[128px]">
              {featured.title}
            </h1>
            <p className="mt-5 mb-6 font-serif text-2xl text-mustard italic md:text-[32px]">{featured.hook}</p>
            <p className="max-w-xl text-[#e2dace]">{featured.description}</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={featured.amazon}
                target="_blank"
                rel="noopener"
                className="rounded bg-mustard px-8 py-4 font-semibold text-ink transition hover:-translate-y-px hover:bg-[#d8ac52]"
              >
                Buy on Amazon
              </a>
              <a
                href="#books"
                className="rounded px-6 py-4 text-[15px] font-semibold ring-1 ring-cream/80 transition hover:bg-mustard/10"
              >
                See all books
              </a>
            </div>
            <p className="mt-5 text-sm tracking-wide text-muted-light">{featured.details}</p>
          </div>
          <div className="book3d order-first flex justify-center py-4 [--t:26px] [--w:210px] md:order-none md:[--t:38px] md:[--w:330px]">
            <div className="book3d__inner">
              <div className="book3d__cover">
                <Image
                  src={featured.cover}
                  alt="Cover of In Passing by Shauna McGuiness"
                  width={featured.coverWidth}
                  height={featured.coverHeight}
                  preload
                  sizes="(min-width: 768px) 330px, 210px"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-white/10 px-5 pt-5 pb-7 text-[15px] text-muted-light md:justify-center">
          <p>
            Read it already? A short review helps new readers find <em>In Passing</em>.
          </p>
          <a href={featured.reviewLink} target="_blank" rel="noopener" className="font-semibold text-mustard hover:underline">
            Leave a review on Amazon →
          </a>
        </div>
      </section>

      {/* Praise */}
      <section id="praise" className="border-b border-ink/10 bg-cream py-18">
        <div className="mx-auto max-w-6xl px-5">
          <p className={`${eyebrow} text-center text-mustard-dark`}>What readers are saying</p>
          <div className="mt-7 grid gap-9 md:grid-cols-3 md:gap-10">
            {praise.map((p) => (
              <figure key={p.book} className="text-center">
                <blockquote className="font-serif text-[25px] leading-tight font-medium">“{p.quote}”</blockquote>
                <figcaption className="mt-3.5 text-sm text-muted">
                  {p.by} · <cite>{p.book}</cite>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Books */}
      <section id="books" className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={sectionTitle}>The Books</h2>
          <p className="mt-4 mb-14 max-w-2xl text-muted">
            Ghost stories, carnival magic, time travel and rural gothic horror. Every title is available on Amazon in
            paperback and Kindle.
          </p>

          <h3 className={groupTitle}>The Axe’s Daughter series</h3>
          <div className="mb-18 grid gap-14">
            {seriesBooks.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>

          <h3 className={groupTitle}>Standalone novels</h3>
          <div className="mb-18 grid gap-14">
            {standaloneBooks.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>

          <a
            href={AUTHOR_PAGE}
            target="_blank"
            rel="noopener"
            className="inline-block rounded px-6 py-3.5 text-[15px] font-semibold ring-1 ring-ink transition hover:bg-mustard/10"
          >
            Shauna’s Amazon author page
          </a>
        </div>
      </section>

      {/* Short stories & poetry */}
      <section id="stories" className="border-t border-ink/10 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={sectionTitle}>Short Stories &amp; Poetry</h2>
          <p className="mt-4 mb-12 max-w-2xl text-muted">
            Shauna’s short fiction, poetry and micro fiction appear in these anthologies, alongside writers from around
            the world.
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
            {anthologies.map((a) => (
              <AnthologyCard key={a.slug} item={a} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-cream py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:grid-cols-[340px_1fr] md:gap-16">
          <div className="relative aspect-[4/5] max-w-80 overflow-hidden rounded-sm bg-ink-3 shadow-[0_24px_50px_-20px_rgba(27,24,20,0.4)] md:max-w-none">
            <Image
              src="/images/shauna.jpg"
              alt="Author Shauna McGuiness"
              fill
              sizes="(min-width: 768px) 340px, 320px"
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="max-w-2xl space-y-4">
            <h2 className={sectionTitle}>About Shauna</h2>
            <p className="pt-2 font-serif text-[26px] leading-snug text-forest italic">
              A reluctant California girl who would rather have rain than sunshine.
            </p>
            <p>
              Shauna McGuiness is an author and poet whose novels range from young adult adventure to magical realism,
              science fiction and psychological horror. Her first novel, <cite>Frankie in Paris</cite>, spent a week as
              the #1 bestselling YA book. She won <cite>Me First Magazine</cite>’s short story competition, and her
              poetry and short fiction have appeared in several anthologies.
            </p>
            <p>
              She was raised to entertain absurd ideas. Her grandfather had her writing “books” on folded paper as a
              little girl, and she has wanted to be a writer ever since first grade. Today she lives in Northern
              California with her husband, two grown children and her dog, Bravo, and is usually distracted by the next
              creative project while juggling manuscripts and family.
            </p>
            <p>
              She is currently at work on the fourth <cite>Axe’s Daughter</cite> book.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-ink py-24 text-center text-cream">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={sectionTitle}>Get in touch</h2>
          <p className="mx-auto mt-5 mb-7 max-w-xl text-[#d9d0c2]">
            Book clubs, interviews, events, or just want to say you loved the book? Shauna would love to hear from you.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="border-b border-mustard/40 pb-1 font-serif text-[30px] font-semibold text-mustard hover:border-mustard md:text-5xl"
          >
            {EMAIL}
          </a>
        </div>
      </section>
    </>
  );
}
