import Image from "next/image";
import SectionTitle from "../../components/SectionTitle";
import SkillBadge from "../../components/SkillBadge";
import { skills } from "../../data/skills";

export const metadata = {
  title: "About | Chris Roland D. Santia",
  description:
    "Learn more about Chris Roland D. Santia, BS Information Technology student at Holy Cross of Davao College and aspiring web developer.",
};

export default function AboutPage() {
  return (
    <section>
      <SectionTitle title="About me" />

      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem]">
        <div>
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
            I&apos;m Chris Roland D. Santia, an Information Technology student
            who enjoys turning ideas into working websites and apps. I started
            with plain HTML and CSS, and now I&apos;m learning React and
            Tailwind CSS to build cleaner and more interactive interfaces.
          </p>

          <h3 className="mt-8 text-xl font-bold">Career Goals</h3>
          <p className="mt-2 text-base leading-7 text-slate-600 dark:text-slate-400">
            My goal is to become a full-stack web developer capable of building
            scalable, accessible, and user-centered web applications that solve
            real-world problems in my community and beyond.
          </p>

          <dl className="mt-8 grid grid-cols-[5.5rem_1fr] gap-y-3 text-base sm:grid-cols-[7rem_1fr] sm:text-lg">
            <dt className="text-slate-500 dark:text-slate-400">Course</dt>
            <dd>BS Information Technology</dd>
            <dt className="text-slate-500 dark:text-slate-400">School</dt>
            <dd>Holy Cross of Davao College</dd>
            <dt className="text-slate-500 dark:text-slate-400">Location</dt>
            <dd>Davao City, Philippines</dd>
          </dl>

          <h3 className="mt-8 text-xl font-bold">Core Skills</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {skills.map((s) => (
              <SkillBadge key={s} name={s} />
            ))}
          </ul>
        </div>

        <Image
          src="/me.jpg"
          alt="Photo of Chris Roland D. Santia"
          width={640}
          height={640}
          priority
          className="order-first mx-auto aspect-square w-48 rounded-full object-cover object-top ring-1 ring-slate-300 ring-offset-4 ring-offset-white dark:ring-slate-700 dark:ring-offset-slate-950 md:order-last md:mx-0 md:w-full"
        />
      </div>
    </section>
  );
}