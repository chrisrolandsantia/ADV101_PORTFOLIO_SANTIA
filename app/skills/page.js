import SectionTitle from "../../components/SectionTitle";
import SkillBadge from "../../components/SkillBadge";
import { skills } from "../../data/skills";

export const metadata = {
  title: "Skills | Chris Roland D. Santia",
  description:
    "Technical skills, frontend and backend technologies, and downloadable resume of Chris Roland D. Santia.",
};

export default function SkillsPage() {
  return (
    <section>
      <SectionTitle title="Skills & Resume" />

      <ul className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <SkillBadge key={s} name={s} />
        ))}
      </ul>

      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-xl font-bold">Curriculum Vitae / Resume</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          View or download a copy of my latest resume for education, technical
          skills, and academic project details.
        </p>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-600 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400"
        >
          View / Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}