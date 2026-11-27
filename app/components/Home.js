
export default function Home({ go }) {
  return (
    <section className="min-h-[70vh] flex items-start py-12 md:pt-20 md:pb-12">
      <div className="w-full max-w-5xl">

        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-10 h-[2px] bg-red-500"></span>
            <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
              Hello, I&apos;m a BSIT student
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Chris Roland
            <br />
            <span className="text-stone-900 dark:text-stone-100">
              D. Santia
            </span>
          </h1>

          <p className="mt-6 text-stone-600 dark:text-stone-300 text-base leading-7 max-w-lg">
            I&apos;m an aspiring web developer from Davao City who enjoys
            creating websites, exploring new technologies, and turning ideas
            into real projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => go("Projects")}
              className="px-6 py-3 rounded-full bg-red-500 text-white font-semibold shadow-[3px_3px_0_#1c1917] dark:shadow-[3px_3px_0_#fca5a5] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              View my projects
            </button>

            <button
              onClick={() => go("Contact")}
              className="px-6 py-3 rounded-full border border-stone-400 dark:border-stone-600 font-semibold hover:border-red-500 hover:text-red-500 transition-colors"
            >
              Contact me
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
