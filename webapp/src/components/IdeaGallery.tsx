import { ideaBlueprints } from "@/lib/ideas";

const IdeaGallery = () => {
  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-500">
          Field Notes
        </p>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Curated reference vault
        </h2>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-300">
          Browse a handful of our favorite blueprints to spark a different perspective.
          Each card stores a short synopsis, highlight tags, and a palette you can adopt.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ideaBlueprints.map((idea) => (
          <article
            key={idea.id}
            className="group flex flex-col gap-4 rounded-3xl border border-transparent bg-white/80 p-6 shadow-lg shadow-emerald-100/40 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-emerald-200/60 dark:bg-zinc-900/70 dark:shadow-none"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
              <span>{idea.category}</span>
              <span className="inline-flex h-1 w-1 rounded-full bg-emerald-500" />
              <span>{idea.medium}</span>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
              {idea.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {idea.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {idea.highlights.slice(0, 2).map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center rounded-full border border-emerald-100 px-3 py-1 text-xs font-medium text-emerald-600 shadow-sm dark:border-emerald-400/20 dark:text-emerald-300"
                >
                  {highlight.split(" ").slice(0, 3).join(" ")}…
                </span>
              ))}
            </div>
            <div className="flex overflow-hidden rounded-full border border-zinc-200 dark:border-zinc-800">
              {idea.palette.map((color) => (
                <div key={color} className="h-2 flex-1" style={{ backgroundColor: color }} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default IdeaGallery;

