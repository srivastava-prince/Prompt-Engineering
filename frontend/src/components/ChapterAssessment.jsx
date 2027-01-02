"use client";

import { useState } from "react";
import PromptLabIcon from "@/components/PromptLabIcon";
import "./ChapterAssessment.css";

const MCQ_POINTS = 10;
const PASS_PERCENT = 70;

function getVerdictClass(score, max) {
  const ratio = max > 0 ? score / max : 0;
  if (ratio >= 0.85) return "excellent";
  if (ratio >= 0.7) return "strong";
  if (ratio >= 0.5) return "developing";
  return "needs-work";
}

export default function ChapterAssessment({
  chapterId,
  chapterTitle = "",
  assessment,
  onPass,
  onProgressSave,
  onOpenPlayground,
  savedProgress = null,
}) {
  const practical = assessment?.practical || [];
  const mcqs = assessment?.mcqs || [];

  // Practical state keyed by task.id
  const [prompts, setPrompts] = useState({});
  const [grading, setGrading] = useState({});
  const [results, setResults] = useState({});
  const [taskErrors, setTaskErrors] = useState({});

  // MCQ state
  const [selected, setSelected] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);

  // Track if we already triggered onPass for the current passing state
  const [hasPassed, setHasPassed] = useState(false);

  if (!practical.length && !mcqs.length) return null;

  const practicalMaxTotal = practical.reduce(
    (sum, task) => sum + (task.promptMax || 20) + (task.responseMax || 15),
    0
  );
  const practicalScoreTotal = practical.reduce(
    (sum, task) => sum + (results[task.id]?.evaluation?.totalScore || 0),
    0
  );
  const practicalGradedCount = practical.filter((task) => results[task.id]).length;

  const mcqMaxTotal = mcqs.length * MCQ_POINTS;
  const mcqCorrectCount = mcqSubmitted
    ? mcqs.reduce(
        (acc, q, index) => (selected[index] === q.correctIndex ? acc + 1 : acc),
        0
      )
    : 0;
  const mcqScoreTotal = mcqCorrectCount * MCQ_POINTS;

  const totalMax = practicalMaxTotal + mcqMaxTotal;
  const totalScore = practicalScoreTotal + mcqScoreTotal;
  const totalPercent = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  const allPracticalGraded = practicalGradedCount === practical.length;
  const allMcqAnswered = Object.keys(selected).length === mcqs.length;
  const assessmentComplete = allPracticalGraded && mcqSubmitted;
  const passed = assessmentComplete && totalPercent >= PASS_PERCENT;

  const maybeNotifyPass = (nextResults, nextMcqSubmitted, nextSelected) => {
    const nextPracticalScore = practical.reduce(
      (sum, t) => sum + (nextResults[t.id]?.evaluation?.totalScore || 0),
      0
    );
    const nextMcqScore = nextMcqSubmitted
      ? mcqs.reduce(
          (acc, q, idx) =>
            nextSelected[idx] === q.correctIndex ? acc + 1 : acc,
          0
        ) * MCQ_POINTS
      : 0;

    const nextTotal = nextPracticalScore + nextMcqScore;
    const nextPracticalDone = practical.every((t) => Boolean(nextResults[t.id]));
    const nextPassed =
      nextPracticalDone &&
      nextMcqSubmitted &&
      totalMax > 0 &&
      (nextTotal / totalMax) * 100 >= PASS_PERCENT;

    if (typeof onProgressSave === "function") {
      onProgressSave({
        chapterId,
        practicalScore: nextPracticalScore,
        mcqScore: nextMcqScore,
        assessmentScore: nextTotal,
        maxScore: totalMax || 100,
        passed: nextPassed,
      });
    }

    if (nextPassed && !hasPassed) {
      setHasPassed(true);
      if (typeof onPass === "function") {
        onPass();
      }
    }
  };

  const evaluateTask = async (task) => {
    const text = (prompts[task.id] || "").trim();
    if (!text) {
      setTaskErrors((prev) => ({
        ...prev,
        [task.id]: "Please write your prompt before submitting for grading.",
      }));
      return;
    }

    setGrading((prev) => ({ ...prev, [task.id]: true }));
    setTaskErrors((prev) => ({ ...prev, [task.id]: "" }));

    try {
      const res = await fetch("http://localhost:5000/gemini/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: text,
          task: task.scenario,
          chapterTitle: `Chapter ${chapterId}: ${chapterTitle}`,
          rubric: task.rubric,
          promptMax: task.promptMax || 20,
          responseMax: task.responseMax || 15,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(
          data.error?.message ||
            data.error ||
            "Could not evaluate your prompt. Check that your backend is running."
        );
      }

      const nextResults = {
        ...results,
        [task.id]: {
          aiResponse: data.aiResponse,
          evaluation: data.evaluation,
          submittedPrompt: text,
        },
      };

      setResults(nextResults);
      maybeNotifyPass(nextResults, mcqSubmitted, selected);
    } catch (err) {
      setTaskErrors((prev) => ({
        ...prev,
        [task.id]:
          err.message ||
          "Could not connect to the backend evaluator. Please try again.",
      }));
    } finally {
      setGrading((prev) => ({ ...prev, [task.id]: false }));
    }
  };

  const handleTaskKeyDown = (e, task) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !grading[task.id]) {
      e.preventDefault();
      evaluateTask(task);
    }
  };

  const handleSelectMcq = (qIndex, optIndex) => {
    if (mcqSubmitted) return;
    setSelected((prev) => ({
      ...prev,
      [qIndex]: optIndex,
    }));
  };

  const handleSubmitMcqs = () => {
    if (!allMcqAnswered) return;
    setMcqSubmitted(true);
    maybeNotifyPass(results, true, selected);
  };

  const handleRetryMcqs = () => {
    setSelected({});
    setMcqSubmitted(false);
  };

  const handleResetAll = () => {
    setPrompts({});
    setGrading({});
    setResults({});
    setTaskErrors({});
    setSelected({});
    setMcqSubmitted(false);
    setHasPassed(false);
  };

  return (
    <div className="ca-wrapper">
      {/* SCOREBOARD */}
      <div className="ca-scoreboard">
        <div className="ca-score-head">
          <div>
            <span className="ca-badge">
              {assessmentComplete
                ? passed
                  ? "ASSESSMENT PASSED"
                  : "KEEP IMPROVING"
                : "PRACTICAL + CONCEPT ASSESSMENT"}
            </span>
            <h3>Chapter {chapterId} Assessment</h3>
            <p>
              <strong>{practicalMaxTotal} marks</strong> for live AI-graded
              prompting tasks and <strong>{mcqMaxTotal} marks</strong> for quick
              concept MCQs. Score <strong>{PASS_PERCENT}%</strong> or higher to
              pass.
              {savedProgress?.assessmentScore > 0 && (
                <>
                  {" "}
                  Saved best: <strong>{savedProgress.assessmentScore}/100</strong>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            className="ca-reset-all-btn"
            onClick={handleResetAll}
          >
            ↻ Reset All
          </button>
        </div>

        <div className="ca-score-grid">
          <div className="ca-stat-card primary">
            <span>TOTAL SCORE</span>
            <strong>
              {totalScore} <small>/ {totalMax}</small>
            </strong>
            <div className="ca-stat-sub">
              {totalPercent}% • {assessmentComplete ? (passed ? "Passed" : "Below 70%") : "In progress"}
            </div>
          </div>

          <div className="ca-stat-card">
            <span>PRACTICAL PROMPTS (70%)</span>
            <strong>
              {practicalScoreTotal} <small>/ {practicalMaxTotal}</small>
            </strong>
            <div className="ca-stat-sub">
              {practicalGradedCount} / {practical.length} tasks graded
            </div>
          </div>

          <div className="ca-stat-card">
            <span>CONCEPT MCQS (30%)</span>
            <strong>
              {mcqScoreTotal} <small>/ {mcqMaxTotal}</small>
            </strong>
            <div className="ca-stat-sub">
              {mcqSubmitted
                ? `${mcqCorrectCount} / ${mcqs.length} correct`
                : `${Object.keys(selected).length} / ${mcqs.length} answered`}
            </div>
          </div>
        </div>

        <div className="ca-progress-track" aria-hidden="true">
          <div
            className={`ca-progress-fill ${
              assessmentComplete ? (passed ? "passed" : "review") : ""
            }`}
            style={{ width: `${Math.min(100, totalPercent)}%` }}
          />
        </div>
      </div>

      {/* FINAL RESULT BANNER */}
      {assessmentComplete && (
        <div className={`ca-final-banner ${passed ? "passed" : "review"}`}>
          <div className="ca-score-ring">{totalPercent}%</div>
          <div className="ca-result-copy">
            <strong>
              {passed
                ? `Excellent! You passed with ${totalScore}/${totalMax} marks.`
                : `You scored ${totalScore}/${totalMax} marks.`}
            </strong>
            <p>
              {passed
                ? "Your chapter has been marked complete. You can still refine any practical prompt below to raise your score."
                : "Review the AI grading feedback and MCQ explanations below, then revise your prompts or retake the MCQs to reach 70%."}
            </p>
          </div>
        </div>
      )}

      {/* PART 1: PRACTICAL PROMPTING TASKS */}
      <div className="ca-part-section">
        <div className="ca-part-header">
          <div>
            <span className="ca-part-tag">PART 1 • {practicalMaxTotal} MARKS</span>
            <h4>Practical Prompting Challenges</h4>
            <p>
              Write your own prompt for each scenario. Gemini runs your prompt,
              then grades both your <strong>prompt quality</strong> and the{" "}
              <strong>AI response received</strong>.
            </p>
          </div>
          <span className="ca-part-pill">
            {practicalGradedCount} / {practical.length} graded
          </span>
        </div>

        <div className="ca-tasks">
          {practical.map((task, idx) => {
            const pMax = task.promptMax || 20;
            const rMax = task.responseMax || 15;
            const taskMax = pMax + rMax;
            const currentPrompt = prompts[task.id] || "";
            const isGrading = Boolean(grading[task.id]);
            const taskError = taskErrors[task.id] || "";
            const taskResult = results[task.id];
            const ev = taskResult?.evaluation;
            const verdictClass = ev
              ? getVerdictClass(ev.totalScore, ev.maxScore)
              : "";

            return (
              <div key={task.id} className="ca-task-card">
                <div className="ca-task-top">
                  <div className="ca-task-title-wrap">
                    <span className="ca-task-num">
                      P{idx + 1}
                    </span>
                    <div>
                      <h5>{task.title}</h5>
                      <span className="ca-task-marks-meta">
                        {taskMax} marks total • Prompt: {pMax} • AI Response: {rMax}
                      </span>
                    </div>
                  </div>

                  {ev && (
                    <div className={`ca-task-score-pill ${verdictClass}`}>
                      <strong>
                        {ev.totalScore}/{ev.maxScore}
                      </strong>
                      <span>{ev.verdict}</span>
                    </div>
                  )}
                </div>

                <p className="ca-task-scenario">{task.scenario}</p>

                <div className="ca-rubric-box">
                  <span className="ca-rubric-label">GRADING RUBRIC</span>
                  <ul>
                    {task.rubric.map((item) => (
                      <li key={item}>
                        <span>•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ca-editor-wrap">
                  <div className="ca-editor-top">
                    <label htmlFor={`prompt-${task.id}`}>Your Prompt</label>
                    <span>{currentPrompt.length} chars</span>
                  </div>

                  <textarea
                    id={`prompt-${task.id}`}
                    className="ca-textarea"
                    value={currentPrompt}
                    onChange={(e) => {
                      setPrompts((prev) => ({
                        ...prev,
                        [task.id]: e.target.value,
                      }));
                      if (taskError) {
                        setTaskErrors((prev) => ({ ...prev, [task.id]: "" }));
                      }
                    }}
                    onKeyDown={(e) => handleTaskKeyDown(e, task)}
                    placeholder={task.placeholder}
                    rows={5}
                  />

                  <div className="ca-editor-actions">
                    <div className="ca-editor-left">
                      <span className="ca-shortcut-hint">
                        Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run & grade
                      </span>
                      {typeof onOpenPlayground === "function" && (
                        <button
                          type="button"
                          className="ca-draft-btn"
                          onClick={() =>
                            onOpenPlayground(currentPrompt || task.scenario)
                          }
                        >
                          Test in Playground Sidebar ↗
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      className="ca-grade-btn"
                      onClick={() => evaluateTask(task)}
                      disabled={isGrading || !currentPrompt.trim()}
                    >
                      {isGrading ? (
                        "Running & Grading..."
                      ) : ev ? (
                        "↻ Re-run & Re-grade"
                      ) : (
                        <><PromptLabIcon /> Run & Grade Prompt</>
                      )}
                    </button>
                  </div>
                </div>

                {isGrading && (
                  <div className="ca-grading-banner">
                    <div className="ca-loader">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span>
                      Running your prompt with Gemini and evaluating both your
                      prompt and the AI response...
                    </span>
                  </div>
                )}

                {taskError && (
                  <div className="ca-task-error">
                    <strong>Grading error:</strong> {taskError}
                  </div>
                )}

                {/* AI EVALUATION RESULT */}
                {ev && !isGrading && (
                  <div className="ca-eval-panel">
                    <div className="ca-eval-header">
                      <div>
                        <span className="ca-eval-label">AI GRADING REPORT</span>
                        <p className="ca-eval-summary">{ev.summary}</p>
                      </div>
                      <div className={`ca-eval-total ${verdictClass}`}>
                        {ev.totalScore}
                        <small>/{ev.maxScore}</small>
                      </div>
                    </div>

                    {/* SPLIT SCORE BARS */}
                    <div className="ca-split-bars">
                      <div className="ca-split-bar">
                        <div className="ca-split-top">
                          <span>Prompt Quality</span>
                          <strong>
                            {ev.promptScore} / {ev.promptMax}
                          </strong>
                        </div>
                        <div className="ca-mini-track">
                          <div
                            className="ca-mini-fill prompt"
                            style={{
                              width: `${Math.round(
                                (ev.promptScore / ev.promptMax) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div className="ca-split-bar">
                        <div className="ca-split-top">
                          <span>AI Response Quality</span>
                          <strong>
                            {ev.responseScore} / {ev.responseMax}
                          </strong>
                        </div>
                        <div className="ca-mini-track">
                          <div
                            className="ca-mini-fill response"
                            style={{
                              width: `${Math.round(
                                (ev.responseScore / ev.responseMax) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* CRITERIA BREAKDOWN */}
                    {ev.criteria?.length > 0 && (
                      <div className="ca-criteria-grid">
                        {ev.criteria.map((c) => (
                          <div key={c.name} className="ca-criterion-item">
                            <div className="ca-criterion-top">
                              <strong>{c.name}</strong>
                              <span>
                                {c.score}/{c.maxScore}
                              </span>
                            </div>
                            {c.comment && <p>{c.comment}</p>}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* STRENGTHS & IMPROVEMENTS */}
                    {(ev.strengths?.length > 0 || ev.improvements?.length > 0) && (
                      <div className="ca-feedback-cols">
                        {ev.strengths?.length > 0 && (
                          <div className="ca-fb-box good">
                            <span>STRENGTHS</span>
                            <ul>
                              {ev.strengths.map((s) => (
                                <li key={s}>✓ {s}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {ev.improvements?.length > 0 && (
                          <div className="ca-fb-box improve">
                            <span>HOW TO IMPROVE</span>
                            <ul>
                              {ev.improvements.map((imp) => (
                                <li key={imp}>→ {imp}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ACTUAL AI RESPONSE RECEIVED */}
                    <details className="ca-response-details" open>
                      <summary>AI Response Received (graded basis)</summary>
                      <pre className="ca-response-pre">
                        {taskResult.aiResponse}
                      </pre>
                    </details>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART 2: QUICK CONCEPT MCQS */}
      <div className="ca-part-section ca-mcq-section">
        <div className="ca-part-header">
          <div>
            <span className="ca-part-tag">PART 2 • {mcqMaxTotal} MARKS</span>
            <h4>Quick Concept Check (MCQs)</h4>
            <p>
              {mcqs.length} multiple-choice questions ({MCQ_POINTS} marks each)
              to confirm the core concepts from this chapter.
            </p>
          </div>
          <span className="ca-part-pill">
            {mcqSubmitted
              ? `${mcqScoreTotal} / ${mcqMaxTotal} marks`
              : `${Object.keys(selected).length} / ${mcqs.length} answered`}
          </span>
        </div>

        <div className="ca-questions">
          {mcqs.map((item, qIndex) => {
            const userChoice = selected[qIndex];
            const isCorrect = mcqSubmitted && userChoice === item.correctIndex;

            return (
              <fieldset
                key={item.question}
                className={`ca-question ${
                  mcqSubmitted ? (isCorrect ? "correct" : "wrong") : ""
                }`}
              >
                <legend className="ca-question-title">
                  <span className="ca-q-number">
                    {String(qIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="ca-q-text">{item.question}</span>
                  <span className="ca-q-marks">
                    {mcqSubmitted
                      ? isCorrect
                        ? `+${MCQ_POINTS}/${MCQ_POINTS}`
                        : `0/${MCQ_POINTS}`
                      : `${MCQ_POINTS} pts`}
                  </span>
                </legend>

                <div className="ca-options">
                  {item.options.map((option, optIndex) => {
                    const isPicked = userChoice === optIndex;
                    const isRightOption = optIndex === item.correctIndex;

                    let optionClass = "ca-option";
                    if (!mcqSubmitted && isPicked) {
                      optionClass += " selected";
                    } else if (mcqSubmitted) {
                      if (isRightOption) optionClass += " right";
                      else if (isPicked && !isRightOption) {
                        optionClass += " incorrect";
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        className={optionClass}
                        onClick={() => handleSelectMcq(qIndex, optIndex)}
                        disabled={mcqSubmitted}
                        aria-pressed={isPicked}
                      >
                        <span className="ca-option-letter">
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span className="ca-option-text">{option}</span>
                        {mcqSubmitted && isRightOption && (
                          <span className="ca-option-mark">✓</span>
                        )}
                        {mcqSubmitted && isPicked && !isRightOption && (
                          <span className="ca-option-mark">✕</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {mcqSubmitted && (
                  <p className="ca-explanation">
                    <strong>Explanation:</strong> {item.explanation}
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="ca-footer">
          {!mcqSubmitted ? (
            <>
              <span className="ca-footer-note">
                {allMcqAnswered
                  ? "Ready to check your MCQ answers."
                  : `Select an answer for the ${
                      mcqs.length - Object.keys(selected).length
                    } remaining question${
                      mcqs.length - Object.keys(selected).length === 1 ? "" : "s"
                    }.`}
              </span>
              <button
                type="button"
                className="ca-submit-btn"
                onClick={handleSubmitMcqs}
                disabled={!allMcqAnswered}
              >
                Check MCQs →
              </button>
            </>
          ) : (
            <>
              <span className="ca-footer-note">
                You scored {mcqScoreTotal} / {mcqMaxTotal} on the concept check.
              </span>
              <button
                type="button"
                className="ca-retry-btn"
                onClick={handleRetryMcqs}
              >
                ↻ Retake MCQs
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
