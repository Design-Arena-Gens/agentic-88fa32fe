import IdeaGallery from "@/components/IdeaGallery";
import IdeaGenerator from "@/components/IdeaGenerator";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-sky-50 to-white pb-24 text-zinc-900 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 dark:text-zinc-50">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-40%] top-[-25%] -z-10 h-[60rem] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[20%] top-[30%] -z-10 h-[40rem] rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10"
      />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-10 pt-24 sm:px-10 lg:px-16">
        <section className="grid gap-8 lg:grid-cols-[1.6fr,1fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="self-start rounded-full border border-emerald-200 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-emerald-500 shadow-md shadow-emerald-100/60 dark:bg-zinc-900/70 dark:text-emerald-300">
              Agentic Atelier
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
              Dream up magnetic experiences with the Idea Weaver studio.
            </h1>
            <p className="max-w-xl text-lg text-zinc-700 dark:text-zinc-200">
              Mix moods, mediums, and storytelling beats to generate novel concepts on demand. Each
              blueprint combines sensory cues, technology hints, and palette guidance so you can
              leap straight into prototyping.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-emerald-600 dark:text-emerald-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-100/60 dark:border-emerald-500/40 dark:bg-zinc-900">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Generative Ideation
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-100/60 dark:border-emerald-500/40 dark:bg-zinc-900">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Palette Guidance
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-100/60 dark:border-emerald-500/40 dark:bg-zinc-900">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Story Beats
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-emerald-200/60 via-white to-sky-100 blur-3xl dark:from-emerald-500/20 dark:via-zinc-900 dark:to-sky-500/20" />
            <div className="overflow-hidden rounded-3xl border border-emerald-200/70 bg-white/70 shadow-xl shadow-emerald-200/70 backdrop-blur-sm dark:border-emerald-500/20 dark:bg-zinc-900/70">
              <div className="grid grid-cols-2 border-b border-emerald-100/80 bg-gradient-to-r from-emerald-500 to-sky-500 p-6 text-white dark:from-emerald-500 dark:to-sky-500">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Blueprints</p>
                  <p className="text-3xl font-semibold">600+</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Creators</p>
                  <p className="text-3xl font-semibold">82</p>
                </div>
              </div>
              <div className="grid gap-4 p-6">
                <div className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm dark:border-emerald-500/20 dark:bg-zinc-900/80">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                    Live Streams
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Observe creative teams remixing generated concepts into stage-ready
                    experiences—in real time.
                  </p>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-white/80 p-4 text-sm dark:border-emerald-500/20 dark:bg-zinc-900/80">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-[0.3em] text-emerald-500">
                      Daily Palette
                    </span>
                    <span className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                      Horizon Bloom
                    </span>
                  </div>
                  <div className="flex overflow-hidden rounded-full">
                    <span className="h-8 w-8 bg-[#FB7185]" />
                    <span className="h-8 w-8 bg-[#FDE68A]" />
                    <span className="h-8 w-8 bg-[#38BDF8]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <IdeaGenerator />

        <IdeaGallery />
      </main>
    </div>
  );
}
