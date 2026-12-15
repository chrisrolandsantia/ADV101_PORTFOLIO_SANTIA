import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-16 md:py-24">
      {/* Decorative Code Symbols — Desktop/Tablet lang para hindi mag-overlap sa mobile text */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden select-none font-mono text-slate-400/20 dark:text-slate-600/25 md:block"
      >
        <span className="absolute right-12 top-6 text-3xl">{"{}"}</span>
        <span className="absolute right-36 top-16 text-4xl">{"</>"}</span>
        <span className="absolute left-1/2 top-44 text-3xl">{"()"}</span>
        <span className="absolute bottom-28 left-16 text-3xl">{"[]"}</span>
        <span className="absolute bottom-16 right-40 text-3xl">{"=>"}</span>
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:text-left">
        {/* Profile Photo — Centered sa mobile, right side sa desktop */}
        <div className="relative order-1 shrink-0 md:order-2">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-blue-500/30 shadow-xl shadow-blue-500/10 sm:h-52 sm:w-52 md:h-64 md:w-64">
            <Image
              src="/profile.jpg"
              alt="Chris Roland D. Santia"
              fill
              priority
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Hero Text & Buttons */}
        <div className="order-2 max-w-2xl md:order-1">
          <p className="mb-3 font-mono text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            Hello! <span className="inline-block">👋</span>
          </p>

          <h1 className="font-mono text-3xl font-bold leading-tight tracking-tight text-blue-600 dark:text-blue-400 sm:text-4xl md:text-5xl">
            I&apos;m Chris Roland D. Santia
          </h1>

          <p className="mt-4 font-mono text-sm font-medium text-slate-700 dark:text-slate-200 sm:text-base md:text-lg">
            BS Information Technology Student{" "}
            <span className="hidden sm:inline">•</span>
            <span className="block sm:inline"> Aspiring Web Developer</span>
          </p>

          <p className="mt-2 font-mono text-xs tracking-wide text-slate-500 dark:text-slate-400 sm:text-sm">
            Code. Create. Innovate.
          </p>

          {/* CTA Buttons — Side-by-side sa mobile at desktop */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-start">
            <Link
              href="/projects"
              className="rounded-xl bg-slate-900 px-5 py-3 font-mono text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              View my projects
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-slate-300 bg-transparent px-5 py-3 font-mono text-sm font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              Contact me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}