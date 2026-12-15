import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Home | Chris Roland D. Santia",
  description:
    "Personal web developer portfolio of Chris Roland D. Santia, BS Information Technology student at Holy Cross of Davao College.",
};

const symbols = [
  ["</>", "14%", "62%"],
  ["{}", "10%", "86%"],
  ["()", "24%", "42%"],
  ["[]", "62%", "10%"],
  ["=>", "70%", "58%"],
  ["::", "40%", "92%"],
  ["==", "52%", "72%"],
  ["++", "82%", "30%"],
];

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100vh-16rem)] flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-200/70 via-white to-white dark:from-blue-500/20 dark:via-slate-950 dark:to-slate-950" />
        <div
          className="absolute inset-0 text-slate-200/60 dark:text-slate-800/60"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "200px 200px",
          }}
        />
        {symbols.map(([s, top, left]) => (
          <span
            key={s}
            className="absolute hidden text-3xl text-slate-200 dark:text-slate-800 md:inline"
            style={{ top, left }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="relative my-auto flex flex-col-reverse items-start justify-between gap-8 py-10 md:flex-row md:items-center">
        <div>
          <p className="text-3xl font-bold text-slate-700 dark:text-slate-300 sm:text-4xl">
            Hello! <span aria-hidden="true">👋</span>
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">
            I&apos;m{" "}
            <span className="text-blue-700 dark:text-blue-400">
              Chris Roland D. Santia
            </span>
          </h1>
          <p className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-300">
            BS Information Technology Student • Aspiring Web Developer
          </p>
          <p className="mt-3 text-base tracking-wide text-slate-600 dark:text-slate-400 sm:text-lg">
            Code. Create. Innovate.
          </p>
        </div>

        <Image
          src="/me.jpg"
          alt="Avatar of Chris Roland D. Santia"
          width={320}
          height={320}
          priority
          className="mx-auto aspect-square w-36 shrink-0 rounded-full object-cover object-top ring-2 ring-blue-700/40 ring-offset-4 ring-offset-white dark:ring-blue-400/40 dark:ring-offset-slate-950 sm:w-44 md:mx-0"
        />
      </div>

      <div className="relative flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="w-full rounded-lg bg-slate-900 px-7 py-3.5 text-center text-base font-medium text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 sm:w-auto"
        >
          View my projects
        </Link>
        <Link
          href="/contact"
          className="w-full rounded-lg border border-slate-300 px-7 py-3.5 text-center text-base font-medium hover:bg-slate-900/5 dark:border-slate-700 dark:hover:bg-white/10 sm:w-auto"
        >
          Contact me
        </Link>
      </div>
    </section>
  );
}