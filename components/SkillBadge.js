export default function SkillBadge({ name }) {
  return (
    <li className="rounded-lg bg-slate-900 px-5 py-2.5 text-base font-semibold text-white dark:bg-white dark:text-slate-900">
      {name}
    </li>
  );
}