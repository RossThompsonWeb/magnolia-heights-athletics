import Link from "next/link";
import Image from "next/image";
import type { NewsArticle } from "@/data/types";
import { formatNewsDate } from "@/data/news";

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
}

export function NewsCard({ article, featured = false }: NewsCardProps) {
  if (featured) {
    return (
      <Link
        href={`/news#${article.slug}`}
        className="group relative block overflow-hidden rounded-lg shadow-lg md:col-span-2"
      >
        <div className="relative aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <span className="rounded bg-crimson px-2 py-0.5 text-xs font-bold uppercase text-white">
              {article.category}
            </span>
            <p className="mt-3 text-sm text-white/70">
              {formatNewsDate(article.date)}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
              {article.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-white/80">{article.excerpt}</p>
            <span className="mt-4 inline-block text-sm font-semibold uppercase text-crimson">
              Read More →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/news#${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded bg-navy px-2 py-0.5 text-xs font-bold uppercase text-white">
          {article.category}
        </span>
        <p className="mt-3 text-xs text-gray-dark">
          {formatNewsDate(article.date)}
        </p>
        <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-crimson">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-gray-dark line-clamp-3">
          {article.excerpt}
        </p>
        <span className="mt-4 text-sm font-semibold uppercase text-crimson">
          Read More →
        </span>
      </div>
    </Link>
  );
}
