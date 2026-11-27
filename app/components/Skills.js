const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React JS",
  "Tailwind CSS",
  "MySQL",
  "Git & GitHub",
  "Vercel",
];

export default function Skills() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-5">Skills</h2>
      <ul className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <li
            key={s}
            className="px-4 py-2 rounded-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
          >
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}