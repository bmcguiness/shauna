import Image from "next/image";
import type { Anthology } from "@/content/books";

function pieceLabel(kind: string) {
  if (kind === "Poetry") return "Shauna’s poetry:";
  if (kind === "Stories & poems") return "Shauna’s piece:";
  return "Shauna’s story:";
}

export function AnthologyCard({ item }: { item: Anthology }) {
  return (
    <article className="flex flex-col">
      <a
        href={item.amazon}
        target="_blank"
        rel="noopener"
        className="relative block aspect-[2/3] overflow-hidden rounded-sm bg-ink-3 shadow-[0_14px_30px_-12px_rgba(27,24,20,0.45)] transition hover:-translate-y-0.5"
      >
        <Image
          src={item.cover}
          alt={`Cover of ${item.title}`}
          fill
          sizes="(min-width: 1024px) 250px, (min-width: 640px) 33vw, 50vw"
          className="object-cover"
        />
      </a>
      <p className="mt-4 text-[12px] font-semibold tracking-[0.14em] text-forest uppercase">
        {item.isNew && <span className="mr-2 rounded-sm bg-mustard px-1.5 py-0.5 text-ink">New</span>}
        {item.kind}
      </p>
      <h4 className="mt-1 font-serif text-[22px] leading-tight font-semibold">{item.title}</h4>
      {item.contribution && (
        <p className="mt-1 text-sm text-ink">
          {pieceLabel(item.kind)}{" "}
          {item.contribution.startsWith("TODO") ? (
            <mark className="rounded-sm bg-yellow-200 px-1 text-ink">{item.contribution}</mark>
          ) : (
            item.contribution
          )}
        </p>
      )}
      {item.editor && <p className="mt-0.5 text-sm text-muted">Edited by {item.editor}</p>}
      <p className="mt-2 flex-1 text-[15px] leading-relaxed">{item.description}</p>
      <a
        href={item.amazon}
        target="_blank"
        rel="noopener"
        className="mt-4 self-start text-sm font-semibold text-mustard-dark hover:underline"
      >
        Buy on Amazon →
      </a>
    </article>
  );
}
