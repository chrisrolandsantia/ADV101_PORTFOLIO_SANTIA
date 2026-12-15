export default function Footer({ owner = "Chris Roland D. Santia" }) {
  return (
    <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto max-w-4xl px-6">
        <p>© {new Date().getFullYear()} {owner}. Built with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
}