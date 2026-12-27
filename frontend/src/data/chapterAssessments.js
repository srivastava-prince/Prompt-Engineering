export const chapterAssessments = {
  "01": {
    practical: [
      {
        id: "ch01-p1",
        title: "Explain a technical topic to a beginner",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "You want an AI to explain how Wi-Fi works to a high school student who has zero networking background. Write a clear prompt that applies Role, Task, Context, and Output Format.",
        placeholder:
          "Write your prompt here... (Tip: include a role, the exact topic, who the audience is, and the format you want.)",
        rubric: [
          "Defines a helpful role or teaching perspective",
          "Clearly states the task (explaining Wi-Fi) and beginner audience/context",
          "Specifies an output format (e.g., bullet points, analogy, short paragraphs)",
          "AI response is simple, accurate, and matches the requested format",
        ],
      },
      {
        id: "ch01-p2",
        title: "Turn a vague study request into a clear prompt",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "A student originally asked: 'Help me with photosynthesis.' Rewrite this into an effective prompt that produces a structured, exam-ready summary for a middle school science test.",
        placeholder:
          "Write an improved, specific prompt to replace 'Help me with photosynthesis.'...",
        rubric: [
          "Replaces the vague request with a concrete, specific task",
          "Includes audience/context (middle school exam prep)",
          "Requests a clear structure or format (steps, bullets, table, or quiz)",
          "AI response is well-structured, concise, and useful for studying",
        ],
      },
    ],
    mcqs: [
      {
        question: "What is the main goal of prompt engineering?",
        options: [
          "Training a brand-new AI model from scratch",
          "Designing and improving instructions so AI gives more useful, relevant results",
          "Replacing the need to verify AI answers",
          "Making prompts as long as possible regardless of clarity",
        ],
        correctIndex: 1,
        explanation:
          "Prompt engineering focuses on crafting and refining clear instructions to guide AI toward more useful, relevant responses.",
      },
      {
        question:
          "Which of the following is NOT one of the four basic building blocks introduced in this chapter?",
        options: ["Role", "Task", "Model architecture", "Output format"],
        correctIndex: 2,
        explanation:
          "A useful prompt often combines role, task, context, and output format—not the underlying model architecture.",
      },
      {
        question: "Which statement about clear prompts is most accurate?",
        options: [
          "A clear prompt guarantees AI will never make mistakes",
          "Clear instructions reduce ambiguity and improve relevance, though AI can still make mistakes",
          "Output format only matters for coding tasks",
          "Context should be left out so AI guesses freely",
        ],
        correctIndex: 1,
        explanation:
          "Clear instructions reduce ambiguity and improve relevance, but AI outputs should still be reviewed.",
      },
    ],
  },

  "02": {
    practical: [
      {
        id: "ch02-p1",
        title: "Build a prompt with Role, Context, Constraints & Format",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "You are preparing for a junior frontend interview and need to understand CSS Flexbox. Write a prompt that assigns a role, states your context, adds a word limit or constraint, and specifies the output format.",
        placeholder:
          "Include a role, task, interview context, a constraint (e.g., word limit/tone), and output format...",
        rubric: [
          "Assigns a relevant role (e.g., senior frontend mentor/interviewer)",
          "Defines the task and interview-prep context clearly",
          "Includes at least one concrete constraint (length, tone, difficulty) and output format",
          "AI response follows all constraints and is genuinely helpful for interview prep",
        ],
      },
      {
        id: "ch02-p2",
        title: "Design a constrained product feedback email prompt",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Write a prompt asking AI to draft a polite customer apology email for a delayed order. It must specify the sender's role, tone, key facts/context, a word limit, and structure (e.g., subject line + body).",
        placeholder:
          "Write a prompt that specifies role, context, tone, length limit, and email structure...",
        rubric: [
          "Specifies sender role and scenario context clearly",
          "Sets tone and explicit length/content constraints",
          "Requests a clear email format (e.g., subject line, greeting, body, sign-off)",
          "AI response obeys tone, length, and email structure accurately",
        ],
      },
    ],
    mcqs: [
      {
        question: "Why is assigning a role (e.g., 'Act as a JavaScript tutor') helpful?",
        options: [
          "It changes the AI's internet connection speed",
          "It helps establish the perspective, expertise, and style you want",
          "It removes the need to describe the task",
          "It forces the answer to always be one sentence",
        ],
        correctIndex: 1,
        explanation:
          "A role sets the perspective and tone of the response so it aligns with what you need.",
      },
      {
        question: "What is the role of constraints in a prompt?",
        options: [
          "Setting boundaries such as word limits, language, or tone",
          "Adding unrelated trivia to confuse the model",
          "Deleting examples from the prompt",
          "Hiding the desired output structure",
        ],
        correctIndex: 0,
        explanation:
          "Constraints set boundaries (length, tone, language), while output instructions describe the format.",
      },
      {
        question: "Which detail best provides useful context in a prompt?",
        options: [
          "Saying 'Make it good'",
          "Repeating the same question three times",
          "Mentioning your skill level, audience, or relevant background",
          "Leaving out who will read the answer",
        ],
        correctIndex: 2,
        explanation:
          "Context lets AI tailor the depth, vocabulary, and examples to your exact situation.",
      },
    ],
  },

  "03": {
    practical: [
      {
        id: "ch03-p1",
        title: "Write a few-shot sentiment classification prompt",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Create a few-shot prompt that teaches AI to classify customer reviews as Positive, Neutral, or Negative—with at least 2 consistent examples—and test it on: 'The app looks great, though checkout froze twice.'",
        placeholder:
          "Define the labels, include 2+ input→output examples, then give the new review to classify...",
        rubric: [
          "Provides clear allowed labels (Positive / Neutral / Negative)",
          "Includes at least two consistent input-output examples",
          "Includes the target review cleanly in the same pattern",
          "AI response follows the exact classification format demonstrated",
        ],
      },
      {
        id: "ch03-p2",
        title: "Use role + format examples to rewrite technical jargon",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Write a few-shot prompt with a helpful role that translates technical bug notes into friendly user-facing updates. Include at least 2 short examples, then convert: 'API gateway returned 504 timeout during payment webhook retry.'",
        placeholder:
          "Set a role, show 2 technical→friendly examples, then supply the target bug note...",
        rubric: [
          "Establishes a clear communication role (e.g., UX writer or support lead)",
          "Provides consistent before/after examples that model the tone and brevity",
          "Supplies the target bug note cleanly without ambiguity",
          "AI response is friendly, non-technical, accurate, and matches the example style",
        ],
      },
    ],
    mcqs: [
      {
        question: "What defines zero-shot prompting?",
        options: [
          "Giving a task without providing examples of the desired answer",
          "Running a prompt zero times before trusting it",
          "Giving at least ten input/output examples first",
          "Asking AI to generate no text",
        ],
        correctIndex: 0,
        explanation:
          "Zero-shot prompting asks AI to complete a task directly without providing examples first.",
      },
      {
        question: "When is few-shot prompting especially useful?",
        options: [
          "When you want a completely random format every time",
          "When a specific format, tone, or classification pattern matters",
          "When you do not know what output you want",
          "When you want to remove all instructions",
        ],
        correctIndex: 1,
        explanation:
          "Consistent input-output examples teach AI the exact pattern or style you want followed.",
      },
      {
        question: "What is iterative refinement?",
        options: [
          "Accepting the first output without reading it",
          "Reviewing the response, spotting gaps, updating instructions, and trying again",
          "Switching to a vague prompt if a detailed one fails",
          "Running the exact same unchanged prompt ten times",
        ],
        correctIndex: 1,
        explanation:
          "Iterative refinement means inspecting what's missing and tightening your instructions in the next attempt.",
      },
    ],
  },

  "04": {
    practical: [
      {
        id: "ch04-p1",
        title: "Fix a vague coding prompt",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "A developer typed: 'Write some code for my website.' Rewrite it into a clear, detailed prompt to build a responsive newsletter signup component (choose a framework, fields, validation, and output expectations).",
        placeholder:
          "Rewrite 'Write some code for my website' with framework, fields, validation, styling, and explanation...",
        rubric: [
          "Specifies the exact framework/language and component goal",
          "Lists concrete required fields, validation rules, and responsive behavior",
          "Includes clear output expectations (e.g., clean code + brief usage note)",
          "AI response delivers usable, relevant code that satisfies the requirements",
        ],
      },
      {
        id: "ch04-p2",
        title: "Replace 'make it better' with measurable improvements",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Original draft: 'Our product is very good and helps teams do work faster and better every day. Buy it now.' Write a prompt instructing AI to improve it using specific, measurable criteria (audience, tone, clarity, length, CTA)—without contradictory constraints.",
        placeholder:
          "Provide the draft and give specific, measurable revision instructions (avoid vague words like 'better')...",
        rubric: [
          "Includes the supplied draft text clearly",
          "Replaces vague words with measurable criteria (word limit, tone, audience, CTA)",
          "Avoids contradictory instructions and asks for clear output format",
          "AI response visibly improves the draft according to every requested criterion",
        ],
      },
    ],
    mcqs: [
      {
        question: "What is the main issue with 'Write some code for my website'?",
        options: [
          "It includes too many strict constraints",
          "It is too vague and leaves AI guessing the framework, features, and goal",
          "It has too many formatting rules",
          "It forces fact-checking",
        ],
        correctIndex: 1,
        explanation:
          "Vague requests omit essential context like framework, fields, behavior, and layout expectations.",
      },
      {
        question: "Which instruction replaces 'make it better' most effectively?",
        options: [
          "Make it way better.",
          "Improve it somehow.",
          "Shorten it to 120 words, use a friendly tone, and add a clear call to action.",
          "Fix everything please.",
        ],
        correctIndex: 2,
        explanation:
          "Measurable criteria tell AI exactly what counts as an improvement.",
      },
      {
        question: "What should you do after getting a response from a strong prompt?",
        options: [
          "Assume every fact and code snippet is guaranteed correct",
          "Verify important facts, test generated code, and check unclear assumptions",
          "Skip reviewing if the prompt assigned a role",
          "Never ask follow-up clarifying questions",
        ],
        correctIndex: 1,
        explanation:
          "Even well-written prompts cannot guarantee 100% accuracy—always verify facts and test code.",
      },
    ],
  },

  "05": {
    practical: [
      {
        id: "ch05-p1",
        title: "Write a structured prompt with labeled sections",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Plan the MVP for a student habit-tracker web app using a structured prompt with clearly labeled sections (e.g., Context, Task, Constraints, Output Format, and Success Criteria).",
        placeholder:
          "Use clear labeled sections like Context:, Task:, Constraints:, Output Format:, Success Criteria:...",
        rubric: [
          "Uses distinct labeled sections or delimiters to organize instructions",
          "Separates context, task, constraints, and expected output cleanly",
          "Includes concrete success criteria or scope limits for the MVP",
          "AI response follows the structured plan and meets all constraints",
        ],
      },
      {
        id: "ch05-p2",
        title: "Break a complex workflow into reviewable stages",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Instead of saying 'Build an online course platform,' write a multi-step prompt that decomposes planning into sequential stages (e.g., architecture → user flows → review checkpoint) with clear outputs for each stage.",
        placeholder:
          "Write a staged, step-by-step prompt with clear deliverables and a review checkpoint...",
        rubric: [
          "Decomposes the large goal into logical, manageable stages",
          "Defines what output is expected from each stage",
          "Includes a review/evaluation checkpoint before moving to implementation",
          "AI response respects the staged workflow cleanly without jumping ahead recklessly",
        ],
      },
    ],
    mcqs: [
      {
        question: "Why is structured prompting helpful for complex instructions?",
        options: [
          "It hides constraints inside one long paragraph",
          "Separating context, task, constraints, and output makes requirements easier to follow",
          "It removes the need for success criteria",
          "It only works for single-word answers",
        ],
        correctIndex: 1,
        explanation:
          "Labeled sections and delimiters help AI distinguish instructions, data, and constraints clearly.",
      },
      {
        question: "What is prompt chaining?",
        options: [
          "Repeating the same sentence inside one prompt",
          "Using the output of one prompt step as the input to another step",
          "Combining unrelated tasks into one unstructured question",
          "Skipping evaluation between stages",
        ],
        correctIndex: 1,
        explanation:
          "Prompt chaining connects separate, focused prompts into a multi-step workflow.",
      },
      {
        question: "Why evaluate each stage in a multi-step workflow?",
        options: [
          "Errors in an early step can carry forward if left unchecked",
          "Later stages automatically erase earlier mistakes",
          "Evaluation only matters after deployment",
          "You should ignore requirements until the end",
        ],
        correctIndex: 0,
        explanation:
          "Reviewing intermediate results prevents early errors from compounding across the workflow.",
      },
    ],
  },

  "06": {
    practical: [
      {
        id: "ch06-p1",
        title: "Write a rubric-based prompt evaluation",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "You have two prompts:\n• Prompt A: 'Explain cloud computing.'\n• Prompt B: 'Explain cloud computing to a small business owner in 4 bullets with one cost-saving example.'\nWrite an evaluation prompt that defines measurable criteria, requests 1–5 scores, explanations, and one concrete improvement.",
        placeholder:
          "Include both prompts, define measurable criteria, ask for 1–5 scores, reasons, and an improvement...",
        rubric: [
          "Supplies both Prompt A and Prompt B clearly",
          "Defines specific, measurable evaluation criteria (e.g., relevance, clarity, format)",
          "Requests structured scoring (1–5), brief justification, and one actionable improvement",
          "AI response evaluates both prompts fairly using the requested rubric and format",
        ],
      },
      {
        id: "ch06-p2",
        title: "Design a controlled single-change prompt test",
        promptMax: 20,
        responseMax: 15,
        scenario:
          "Write a prompt asking AI to help you systematically test ONE change to a baseline email-summary prompt across 3 representative email scenarios, defining clear pass/fail success criteria.",
        placeholder:
          "Define the baseline prompt, one single change to test, 3 test scenarios, and success criteria...",
        rubric: [
          "Specifies a baseline prompt and isolates ONE clear change for testing",
          "Requests or provides multiple representative test inputs (not just one)",
          "Defines objective pass/fail or scoring success criteria",
          "AI response gives a clear, structured comparison aligned with the testing plan",
        ],
      },
    ],
    mcqs: [
      {
        question: "What should you do BEFORE comparing two prompt versions?",
        options: [
          "Change every sentence randomly",
          "Define clear success criteria (accuracy, relevance, completeness, format)",
          "Delete the original prompt immediately",
          "Test each version on unrelated tasks",
        ],
        correctIndex: 1,
        explanation:
          "Success criteria give you an objective basis for deciding which version performs better.",
      },
      {
        question: "Why change only one important instruction at a time when testing?",
        options: [
          "So you can see which specific change caused the improvement or issue",
          "Because AI rejects prompts with two edits",
          "To avoid saving a baseline prompt",
          "So one single test is enough",
        ],
        correctIndex: 0,
        explanation:
          "Isolating one variable at a time reveals the exact impact of that change.",
      },
      {
        question: "Why test a prompt across multiple representative inputs?",
        options: [
          "A prompt that works once may not work equally well on every input",
          "To guarantee identical wording every time",
          "Single tests always prove reliability",
          "To avoid recording failures",
        ],
        correctIndex: 0,
        explanation:
          "Testing several realistic examples exposes edge cases and measures consistency.",
      },
    ],
  },
};
