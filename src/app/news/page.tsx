"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { NewsCard } from "@/components/NewsCard";
import { newsArticles, newsCategories } from "@/data/news";

export default function NewsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featured = newsArticles.find((a) => a.featured);

  const filtered = useMemo(() => {
    return newsArticles
      .filter((a) => !a.featured)
      .filter((a) => category === "All" || a.category === category)
      .filter(
        (a) =>
          search === "" ||
          a.title.toLowerCase().includes(search.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(search.toLowerCase())
      );
  }, [category, search]);

  return (
    <PageLayout>
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase text-white md:text-5xl">
            Athletics News
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            The latest stories, updates, and highlights from Magnolia Heights
            Chiefs athletics.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured && (
            <div className="mb-12" id={featured.slug}>
              <NewsCard article={featured} featured />
            </div>
          )}

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                    category === cat
                      ? "bg-crimson text-white"
                      : "bg-gray-light text-navy hover:bg-gray-medium"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-dark" />
              <input
                type="search"
                placeholder="Search news..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy lg:w-72"
                aria-label="Search news articles"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <div key={article.id} id={article.slug}>
                <NewsCard article={article} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-gray-dark">
              No articles match your search.
            </p>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
