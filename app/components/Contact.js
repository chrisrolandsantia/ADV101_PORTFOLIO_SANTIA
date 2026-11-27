export default function Contact() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-5">Contact</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="text-slate-500 dark:text-slate-400">Email</dt>
        <dd>
          <a className="underline" href="mailto:chrisroland.santia@hcdc.edu.ph">
            chrisroland.santia@hcdc.edu.ph
          </a>
        </dd>
        <dt className="text-slate-500 dark:text-slate-400">GitHub</dt>
        <dd>
          <a
            className="underline"
            href="https://github.com/chrisrolandsantia"
            target="_blank"
            rel="noreferrer"
          >
            github.com/chrisrolandsantia
          </a>
        </dd>
        <dt className="text-slate-500 dark:text-slate-400">Location</dt>
        <dd>Davao City, Philippines</dd>
      </dl>
    </section>
  );
}