
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#eef7ff] text-[#17324d]">

      {/* ================= NAVBAR ================= */}
      <nav className="max-w-6xl mx-auto px-6 py-7 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2.5">

          <div className="w-8 h-8 rounded-lg bg-[#3f8fc9] text-white flex items-center justify-center font-bold text-sm shadow-[0_6px_15px_rgba(63,143,201,0.25)]">
            P
          </div>

          <span className="font-semibold tracking-tight text-[#17324d]">
            promptly
          </span>

        </Link>


        <div className="hidden md:flex items-center gap-8 text-sm text-[#5f7890]">

          <a
            href="#features"
            className="hover:text-[#3f8fc9] transition"
          >
            Features
          </a>

          <a
            href="#how"
            className="hover:text-[#3f8fc9] transition"
          >
            How it works
          </a>

        </div>


        <div className="flex items-center gap-3">

          <Link
            href="/login"
            className="text-sm text-[#5f7890] hover:text-[#3f8fc9] transition"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="bg-[#4d96d2] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#3685c0] transition shadow-[0_8px_20px_rgba(77,150,210,0.22)]"
          >
            Get started
          </Link>

        </div>

      </nav>


      {/* ================= HERO SECTION ================= */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-28">

        <div className="max-w-3xl">

          <div className="flex items-center gap-2 mb-7">

            <span className="w-2 h-2 rounded-full bg-[#4d96d2] shadow-[0_0_10px_rgba(77,150,210,0.45)]" />

            <span className="text-xs font-medium text-[#5f7890]">
              Prompt engineering workspace
            </span>

          </div>


          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-4px] leading-[0.95] text-[#17324d]">

            Better prompts.
            <br />

            <span className="text-[#3f8fc9]">
              Better results.
            </span>

          </h1>


          <p className="mt-7 max-w-xl text-base sm:text-lg leading-7 text-[#5f7890]">

            Create, test and improve your AI prompts in one simple
            workspace. Turn rough ideas into instructions that actually work.

          </p>


          <div className="flex items-center gap-3 mt-9">

            <Link
              href="/signup"
              className="bg-[#4d96d2] text-white px-6 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#3685c0] transition shadow-[0_12px_28px_rgba(77,150,210,0.24)]"
            >
              Start building →
            </Link>

            <Link
              href="/login"
              className="px-6 py-3.5 rounded-xl border border-[#bfd8e9] bg-[#ffffff] text-[#52718a] text-sm font-medium hover:bg-[#e5f4ff] hover:text-[#3f8fc9] hover:border-[#9fc8e2] transition"
            >
              Sign in
            </Link>

          </div>

        </div>


        {/* ================= PROMPT PLAYGROUND PREVIEW ================= */}
        <div className="mt-20 max-w-5xl mx-auto">

          <div className="rounded-2xl border border-[#cfe2ef] bg-white shadow-[0_25px_70px_rgba(48,105,145,0.13)] overflow-hidden">

            {/* TOP BAR */}
            <div className="h-12 border-b border-[#dcebf5] px-5 flex items-center justify-between bg-[#f8fcff]">

              <div className="flex gap-1.5">

                <span className="w-2 h-2 rounded-full bg-[#b8d5e8]" />
                <span className="w-2 h-2 rounded-full bg-[#b8d5e8]" />
                <span className="w-2 h-2 rounded-full bg-[#b8d5e8]" />

              </div>

              <span className="text-[10px] tracking-[2px] text-[#7892a8] uppercase">
                Prompt playground
              </span>

            </div>


            {/* CONTENT */}
            <div className="grid md:grid-cols-2">

              {/* PROMPT SIDE */}
              <div className="p-7 md:p-10 border-b md:border-b-0 md:border-r border-[#dcebf5] bg-white">

                <p className="text-[10px] uppercase tracking-[2px] text-[#3f8fc9] font-semibold mb-5">
                  Your prompt
                </p>

                <p className="font-mono text-sm leading-7 text-[#45627a]">

                  Act as a product strategist.

                  <br />
                  <br />

                  Analyze this product idea and identify
                  three opportunities for improvement.

                  <br />
                  <br />

                  Keep the response concise and actionable.

                </p>

              </div>


              {/* OUTPUT SIDE */}
              <div className="p-7 md:p-10 bg-[#f3faff]">

                <div className="flex justify-between items-center mb-5">

                  <p className="text-[10px] uppercase tracking-[2px] text-[#3f8fc9] font-semibold">
                    Output
                  </p>

                  <span className="text-[10px] px-2 py-1 rounded-md bg-[#e1f2fc] text-[#3f8fc9] font-semibold border border-[#cde7f6]">
                    94 score
                  </span>

                </div>

                <p className="text-sm leading-7 text-[#5f7890]">

                  01 — Simplify the onboarding experience.

                  <br />
                  <br />

                  02 — Introduce personalized recommendations.

                  <br />
                  <br />

                  03 — Create a stronger feedback loop.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="border-t border-[#d2e4ef] bg-[#ffffff]"
      >

        <div className="max-w-6xl mx-auto px-6 py-24">

          <div className="max-w-xl mb-14">

            <p className="text-xs font-semibold text-[#3f8fc9] mb-3">
              WHY PROMPTLY
            </p>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-2px] text-[#17324d]">

              Everything you need to
              <br />
              work better with AI.

            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-12">

            {/* BUILD */}
            <div>

              <span className="text-xs text-[#3f8fc9] font-semibold">
                01
              </span>

              <h3 className="mt-5 text-lg font-semibold text-[#17324d]">
                Build
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#688198]">
                Create structured prompts with clear instructions,
                context and desired outputs.
              </p>

            </div>


            {/* EXPERIMENT */}
            <div>

              <span className="text-xs text-[#3f8fc9] font-semibold">
                02
              </span>

              <h3 className="mt-5 text-lg font-semibold text-[#17324d]">
                Experiment
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#688198]">
                Test different instructions and compare how small
                changes affect your results.
              </p>

            </div>


            {/* IMPROVE */}
            <div>

              <span className="text-xs text-[#3f8fc9] font-semibold">
                03
              </span>

              <h3 className="mt-5 text-lg font-semibold text-[#17324d]">
                Improve
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#688198]">
                Save your best prompts and build a reusable library
                for future projects.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}
      <section
        id="how"
        className="bg-[#eaf6ff] border-t border-[#d2e4ef]"
      >

        <div className="max-w-6xl mx-auto px-6 py-24">

          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <p className="text-xs font-semibold text-[#3f8fc9] mb-4">
                SIMPLE WORKFLOW
              </p>

              <h2 className="text-4xl font-semibold tracking-[-2px] leading-tight text-[#17324d]">

                From idea
                <br />
                to better output.

              </h2>

              <p className="mt-5 text-sm leading-6 text-[#5f7890] max-w-md">

                No complicated setup. Just write your idea,
                experiment with it and keep what works.

              </p>

            </div>


            {/* RIGHT */}
            <div>

              {[
                ["01", "Write your idea"],
                ["02", "Structure your prompt"],
                ["03", "Test the output"],
                ["04", "Save what works"],
              ].map(([number, text]) => (

                <div
                  key={number}
                  className="flex items-center gap-6 py-5 border-b border-[#c5dce9] hover:border-[#7fb4d7] transition"
                >

                  <span className="text-xs text-[#3f8fc9] font-semibold">
                    {number}
                  </span>

                  <span className="text-lg font-medium text-[#29465f]">
                    {text}
                  </span>

                  <span className="ml-auto text-[#7f9ab0]">
                    →
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="px-6 py-24 bg-white border-t border-[#d2e4ef]">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-xs font-semibold text-[#3f8fc9] mb-4">
            READY?
          </p>

          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-3px] text-[#17324d]">

            Start building better prompts.

          </h2>

          <p className="mt-5 text-sm text-[#688198]">
            Your AI workflow deserves better instructions.
          </p>

          <Link
            href="/signup"
            className="inline-block mt-8 bg-[#4d96d2] text-white px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#3685c0] transition shadow-[0_12px_28px_rgba(77,150,210,0.24)]"
          >
            Create your workspace →
          </Link>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#d2e4ef] bg-[#eaf6ff]">

        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">

            <div className="w-7 h-7 rounded-md bg-[#3f8fc9] text-white flex items-center justify-center text-xs font-bold shadow-[0_5px_12px_rgba(63,143,201,0.20)]">
              P
            </div>

            <span className="text-sm font-semibold text-[#17324d]">
              promptly
            </span>

          </div>

          <p className="text-xs text-[#7892a8]">
            Prompt Engineering Playground
          </p>

        </div>

      </footer>

    </main>
  );
}

