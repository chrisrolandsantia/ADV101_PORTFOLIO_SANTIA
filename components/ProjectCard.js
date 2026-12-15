export default function ProjectCard({ project, index }) {
  return (
    <li>
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="group flex items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 transition duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:bg-white hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 dark:hover:shadow-black/40"
      >
        <div>
          <span className="text-xs text-blue-700 dark:text-blue-400">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
            {project.desc}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white transition-colors group-hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:group-hover:bg-slate-200">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
          <span className="sr-only">View on GitHub</span>
        </span>
      </a>
    </li>
  );
}