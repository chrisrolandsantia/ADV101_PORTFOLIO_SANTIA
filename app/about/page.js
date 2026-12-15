import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <SectionTitle title="About me" />

      <div className="mt-8 flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
        {/* Profile Picture — Centered sa mobile, top-aligned sa desktop */}
        <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full border-4 border-blue-500/30 shadow-lg sm:h-52 sm:w-52">
          <Image
            src="/profile.jpg"
            alt="Chris Roland D. Santia"
            fill
            className="object-cover object-top"
          />
        </div>

        {/* Bio & Career Goals */}
        <div className="space-y-6 text-left font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          <p>
            I&apos;m Chris Roland D. Santia, an Information Technology student
            who enjoys turning ideas into working websites and apps. I started
            with plain HTML and CSS, and now I&apos;m learning React and
            Tailwind CSS to build cleaner and more interactive interfaces.
          </p>

          <div className="pt-2">
            <h2 className="mb-3 font-mono text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
              Career Goals
            </h2>
            <ul className="list-inside list-disc space-y-2 text-slate-700 dark:text-slate-300">
              <li>
                Build responsive, accessible, and user-friendly full-stack web
                applications.
              </li>
              <li>
                Strengthen my proficiency in modern JavaScript frameworks such
                as React and Next.js.
              </li>
              <li>
                Gain real-world software development experience through
                internships and collaborative projects.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}