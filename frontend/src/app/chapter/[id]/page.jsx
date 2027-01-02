"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ChapterPlayground from "@/components/ChapterPlayground";
import ChapterAssessment from "@/components/ChapterAssessment";
import PromptLabIcon from "@/components/PromptLabIcon";
import { chapterAssessments } from "@/data/chapterAssessments";
import { fetchProfile, saveChapterProgress } from "@/lib/auth";
import "./ChapterLesson.css";

const lessons = {
  "01": {
    title: "Introduction to Prompt Engineering",
    category: "Fundamentals",
    level: "Beginner",
    duration: "18 min",
    description:
      "Understand how to communicate with AI and get more useful, relevant results.",
    sections: [
      {
        title: "What is Prompt Engineering?",
        text: "Prompt engineering is the process of designing and improving instructions given to an AI model. A prompt may be a question, command, or detailed description of the result you want.",
        points: [
          "Clearly explain what you want.",
          "Provide relevant context.",
          "Mention your expected answer format.",
        ],
      },
      {
        title: "Why does it matter?",
        text: "Clear instructions help AI understand your goal. They can reduce ambiguity and make the response more relevant, although AI can still make mistakes.",
        points: [
          "Get more relevant answers.",
          "Save time on repeated instructions.",
          "Use AI effectively for study, coding, and writing.",
        ],
      },
      {
        title: "The basic structure of a prompt",
        text: "A useful prompt often contains a role, task, context, and output format. These are helpful building blocks, not mandatory rules for every prompt.",
        points: [
          "Role: Act as a computer science tutor.",
          "Task: Explain machine learning.",
          "Context: I am a beginner.",
          "Format: Use five simple bullet points.",
        ],
      },
    ],
    example: {
      bad: "Explain computers.",
      good: "Act as a computer science teacher. Explain how computers work to a beginner using five simple bullet points and one real-life example.",
      reason: "The improved prompt specifies the role, audience, task, and format.",
    },
    exercise:
      "Ask AI to explain a topic you are studying. Specify your audience, the task, and how you want the answer formatted.",
    exercisePrompt:
      "Act as a patient tutor. Explain [your topic] to a beginner in 5 simple bullet points, and end with one everyday analogy.",
  },

  "02": {
    title: "Anatomy of a Good Prompt",
    category: "Fundamentals",
    level: "Beginner",
    duration: "24 min",
    description:
      "Learn the building blocks that make an AI prompt clear and effective.",
    sections: [
      {
        title: "Give a clear role",
        text: "A role helps establish the perspective or style you want from AI.",
        points: [
          "Act as a programming tutor.",
          "Act as a technical interviewer.",
          "Act as a professional content editor.",
        ],
      },
      {
        title: "Define the task and context",
        text: "Explain the exact task and include information that helps AI tailor its response to your situation.",
        points: [
          "Replace vague requests with specific tasks.",
          "Mention your skill level or intended audience.",
          "Provide relevant examples or background.",
        ],
      },
      {
        title: "Add constraints and output format",
        text: "Constraints set boundaries. Output instructions explain how the result should be presented.",
        points: [
          "Specify a word limit when necessary.",
          "Request a table, checklist, or numbered steps.",
          "Mention the language and tone you prefer.",
        ],
      },
    ],
    example: {
      bad: "Teach me JavaScript.",
      good: "Act as a beginner-friendly JavaScript tutor. Explain variables with three simple examples and finish with a short practice question.",
      reason: "The improved prompt defines the role, topic, examples, and expected ending.",
    },
    exercise:
      "Write a prompt that includes a role, a specific task, useful context, and an expected output format.",
    exercisePrompt:
      "Act as a senior developer. Review the concept of REST APIs for a college student preparing for an interview. Format the answer as a short checklist under 150 words.",
  },

  "03": {
    title: "Prompting Techniques",
    category: "Techniques",
    level: "Intermediate",
    duration: "32 min",
    description:
      "Explore zero-shot, few-shot, role prompting, and iterative refinement.",
    sections: [
      {
        title: "Zero-shot prompting",
        text: "Give AI a task without providing examples of the desired answer.",
        points: [
          "Useful for common and straightforward tasks.",
          "Keep instructions direct and clear.",
          "Example: Summarize this paragraph in three sentences.",
        ],
      },
      {
        title: "Few-shot prompting",
        text: "Provide a small number of examples so AI can follow a particular pattern.",
        points: [
          "Show examples of input and expected output.",
          "Keep examples consistent.",
          "Use this when a specific format or style matters.",
        ],
      },
      {
        title: "Role prompting and refinement",
        text: "Set a useful perspective for AI, then improve your instructions based on the response.",
        points: [
          "Specify the relevant expertise or audience.",
          "Identify what is missing from the first answer.",
          "Add instructions and try again.",
        ],
      },
    ],
    example: {
      bad: "Classify this review.",
      good: "Classify the review as Positive or Negative. Example: 'Loved the service' → Positive. Review: 'The delivery was late and the food was cold.'",
      reason: "The example demonstrates the expected classification pattern.",
    },
    exercise:
      "Try the same task once without examples and once with two examples. Compare the responses.",
    exercisePrompt:
      "Label the tone of each message as Friendly, Neutral, or Urgent.\nExample 1: 'Thanks so much for your help!' -> Friendly\nExample 2: 'Please send the file by 5 PM today.' -> Urgent\nMessage: 'Could you share the meeting notes when you have a moment?'",
  },

  "04": {
    title: "Common Prompting Mistakes",
    category: "Best Practices",
    level: "Beginner",
    duration: "20 min",
    description:
      "Discover common instruction problems and learn how to improve your prompts.",
    sections: [
      {
        title: "Being too vague",
        text: "Broad instructions leave AI guessing about your real goal.",
        points: [
          "State the exact task.",
          "Specify the audience and purpose.",
          "Replace 'make it better' with measurable improvements.",
        ],
      },
      {
        title: "Missing context and constraints",
        text: "Without relevant context, an answer may not fit your requirements.",
        points: [
          "Mention the project or problem.",
          "Include technical or formatting requirements.",
          "Avoid contradictory instructions.",
        ],
      },
      {
        title: "Not checking the answer",
        text: "Even a well-written prompt cannot guarantee that every AI response is correct.",
        points: [
          "Verify important facts.",
          "Test generated code before using it.",
          "Ask for clarification when assumptions are unclear.",
        ],
      },
    ],
    example: {
      bad: "Write some code for my website.",
      good: "Create a responsive React contact form with name, email, and message fields. Include basic validation and explain where the component should be placed.",
      reason: "The improved prompt defines the framework, required fields, behavior, and explanation.",
    },
    exercise:
      "Take one vague prompt you have used before. Rewrite it with a clear task, context, and specific requirements.",
    exercisePrompt:
      "Create a clean 3-step study plan to learn SQL joins in one weekend. Audience: complete beginner. Include one practice query idea per step and keep the plan under 200 words.",
  },

  "05": {
    title: "Advanced Prompt Engineering",
    category: "Advanced",
    level: "Advanced",
    duration: "40 min",
    description:
      "Learn structured instructions, task decomposition, and multi-step AI workflows.",
    sections: [
      {
        title: "Structured prompting",
        text: "Organize complex instructions into clearly labeled sections so requirements are easier to follow.",
        points: [
          "Separate context, task, constraints, and output.",
          "Use headings or delimiters to distinguish supplied data.",
          "Define success criteria.",
        ],
      },
      {
        title: "Break complex tasks into steps",
        text: "Large tasks are often easier to manage as smaller stages with clear outputs.",
        points: [
          "Define the overall objective.",
          "Split work into manageable subtasks.",
          "Review intermediate results before continuing.",
        ],
      },
      {
        title: "Prompt chaining and evaluation",
        text: "Prompt chaining uses the output of one step as input to another. Evaluate each stage rather than assuming the entire workflow is correct.",
        points: [
          "Use separate prompts for distinct stages.",
          "Check intermediate outputs.",
          "Compare results against defined requirements.",
        ],
      },
    ],
    example: {
      bad: "Build my entire application.",
      good: "First propose the application architecture and routes. Next, outline the components and data flow. Wait for review before generating implementation code.",
      reason: "The improved prompt breaks a complex task into reviewable stages.",
    },
    exercise:
      "Choose a complex task and divide it into three stages. Write a separate prompt for each stage and define how you will check the output.",
    exercisePrompt:
      "Task: Plan a personal portfolio website for a frontend developer.\nStage 1: Propose 4 sections and their goals.\nConstraints: Keep it concise and output as a numbered list.\nSuccess criteria: Each section must explain what visitors learn from it.",
  },

  "06": {
    title: "Prompt Testing & Optimization",
    category: "Optimization",
    level: "Intermediate",
    duration: "28 min",
    description:
      "Learn to test prompts systematically and improve response quality.",
    sections: [
      {
        title: "Define success criteria",
        text: "Before comparing prompts, decide what a successful response should contain.",
        points: [
          "Accuracy and relevance.",
          "Following the requested format.",
          "Completeness and clarity.",
        ],
      },
      {
        title: "Test one change at a time",
        text: "Compare versions using the same task and similar conditions. Change one important instruction at a time to understand its effect.",
        points: [
          "Save the original prompt.",
          "Create a revised version.",
          "Compare both against the same criteria.",
        ],
      },
      {
        title: "Evaluate and refine",
        text: "Review multiple outputs when possible. A prompt that works once may not work equally well on every input.",
        points: [
          "Record failures and useful results.",
          "Test different representative examples.",
          "Keep changes that improve your evaluation criteria.",
        ],
      },
    ],
    example: {
      bad: "Make this prompt better.",
      good: "Compare these two prompts using relevance, factual accuracy, and format compliance. Score each criterion from 1 to 5, explain the scores, and recommend one improvement.",
      reason: "The improved prompt defines measurable evaluation criteria.",
    },
    exercise:
      "Create two versions of a prompt, test them on the same three inputs, and record which version better meets your success criteria.",
    exercisePrompt:
      "Evaluate the following prompt on clarity, specificity, and output control (score each 1-5), then suggest one concrete revision:\nPrompt: 'Summarize this article about climate change.'",
  },
};

function ChapterLessonContent({ id, lesson, initialUser }) {
  const router = useRouter();
  const initialEntry = (initialUser?.progress || []).find(
    (entry) => entry.chapterId === id
  );

  const [completed, setCompleted] = useState(Boolean(initialEntry?.completed));
  const [assessmentPassed, setAssessmentPassed] = useState(
    Boolean(initialEntry?.passed)
  );
  const [savedEntry, setSavedEntry] = useState(initialEntry || null);
  const [saveMessage, setSaveMessage] = useState("");
  const [userStats, setUserStats] = useState({
    rank: initialUser?.rank || 1,
    totalPoints: initialUser?.totalPoints || 0,
  });

  const [prompt, setPrompt] = useState(lesson.example.good);
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [drawerWidth, setDrawerWidth] = useState(460);
  const [isResizing, setIsResizing] = useState(false);
  const playgroundInputRef = useRef(null);
  const saveTimerRef = useRef(null);

  // Open the right playground sidebar if navigated via #playground hash
  useEffect(() => {
    if (window.location.hash === "#playground") {
      const timer = setTimeout(() => {
        setIsPlaygroundOpen(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const previous = String(Number(id) - 1).padStart(2, "0");
  const next = String(Number(id) + 1).padStart(2, "0");

  const starters = [
    {
      badge: "Before",
      label: "Try the weak prompt",
      prompt: lesson.example.bad,
    },
    {
      badge: "After",
      label: "Try the improved prompt",
      prompt: lesson.example.good,
    },
    {
      badge: "Exercise",
      label: "Chapter practice starter",
      prompt: lesson.exercisePrompt,
    },
  ];

  const openPlaygroundWithPrompt = (text) => {
    if (typeof text === "string") {
      setPrompt(text);
    }
    setIsPlaygroundOpen(true);
    setTimeout(() => {
      playgroundInputRef.current?.focus();
    }, 260);
  };

  const closePlayground = useCallback(() => {
    setIsPlaygroundOpen(false);
  }, []);

  const showSaveToast = useCallback((message) => {
    setSaveMessage(message);
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => setSaveMessage(""), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  const persistProgress = useCallback(
    async (payload, successMsg = "Saved to profile ✓") => {
      try {
        const result = await saveChapterProgress({
          chapterId: id,
          ...payload,
        });

        if (result.unauthorized) {
          router.replace(`/login?next=/chapter/${id}`);
          return;
        }

        if (result.user) {
          setUserStats({
            rank: result.user.rank || 1,
            totalPoints: result.user.totalPoints || 0,
          });
          const updatedEntry = (result.user.progress || []).find(
            (item) => item.chapterId === id
          );
          if (updatedEntry) {
            setSavedEntry(updatedEntry);
            setCompleted(Boolean(updatedEntry.completed));
            setAssessmentPassed(Boolean(updatedEntry.passed));
          }
          showSaveToast(successMsg);
        }
      } catch {
        showSaveToast("Could not sync progress");
      }
    },
    [id, router, showSaveToast]
  );

  const handleAssessmentPass = useCallback(() => {
    setAssessmentPassed(true);
    setCompleted(true);
  }, []);

  const handleToggleComplete = () => {
    const nextCompleted = !completed;
    setCompleted(nextCompleted);
    persistProgress(
      { completed: nextCompleted },
      nextCompleted ? "Chapter completed & saved ✓" : "Chapter status updated"
    );
  };

  const chapterAssessment = chapterAssessments[id] || {
    practical: [],
    mcqs: [],
  };

  return (
    <main
      className={`lesson-page ${isPlaygroundOpen ? "playground-open" : ""} ${
        isResizing ? "playground-resizing" : ""
      }`}
      style={{ "--pg-drawer-width": `${drawerWidth}px` }}
    >
      <div className="lesson-content-shell">
        <header className="lesson-navbar">
          <Link href="/browse-chapter" className="lesson-brand">
            <span><PromptLabIcon /></span> promptly
          </Link>

          <div className="lesson-nav-actions">
            <Link href="/leaderboard" className="nav-sub-link">
              Leaderboard
            </Link>
            <Link href="/profile" className="nav-sub-link">
              Profile (#{userStats.rank})
            </Link>

            <button
              type="button"
              className={`nav-playground-toggle ${
                isPlaygroundOpen ? "active" : ""
              }`}
              onClick={() => setIsPlaygroundOpen((open) => !open)}
              aria-expanded={isPlaygroundOpen}
            >
              <span><PromptLabIcon /></span> {isPlaygroundOpen ? "Hide Playground" : "Playground"}
            </button>

            <button
              type="button"
              className="back-chapters"
              onClick={() => router.push("/browse-chapter")}
            >
              ← All Chapters
            </button>
          </div>
        </header>

        <section className="lesson-hero">
          <div className="lesson-breadcrumb">
            <button onClick={() => router.push("/browse-chapter")}>
              Learning Path
            </button>
            <span>/</span>
            <span>Chapter {id}</span>
          </div>

          <div className="lesson-kicker">
            CHAPTER {id} <span>•</span> {lesson.category.toUpperCase()}
          </div>

          <h1>{lesson.title}</h1>
          <p>{lesson.description}</p>

          <div className="lesson-meta">
            <span>◉ {lesson.level}</span>
            <span>◷ {lesson.duration}</span>
            <span>▤ {lesson.sections.length} lessons</span>
            <span>
              ✎ {chapterAssessment.practical.length} practical +{" "}
              {chapterAssessment.mcqs.length} MCQs
            </span>
            <span><PromptLabIcon /> Interactive sidebar playground</span>
          </div>
        </section>

        <div className="lesson-layout">
          <aside className="lesson-sidebar">
            <span className="lesson-sidebar-label">IN THIS CHAPTER</span>

            {lesson.sections.map((section, index) => (
              <a key={section.title} href={`#section-${index + 1}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </a>
            ))}

            <a href="#assessment">
              <span>{assessmentPassed ? "✓" : "04"}</span>
              Chapter Assessment
            </a>

            <button
              type="button"
              className={`sidebar-playground-btn ${
                isPlaygroundOpen ? "active" : ""
              }`}
              onClick={() => setIsPlaygroundOpen((open) => !open)}
            >
              <span><PromptLabIcon /></span>
              {isPlaygroundOpen ? "Close Playground" : "Open Playground"}
            </button>

            <div className="lesson-progress">
              <span>CHAPTER STATUS</span>
              <strong>{completed ? "Completed ✓" : "In progress"}</strong>
              <div className="lesson-progress-track">
                <div style={{ width: completed ? "100%" : "10%" }} />
              </div>
            </div>
          </aside>

          <article className="lesson-body">
            <div className="lesson-welcome">
              <span><PromptLabIcon /></span>
              <div>
                <strong>Welcome to Chapter {id}</strong>
                <p>
                  Read the concepts, click <strong>Try this prompt</strong> on
                  any practical example, and test it live in the adjustable
                  right playground sidebar.
                </p>
              </div>
            </div>

            {lesson.sections.map((section, index) => (
              <section
                className="lesson-topic"
                id={`section-${index + 1}`}
                key={section.title}
              >
                <span className="topic-number">
                  {String(index + 1).padStart(2, "0")} / CONCEPT
                </span>

                <h2>{section.title}</h2>
                <p>{section.text}</p>

                <ul>
                  {section.points.map((point) => (
                    <li key={point}>
                      <span>✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section className="lesson-example" id="practical-example">
              <span className="topic-number">PRACTICAL EXAMPLE</span>
              <h2>Improve the prompt</h2>

              <div className="prompt-example-box basic">
                <div className="example-box-header">
                  <span>BEFORE</span>
                  <button
                    type="button"
                    className="try-example-btn"
                    onClick={() => openPlaygroundWithPrompt(lesson.example.bad)}
                  >
                    Try this prompt ↗
                  </button>
                </div>
                <p>{lesson.example.bad}</p>
              </div>

              <div className="prompt-example-box improved">
                <div className="example-box-header">
                  <span>AFTER</span>
                  <button
                    type="button"
                    className="try-example-btn improved"
                    onClick={() => openPlaygroundWithPrompt(lesson.example.good)}
                  >
                    Try this prompt ↗
                  </button>
                </div>
                <p>{lesson.example.good}</p>
              </div>

              <p className="example-reason">
                <strong>Why it works:</strong> {lesson.example.reason}
              </p>
            </section>

            <section className="lesson-exercise" id="playground">
              <span className="topic-number">YOUR TURN</span>
              <h2>Practice what you learned</h2>
              <p>{lesson.exercise}</p>

              <div className="exercise-actions">
                <button
                  type="button"
                  className="open-exercise-btn"
                  onClick={() =>
                    openPlaygroundWithPrompt(lesson.exercisePrompt)
                  }
                >
                  <PromptLabIcon /> Try Exercise in Playground ↗
                </button>
                <span className="exercise-hint">
                  Opens in the resizable right sidebar alongside this chapter.
                </span>
              </div>
            </section>

            <div className="lesson-finish">
              <div>
                <h3>
                  {completed ? "Chapter completed!" : "Finished this chapter?"}
                </h3>
                <p>
                  {saveMessage
                    ? saveMessage
                    : completed
                    ? "Progress saved to your profile and leaderboard."
                    : "Mark this chapter complete when you finish the lesson."}
                </p>
              </div>

              <button
                className={
                  completed ? "finish-button completed" : "finish-button"
                }
                onClick={handleToggleComplete}
              >
                {completed ? "✓ Completed" : "Mark Complete"}
              </button>
            </div>

            <div className="lesson-navigation">
              {Number(id) > 1 ? (
                <button onClick={() => router.push(`/chapter/${previous}`)}>
                  <span>← Previous Chapter</span>
                  <strong>Chapter {previous}</strong>
                </button>
              ) : (
                <button onClick={() => router.push("/browse-chapter")}>
                  <span>← Go back</span>
                  <strong>All Chapters</strong>
                </button>
              )}

              {Number(id) < 6 ? (
                <button
                  className="next-chapter"
                  onClick={() => router.push(`/chapter/${next}`)}
                >
                  <span>Next Chapter →</span>
                  <strong>Chapter {next}</strong>
                </button>
              ) : (
                <button
                  className="next-chapter"
                  onClick={() => router.push("/browse-chapter")}
                >
                  <span>Finished all chapters? →</span>
                  <strong>Back to Chapters</strong>
                </button>
              )}
            </div>
          </article>
        </div>

        {/* STANDALONE END-OF-CHAPTER ASSESSMENT SECTION */}
        <section
          className="chapter-assessment-section"
          id="assessment"
          aria-labelledby="assessment-heading"
        >
          <div className="chapter-assessment-inner">
            <div className="chapter-assessment-intro">
              <span className="topic-number">
                CHAPTER {id} • END-OF-CHAPTER ASSESSMENT
              </span>
              <h2 id="assessment-heading">Test your knowledge</h2>
              <p>
                Finished Chapter {id}: {lesson.title}? Write real prompts for
                AI-graded practical challenges (70 marks) and answer a few quick
                MCQs (30 marks).
              </p>
            </div>

            <ChapterAssessment
              chapterId={id}
              chapterTitle={lesson.title}
              assessment={chapterAssessment}
              savedProgress={savedEntry}
              onProgressSave={(payload) =>
                persistProgress(payload, "Assessment score saved to profile ✓")
              }
              onPass={handleAssessmentPass}
              onOpenPlayground={openPlaygroundWithPrompt}
            />
          </div>
        </section>

        <footer className="lesson-footer">
          <strong><PromptLabIcon /> promptly</strong>
          <span>Learn. Experiment. Improve.</span>
        </footer>
      </div>

      <ChapterPlayground
        isOpen={isPlaygroundOpen}
        onClose={closePlayground}
        width={drawerWidth}
        onWidthChange={setDrawerWidth}
        isResizing={isResizing}
        onResizingChange={setIsResizing}
        chapterId={id}
        chapterTitle={lesson.title}
        starters={starters}
        prompt={prompt}
        setPrompt={setPrompt}
        textareaRef={playgroundInputRef}
      />
    </main>
  );
}

export default function ChapterLesson() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id || "").padStart(2, "0");
  const lesson = lessons[id];

  const [authChecking, setAuthChecking] = useState(true);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      try {
        const result = await fetchProfile();
        if (!active) return;

        if (result.unauthorized || !result.user) {
          router.replace(`/login?next=/chapter/${id}`);
          return;
        }

        setUser(result.user);
      } catch (err) {
        if (!active) return;
        setAuthError(
          err.message || "Could not verify your session. Check your backend."
        );
      } finally {
        if (active) setAuthChecking(false);
      }
    };

    verifySession();
    return () => {
      active = false;
    };
  }, [id, router]);

  if (!lesson) {
    return (
      <main className="lesson-not-found">
        <h1>Chapter not found</h1>
        <p>Please select a valid chapter from Browse Chapters.</p>
        <button onClick={() => router.push("/browse-chapter")}>
          Back to Chapters
        </button>
      </main>
    );
  }

  if (authChecking) {
    return (
      <main className="lesson-not-found">
        <h1>Checking your session...</h1>
        <p>Please wait while we verify your login and load your progress.</p>
      </main>
    );
  }

  if (authError && !user) {
    return (
      <main className="lesson-not-found">
        <h1>Unable to open chapter</h1>
        <p>{authError}</p>
        <button onClick={() => router.replace(`/login?next=/chapter/${id}`)}>
          Go to Login
        </button>
      </main>
    );
  }

  return <ChapterLessonContent key={id} id={id} lesson={lesson} initialUser={user} />;
}