import Image from "next/image";
import type { Book } from "@/content/books";

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="grid gap-5 min-[481px]:grid-cols-[110px_1fr] md:grid-cols-[180px_1fr] md:gap-10">
      <div className="relative aspect-[5/8] w-[150px] overflow-hidden rounded-sm bg-ink-3 shadow-[0_18px_40px_-12px_rgba(27,24,20,0.45)] min-[481px]:w-full">
        <Image
          src={book.cover}
          alt={`Cover of ${book.title}`}
          fill
          sizes="(min-width: 768px) 180px, 150px"
          className="object-cover"
        />
      </div>
      <div className="max-w-2xl">
        <p className="text-[13px] tracking-wide text-muted">{book.tag}</p>
        <h4 className="mt-1 font-serif text-[28px] leading-tight font-semibold md:text-[34px]">{book.title}</h4>
        {book.rating && (
          <p
            className="mt-1 text-sm text-muted"
            aria-label={`Rated ${book.rating.score} out of 5 on ${book.rating.source}`}
          >
            <span className="mr-1 tracking-[2px] text-mustard-dark">★★★★★</span>
            {book.rating.score} on {book.rating.source}
          </p>
        )}
        <p className="mt-3 leading-relaxed">
          {book.hook && <em>{book.hook} </em>}
          {book.description}
        </p>
        {book.review && (
          <blockquote className="mt-5 border-l-2 border-mustard pl-4 font-serif text-[21px] leading-snug italic">
            “{book.review.quote}”
            <span className="mt-1.5 block font-sans text-[13px] not-italic text-muted">{book.review.by}</span>
          </blockquote>
        )}
        <a
          href={book.amazon}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-block rounded bg-mustard px-5 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-px hover:bg-[#d8ac52]"
        >
          Buy on Amazon
        </a>
      </div>
    </article>
  );
}
