"use client";

import { useEffect, useMemo, useState, useTransition, type ChangeEvent } from "react";
import type { IdeaBlueprint, IdeaCategory, IdeaMedium, IdeaMood } from "@/lib/ideas";
import { categories, media, moods } from "@/lib/ideas";

type FilterKey = "mood" | "category" | "medium";

interface SelectionOption<T extends string> {
  label: string;
  value: T | "";
}

const createOptions = <T extends string>(items: readonly T[], noun: string) => {
  const friendly = (value: string) => value.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

  const options: SelectionOption<T>[] = items.map((value) => ({
    value,
    label: friendly(value),
  }));

  return [
    {
      value: "" as const,
      label: `Any ${noun}`,
    },
    ...options,
  ];
};

const moodOptions = createOptions(moods, "mood");
const categoryOptions = createOptions(categories, "category");
const mediumOptions = createOptions(media, "medium");

type FilterState = {
  mood?: IdeaMood;
  category?: IdeaCategory;
  medium?: IdeaMedium;
};

const initialFilter: FilterState = {};

const FormatList = ({ items }: { items: string[] }) => {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl border border-zinc-200/60 bg-white/60 px-4 py-3 text-sm leading-relaxed text-zinc-700 shadow-sm shadow-zinc-800/5 backdrop-blur transition hover:border-zinc-300 hover:bg-white dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:text-zinc-200 dark:hover:border-zinc-700"
        >
          <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

interface PaletteProps {
  colors: [string, string, string];
}

const PalettePreview = ({ colors }: PaletteProps) => (
  <div className="flex h-12 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-inner dark:border-zinc-800">
    {colors.map((color) => (
      <div
        key={color}
        className="flex flex-1 items-center justify-center text-xs font-medium uppercase tracking-wide text-zinc-900/70 dark:text-zinc-100/80"
        style={{ backgroundColor: color }}
      >
        <span className="mix-blend-hard-light">
          {color.toUpperCase()}
        </span>
      </div>
    ))}
  </div>
);

export const IdeaGenerator = () => {
  const [current, setCurrent] = useState<IdeaBlueprint | null>(null);
  const [filter, setFilter] = useState<FilterState>(initialFilter);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [isInitial, setIsInitial] = useState(true);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filter.mood) params.set("mood", filter.mood);
    if (filter.category) params.set("category", filter.category);
    if (filter.medium) params.set("medium", filter.medium);
    return params.toString();
  }, [filter]);

  const fetchIdea = () => {
    startTransition(async () => {
      setError(null);
      try {
        const response = await fetch(`/api/ideas${queryString ? `?${queryString}` : ""}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => null);
          const message = payload?.error ?? "Unable to discover a matching idea right now.";
          setError(message);
          setCurrent(null);
          return;
        }

        const data = (await response.json()) as IdeaBlueprint;
        setCurrent(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error while exploring ideas.");
        setCurrent(null);
      } finally {
        setIsInitial(false);
      }
    });
  };

  useEffect(() => {
    fetchIdea();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectChange = (key: FilterKey) => (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as IdeaMood & IdeaCategory & IdeaMedium & "";

    setFilter((prev) => {
      if (value === "") {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: value,
      };
    });
  };

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-zinc-200/70 bg-white/70 p-8 shadow-2xl shadow-emerald-100/30 backdrop-blur-md transition-all hover:border-emerald-200 hover:shadow-emerald-200/40 dark:border-zinc-800/60 dark:bg-zinc-900/60 dark:shadow-none">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-500">
          Idea Weaver
        </p>
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          Compose a concept in seconds
        </h2>
        <p className="text-base text-zinc-600 dark:text-zinc-300">
          Pick a direction and let the generator remix patterns across mediums and moods. Every
          refresh weaves a different blueprint that you can use as the nucleus for your next project.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Mood
          <select
            className="rounded-xl border border-emerald-200 bg-white px-4 py-3 text-base font-normal text-zinc-900 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-300 dark:focus:ring-emerald-400/40"
            value={filter.mood ?? ""}
            onChange={handleSelectChange("mood")}
          >
            {moodOptions.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Category
          <select
            className="rounded-xl border border-emerald-200 bg-white px-4 py-3 text-base font-normal text-zinc-900 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-300 dark:focus:ring-emerald-400/40"
            value={filter.category ?? ""}
            onChange={handleSelectChange("category")}
          >
            {categoryOptions.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Medium
          <select
            className="rounded-xl border border-emerald-200 bg-white px-4 py-3 text-base font-normal text-zinc-900 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-emerald-300 dark:focus:ring-emerald-400/40"
            value={filter.medium ?? ""}
            onChange={handleSelectChange("medium")}
          >
            {mediumOptions.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <button
        type="button"
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-emerald-300/50 transition hover:bg-emerald-400 hover:shadow-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 dark:shadow-emerald-900/40"
        onClick={fetchIdea}
        disabled={isPending}
      >
        {isPending ? "Weaving..." : "Generate another"}
      </button>

      <div className="rounded-3xl border border-zinc-200/70 bg-gradient-to-br from-white via-white to-emerald-50 p-6 shadow-xl shadow-emerald-100/40 dark:border-zinc-800 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-950/30 dark:shadow-none">
        {error ? (
          <div className="flex flex-col gap-3 text-sm text-red-600 dark:text-red-400">
            <p className="font-semibold uppercase tracking-[0.25em] text-red-500">No match</p>
            <p>{error}</p>
          </div>
        ) : current ? (
          <article className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
                <span>{current.category}</span>
                <span className="inline-flex h-1 w-1 rounded-full bg-emerald-500" />
                <span>{current.medium}</span>
                <span className="inline-flex h-1 w-1 rounded-full bg-emerald-500" />
                <span>{current.mood}</span>
              </div>
              <h3 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
                {current.title}
              </h3>
              <p className="text-base text-zinc-600 dark:text-zinc-300">{current.description}</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[2fr,1fr]">
              <FormatList items={current.highlights} />
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
                  Color palette
                </span>
                <PalettePreview colors={current.palette} />
                <p className="text-xs text-zinc-500">
                  Let this palette guide typography, lighting, and spatial accents.
                </p>
              </div>
            </div>
          </article>
        ) : isInitial ? (
          <p className="text-sm text-zinc-500">Preparing your first concept…</p>
        ) : (
          <p className="text-sm text-zinc-500">Try adjusting the filters to unlock a new idea.</p>
        )}
      </div>
    </div>
  );
};

export default IdeaGenerator;
