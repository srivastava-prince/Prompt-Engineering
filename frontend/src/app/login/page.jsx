"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#eef7ff] flex items-center justify-center p-6">

      <div className="w-full max-w-5xl min-h-[620px] grid md:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_25px_70px_rgba(50,90,125,0.14)]">

        {/* LEFT SIDE */}

        <section className="relative hidden md:flex flex-col justify-between overflow-hidden p-12 bg-gradient-to-br from-[#e5f4ff] via-[#f5fbff] to-[#eaf5ff]">

          <div className="absolute w-72 h-72 rounded-full bg-[#63b5ef]/10 -right-24 -top-24" />

          <div className="absolute w-56 h-56 rounded-full bg-[#91d3ff]/10 -left-24 -bottom-24" />

          <div className="relative z-10">

            <Link
              href="/"
              className="flex items-center gap-3"
            >

              <div className="w-10 h-10 rounded-xl bg-white text-[#438dcc] flex items-center justify-center text-xl shadow-[0_8px_22px_rgba(50,120,170,0.13)]">
                ✦
              </div>

              <span className="text-2xl font-bold text-[#172033]">
                Promptly
              </span>

            </Link>

          </div>


          <div className="relative z-10">

            <span className="text-[10px] font-bold tracking-[1.7px] text-[#5796c8]">
              PROMPT ENGINEERING PLAYGROUND
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-[-1.5px]">

              Welcome back.
              <br />

              <span className="text-[#438dcc]">
                Let's build.
              </span>

            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#63778b]">
              Continue creating, testing and improving your AI prompts
              in your Promptly workspace.
            </p>


            <div className="mt-8 bg-white/80 border border-white rounded-2xl p-5 shadow-[0_10px_30px_rgba(50,120,170,0.08)]">

              <p className="text-[10px] uppercase tracking-[2px] text-[#438dcc] font-semibold mb-4">
                YOUR WORKSPACE
              </p>

              <p className="font-mono text-xs leading-6 text-[#52657a]">
                Act as a product strategist.
                <br />
                Analyze this idea and improve it.
                <br />
                Keep the response concise.
              </p>

            </div>

          </div>


          <div className="relative z-10 flex justify-between text-[10px] text-[#899aaa]">
            <span>© 2026 Promptly</span>
            <span>AI • Prompts • Creativity</span>
          </div>

        </section>


        {/* RIGHT SIDE */}

        <section className="flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-white">

          <div className="w-full max-w-md">

            <div className="md:hidden mb-8">

              <Link
                href="/"
                className="flex items-center gap-2 text-[#438dcc] font-bold"
              >
                ✦ Promptly
              </Link>

            </div>


            <div className="mb-8">

              <h2 className="text-3xl font-bold tracking-tight text-[#172033]">
                Welcome back
              </h2>

              <p className="mt-2 text-sm text-[#8290a0]">
                Sign in to continue to your workspace.
              </p>

            </div>


            <form className="space-y-5">

              <div>

                <label className="block text-xs font-semibold text-[#48586b] mb-2">
                  Email address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full h-12 px-4 rounded-xl border border-[#dce5ed] bg-[#fbfdff] outline-none text-sm text-[#26364a] placeholder:text-[#aab5bf] focus:border-[#72afe0] focus:ring-4 focus:ring-[#5ca4da]/10 transition"
                />

              </div>


              <div>

                <div className="flex justify-between mb-2">

                  <label className="text-xs font-semibold text-[#48586b]">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[11px] text-[#438dcc] font-semibold hover:underline"
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full h-12 px-4 pr-16 rounded-xl border border-[#dce5ed] bg-[#fbfdff] outline-none text-sm text-[#26364a] placeholder:text-[#aab5bf] focus:border-[#72afe0] focus:ring-4 focus:ring-[#5ca4da]/10 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#438dcc]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>


              <label className="flex items-center gap-2 text-xs text-[#7e8a98]">

                <input
                  type="checkbox"
                  className="accent-[#4d96d2]"
                />

                Remember me

              </label>


              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#4d96d2] text-white text-sm font-semibold hover:bg-[#3988c8] transition shadow-[0_9px_22px_rgba(67,145,207,0.20)]"
              >
                Sign in →
              </button>

            </form>


            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 border-t border-[#e2ebf2]" />

              <span className="text-[10px] uppercase tracking-[2px] text-[#a0acb8]">
                or
              </span>

              <div className="flex-1 border-t border-[#e2ebf2]" />

            </div>


            <button
              type="button"
              className="w-full h-12 rounded-xl border border-[#dce5ed] bg-white text-[#52657a] text-sm font-medium hover:bg-[#f5fbff] transition"
            >
              Continue with Google
            </button>


            <p className="text-center mt-7 text-xs text-[#8995a2]">

              Don't have an account?{" "}

              <Link
                href="/signup"
                className="font-semibold text-[#438dcc] hover:underline"
              >
                Create account
              </Link>

            </p>

          </div>

        </section>

      </div>

    </main>
  );
}