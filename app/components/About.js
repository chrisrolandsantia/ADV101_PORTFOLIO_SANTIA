export default function About() {
  return (
    <section className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-5">About me</h2>
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        I&apos;m Chris Roland D. Santia, an Information Technology student who
        enjoys turning ideas into working websites and apps. I started with
        plain HTML and CSS, and now I&apos;m learning React and Tailwind CSS to
        build cleaner and more interactive interfaces.
      </p>
      <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="text-slate-500 dark:text-slate-400">Course</dt>
        <dd>BS Information Technology</dd>
        <dt className="text-slate-500 dark:text-slate-400">School</dt>
        <dd>Holy Cross of Davao College</dd>
        <dt className="text-slate-500 dark:text-slate-400">Location</dt>
        <dd>Davao City, Philippines</dd>
      </dl>
    </section>
  );
}