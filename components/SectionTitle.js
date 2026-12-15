export default function SectionTitle({ title }) {
  return (
    <div className="mb-10">
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      <div className="mt-3 h-1 w-16 rounded-full bg-blue-700 dark:bg-blue-400" />
    </div>
  );
}