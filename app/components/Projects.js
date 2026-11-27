const projects = [
  {
    title: "Interactive Task Tracker",
    desc: "A task tracker app where you can add, update, and manage your tasks.",
    tech: "JavaScript",
    link: "https://github.com/chrisrolandsantia/Prefinal_Laboratory_Activity_Santia",
  },
  {
    title: "GameZone",
    desc: "A game list website with a login page and a game search bar.",
    tech: "HTML, CSS",
    link: "https://github.com/chrisrolandsantia/PROJECT-CC101-G15",
  },
  {
    title: "Student Directory",
    desc: "A directory app for browsing student information, built for Lab 3.",
    tech: "Next.js, JavaScript, Tailwind CSS",
    link: "https://github.com/chrisrolandsantia2016-cpu/Santia_Chris_Roland_D._Lab3_StudentDirectory",
  },
  {
    title: "Lab Website",
    desc: "A laboratory activity website focused on layout and styling.",
    tech: "CSS",
    link: "https://github.com/chrisrolandsantia/LAB-1",
  },
];

export default function Projects() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-5">Projects</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 border-t-4 border-t-red-500"
          >
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-stone-600 dark:text-stone-300 mb-3">{p.desc}</p>
            <span className="block text-sm font-medium text-red-600 dark:text-red-400">
              {p.tech}
            </span>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 text-sm underline"
            >
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}