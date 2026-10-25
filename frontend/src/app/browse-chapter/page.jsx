
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "./BrowseChapter.css";

const chapters = [
  {
    id: "01",
    title: "Introduction to Prompt Engineering",
    description:
      "Understand what prompt engineering is, how AI interprets prompts, and why good instructions matter.",
    category: "Fundamentals",
    level: "Beginner",
    lessons: 6,
    duration: "18 min",
  },
  {
    id: "02",
    title: "Anatomy of a Good Prompt",
    description:
      "Learn the essential building blocks of a powerful prompt including role, context, task and constraints.",
    category: "Fundamentals",
    level: "Beginner",
    lessons: 8,
    duration: "24 min",
  },
  {
    id: "03",
    title: "Prompting Techniques",
    description:
      "Explore zero-shot, few-shot, role prompting and other techniques for getting better AI responses.",
    category: "Techniques",
    level: "Intermediate",
    lessons: 10,
    duration: "32 min",
  },
  {
    id: "04",
    title: "Common Prompting Mistakes",
    description:
      "Discover common mistakes that reduce response quality and learn how to write clearer prompts.",
    category: "Best Practices",
    level: "Beginner",
    lessons: 7,
    duration: "20 min",
  },
  {
    id: "05",
    title: "Advanced Prompt Engineering",
    description:
      "Go beyond the basics with structured prompts, prompt chaining and advanced reasoning techniques.",
    category: "Advanced",
    level: "Advanced",
    lessons: 12,
    duration: "40 min",
  },
  {
    id: "06",
    title: "Prompt Testing & Optimization",
    description:
      "Learn how to test, compare and continuously improve prompts for more reliable results.",
    category: "Optimization",
    level: "Intermediate",
    lessons: 9,
    duration: "28 min",
  },
];

export default function BrowseChapter() {
  // Router: chapter ke lesson page par jaane ke liye
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Fundamentals",
    "Techniques",
    "Best Practices",
    "Advanced",
    "Optimization",
  ];

  const filteredChapters = chapters.filter((chapter) => {

    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      chapter.title.toLowerCase().includes(searchText) ||
      chapter.description.toLowerCase().includes(searchText);

    const matchesCategory =
      activeCategory === "All" ||
      chapter.category === activeCategory;

    return matchesSearch && matchesCategory;
  });


  return (
    <main className="min-h-screen bg-[#eef7ff] text-[#172033]">

      {/* NAVBAR */}

      <header className="border-b border-[#dce5ed] bg-white">

        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <Link href="/" className="flex items-center gap-3">

            <div className="w-9 h-9 rounded-xl bg-[#438dcc] text-white flex items-center justify-center font-bold">
              ✦
            </div>

            <div>

              <h2 className="font-bold text-[#172033]">
                Promptly
              </h2>

              <span className="text-[8px] tracking-[2px] text-[#8290a0]">
                PROMPT ENGINEERING
              </span>

            </div>

          </Link>


          <nav className="hidden md:flex items-center gap-8 text-sm text-[#718295]">

            <Link
              href="/"
              className="hover:text-[#438dcc] transition"
            >
              Home
            </Link>

            <Link
              href="/browse-chapter"
              className="text-[#438dcc] font-semibold"
            >
              Chapters
            </Link>

            <Link
              href="/playground"
              className="hover:text-[#438dcc] transition"
            >
              Playground
            </Link>

          </nav>


          <Link
            href="/login"
            className="px-4 py-2 rounded-lg border border-[#dce5ed] bg-white text-sm text-[#52657a] hover:bg-[#f5fbff] hover:text-[#438dcc] transition"
          >
            Log in
          </Link>

        </div>

        <nav>
          <a href="/">Home</a>

          <a href="/browse-chapter" className="active-link">
            Chapters
          </a>

          <a href="/playground">Playground</a>
        </nav>

        <button
          type="button"
          className="profile-btn"
          onClick={() => router.push("/login")}
        >
         
      
        </button>
      </header>


      {/* HERO */}

      <section className="bg-gradient-to-br from-[#e5f4ff] via-[#f5fbff] to-[#eaf5ff] border-b border-[#dce5ed]">

        <div className="max-w-6xl mx-auto px-6 py-20">

          <div className="max-w-3xl">

            <div className="flex items-center gap-2 mb-6">

              <span className="w-2 h-2 rounded-full bg-[#4d96d2]" />

              <span className="text-[10px] tracking-[2px] font-bold text-[#5796c8]">
                LEARNING PATH
              </span>

            </div>


            <h1 className="text-5xl md:text-6xl font-bold tracking-[-3px] leading-tight">

              Explore the world of

              <br />

              <span className="text-[#438dcc]">
                Prompt Engineering.
              </span>

            </h1>


            <p className="mt-6 max-w-2xl text-sm md:text-base leading-7 text-[#63778b]">

              Build your prompting skills step by step. Explore carefully
              structured chapters designed to help you create better prompts
              and get better AI results.

            </p>


            <div className="flex gap-10 mt-9">

              <div>

                <strong className="block text-2xl text-[#438dcc]">
                  06
                </strong>

                <span className="text-xs text-[#8290a0]">
                  Chapters
                </span>

              </div>


              <div>

                <strong className="block text-2xl text-[#438dcc]">
                  52+
                </strong>

                <span className="text-xs text-[#8290a0]">
                  Lessons
                </span>

              </div>


              <div>

                <strong className="block text-2xl text-[#438dcc]">
                  Beginner
                </strong>

                <span className="text-xs text-[#8290a0]">
                  to Advanced
                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="hero-decoration">
          <div className="circle circle-one"></div>
          <div className="circle circle-two"></div>

          <div className="floating-card">
            

           

            <div className="progress-line">
              <div></div>
            </div>
          </div>
        </div>
      </section>


      {/* CONTENT */}

      <main className="max-w-6xl mx-auto px-6 py-14">

        {/* SEARCH */}

        <div className="flex flex-col lg:flex-row gap-5 justify-between">

          <div className="w-full lg:max-w-sm">

            <div className="flex items-center gap-3 px-4 h-12 bg-white border border-[#dce5ed] rounded-xl">

              <span className="text-[#8fa2b4]">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search chapters..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none bg-transparent text-sm text-[#26364a] placeholder:text-[#aab5bf]"
              />

            </div>

          </div>


          {/* CATEGORIES */}

          <div className="flex flex-wrap gap-2">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? "px-4 py-2 rounded-lg bg-[#4d96d2] text-white text-xs font-semibold shadow-[0_6px_15px_rgba(67,145,207,0.15)]"
                    : "px-4 py-2 rounded-lg bg-white border border-[#dce5ed] text-[#718295] text-xs font-medium hover:border-[#72afe0] hover:text-[#438dcc] transition"
                }
              >
                {category}
              </button>

            ))}

          </div>

        </div>


        {/* HEADING */}

        <div className="flex items-end justify-between mt-14 mb-7">

          <div>

            <span className="text-[10px] tracking-[2px] text-[#438dcc] font-bold">
              YOUR LEARNING PATH
            </span>

            <h2 className="text-3xl font-bold tracking-[-1.5px] mt-2">
              Browse Chapters
            </h2>

          </div>

          <p className="text-xs text-[#8290a0]">
            {filteredChapters.length}{" "}
            {filteredChapters.length === 1
              ? "chapter"
              : "chapters"}{" "}
            available
          </p>

        </div>


        {/* CARDS */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredChapters.map((chapter) => (

            <article
              key={chapter.id}
              className="bg-white border border-[#dce5ed] rounded-2xl p-6 shadow-[0_10px_30px_rgba(50,90,125,0.06)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(50,90,125,0.10)] transition"
            >

              <div className="flex items-center justify-between">

                <div className="w-10 h-10 rounded-xl bg-[#e5f4ff] text-[#438dcc] flex items-center justify-center font-bold text-sm">
                  {chapter.id}
                </div>

                <span className="px-3 py-1 rounded-md bg-[#f0f7fc] text-[#5796c8] text-[10px] font-semibold">
                  {chapter.level}
                </span>

              </div>


              <div className="h-px bg-[#e5edf3] my-5" />


              <span className="text-[9px] uppercase tracking-[1.5px] text-[#5796c8] font-bold">
                {chapter.category}
              </span>


              <h3 className="mt-3 text-lg font-bold leading-snug text-[#26364a]">
                {chapter.title}
              </h3>


              <p className="mt-3 text-sm leading-6 text-[#718295]">
                {chapter.description}
              </p>


              <div className="flex gap-5 mt-6 text-[11px] text-[#899aaa]">

                <span>
                  ◉ {chapter.lessons} Lessons
                </span>

                <span>
                  ◷ {chapter.duration}
                </span>

              </div>

              <button
                type="button"
                className="start-btn"
                onClick={() => router.push(`/chapter/${chapter.id}`)}
              >
                <span>Start Chapter</span>
                <b>→</b>
              </button>
            </article>

          ))}

        </div>


        {/* EMPTY */}

        {filteredChapters.length === 0 && (

          <div className="text-center py-20">

            <div className="text-3xl text-[#72afe0]">
              ⌕
            </div>

            <h3 className="mt-4 text-lg font-bold">
              No chapters found
            </h3>

            <p className="mt-2 text-sm text-[#8290a0]">
              Try searching with a different keyword.
            </p>

          </div>

        )}

      </main>


      {/* FOOTER */}

      <footer className="border-t border-[#dce5ed] bg-white">

        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">

            <div className="w-7 h-7 rounded-lg bg-[#438dcc] text-white flex items-center justify-center text-xs font-bold">
              ✦
            </div>

            <span className="text-sm font-semibold">
              Promptly
            </span>

          </div>

          <p className="text-xs text-[#899aaa]">
            Learn. Experiment. Improve.
          </p>

        </div>

      </footer>

    </main>
  );
}
