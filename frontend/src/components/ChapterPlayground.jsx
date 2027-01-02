"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import PromptLabIcon from "@/components/PromptLabIcon";
import "./ChapterPlayground.css";

const MIN_WIDTH = 340;
const DEFAULT_WIDTH = 460;

function getMaxWidth() {
  if (typeof window === "undefined") return 960;
  return Math.max(MIN_WIDTH + 40, Math.min(960, window.innerWidth - 320));
}

function clampWidth(value) {
  return Math.min(getMaxWidth(), Math.max(MIN_WIDTH, value));
}

function getTemperatureLabel(value) {
  if (value <= 0.3) return "Focused";
  if (value <= 0.7) return "Balanced";
  return "Creative";
}

export default function ChapterPlayground({
  isOpen,
  onClose,
  width,
  onWidthChange,
  isResizing,
  onResizingChange,
  chapterId,
  chapterTitle,
  starters = [],
  prompt,
  setPrompt,
  textareaRef,
}) {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [temperature, setTemperature] = useState(0.7);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const abortRef = useRef(null);
  const copyTimerRef = useRef(null);
  const dragStartRef = useRef({ x: 0, width: DEFAULT_WIDTH });

  useEffect(() => {
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Close drawer with Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Clamp drawer width when window shrinks
  useEffect(() => {
    const handleWindowResize = () => {
      onWidthChange((prev) => clampWidth(prev));
    };

    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, [onWidthChange]);

  // Manage pointer dragging smoothly across the whole viewport
  const stopResizing = useCallback(() => {
    onResizingChange(false);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
  }, [onResizingChange]);

  useEffect(() => {
    if (!isResizing) return;

    const handlePointerMove = (e) => {
      const deltaX = dragStartRef.current.x - e.clientX;
      onWidthChange(clampWidth(dragStartRef.current.width + deltaX));
    };

    const handlePointerUp = () => {
      stopResizing();
    };

    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [isResizing, onWidthChange, stopResizing]);

  const startResizing = (e) => {
    e.preventDefault();
    dragStartRef.current = { x: e.clientX, width };
    onResizingChange(true);
  };

  const handleResizeKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onWidthChange((prev) => clampWidth(prev + 24));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onWidthChange((prev) => clampWidth(prev - 24));
    } else if (e.key === "Home") {
      e.preventDefault();
      onWidthChange(MIN_WIDTH);
    } else if (e.key === "End") {
      e.preventDefault();
      onWidthChange(getMaxWidth());
    }
  };

  const runPrompt = async () => {
    if (!prompt.trim()) {
      setError("Please write a prompt first.");
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 90000);

    try {
      setLoading(true);
      setError("");
      setResponse("");
      setCopied(false);

      const res = await fetch("http://localhost:5000/gemini/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          temperature,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const contentType = res.headers.get("content-type") || "";
        let message = "Request failed.";

        if (contentType.includes("application/json")) {
          const data = await res.json();
          message = data.error?.message || data.error || message;
        } else {
          message = await res.text();
        }

        throw new Error(
          typeof message === "string" ? message : JSON.stringify(message)
        );
      }

      if (!res.body) {
        throw new Error("Streaming is not supported by this response.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        fullText += decoder.decode(value, { stream: true });
        setResponse(fullText);
      }

      fullText += decoder.decode();
      setResponse(fullText);

      if (!fullText.trim()) {
        throw new Error("Gemini returned an empty response.");
      }
    } catch (err) {
      if (err.name === "AbortError") {
        if (abortRef.current === controller) {
          setError("Request timed out. Please try again.");
        }
      } else {
        setError(
          err.message || "Could not connect to Gemini. Check your backend."
        );
      }
    } finally {
      clearTimeout(timeoutId);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  };

  const resetPlayground = () => {
    if (abortRef.current) {
      const activeController = abortRef.current;
      abortRef.current = null;
      activeController.abort();
    }
    setPrompt("");
    setResponse("");
    setError("");
    setCopied(false);
    setLoading(false);
  };

  const copyResponse = async () => {
    if (!response) return;

    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setError("");
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Could not copy. Please select and copy the response manually.");
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !loading) {
      e.preventDefault();
      runPrompt();
    }
  };

  return (
    <>
      {/* Backdrop shown on smaller screens when sidebar overlays content */}
      <div
        className={`cp-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`cp-drawer ${isOpen ? "open" : ""} ${
          isResizing ? "resizing" : ""
        }`}
        style={{ "--cp-drawer-width": `${width}px` }}
        aria-label={`Prompt playground sidebar for Chapter ${chapterId}`}
        aria-hidden={!isOpen}
      >
        {/* DRAG HANDLE */}
        <div
          className={`cp-resize-handle ${isResizing ? "active" : ""}`}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize playground sidebar"
          aria-valuemin={MIN_WIDTH}
          aria-valuemax={getMaxWidth()}
          aria-valuenow={Math.round(width)}
          tabIndex={isOpen ? 0 : -1}
          title="Drag to resize (double-click to reset width)"
          onPointerDown={startResizing}
          onKeyDown={handleResizeKeyDown}
          onDoubleClick={() => onWidthChange(clampWidth(DEFAULT_WIDTH))}
        >
          <span className="cp-resize-grip" />
        </div>

        {/* STICKY HEADER */}
        <div className="cp-drawer-header">
          <div className="cp-header-info">
            <div className="cp-badge">
              <span className="cp-live-dot" />
              LIVE PLAYGROUND
            </div>
            <p className="cp-subtitle">
              Chapter {chapterId}: <strong>{chapterTitle}</strong>
            </p>
          </div>

          <div className="cp-header-actions">
            <button
              type="button"
              className="cp-reset-btn"
              onClick={resetPlayground}
              title="Clear prompt and response"
            >
              ↻ Reset
            </button>
            <button
              type="button"
              className="cp-close-btn"
              onClick={onClose}
              aria-label="Close playground sidebar"
              title="Close (Esc)"
            >
              ×
            </button>
          </div>
        </div>

        {/* SCROLLABLE BODY */}
        <div className="cp-drawer-body">
          {/* STARTER CHIPS */}
          {starters.length > 0 && (
            <div className="cp-starters">
              <span className="cp-starters-label">QUICK STARTERS</span>
              <div className="cp-starters-grid">
                {starters.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={
                      prompt.trim() === item.prompt.trim()
                        ? "cp-starter-chip active"
                        : "cp-starter-chip"
                    }
                    onClick={() => {
                      setPrompt(item.prompt);
                      setError("");
                      textareaRef?.current?.focus();
                    }}
                  >
                    <span className="cp-chip-tag">{item.badge}</span>
                    <strong>{item.label}</strong>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* WORKSPACE (stacked when narrow, side-by-side when dragged wide) */}
          <div className="cp-workspace">
            {/* INPUT PANEL */}
            <div className="cp-panel cp-input-panel">
              <div className="cp-panel-top">
                <div className="cp-panel-title">
                  <span className="cp-step">01</span>
                  <span>Your Prompt</span>
                </div>
                <span className="cp-panel-meta">{prompt.length} chars</span>
              </div>

              <textarea
                ref={textareaRef}
                className="cp-textarea"
                value={prompt}
                onChange={(e) => {
                  setPrompt(e.target.value);
                  setError("");
                }}
                onKeyDown={handleKeyDown}
                placeholder="Write your prompt here or pick a quick starter above..."
                aria-label={`Prompt editor for Chapter ${chapterId}`}
              />

              <div className="cp-controls">
                <label className="cp-temp-control">
                  <div className="cp-temp-top">
                    <span>Creativity (Temperature)</span>
                    <strong>
                      {temperature.toFixed(1)} ·{" "}
                      {getTemperatureLabel(temperature)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  />
                </label>

                <button
                  type="button"
                  className="cp-run-btn"
                  onClick={runPrompt}
                  disabled={loading || !prompt.trim()}
                >
                  {loading ? "Generating..." : "Run Prompt ↗"}
                </button>
              </div>

              <div className="cp-hint">
                Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run · Drag left edge
                to resize.
              </div>
            </div>

            {/* OUTPUT PANEL */}
            <div className="cp-panel cp-output-panel">
              <div className="cp-panel-top">
                <div className="cp-panel-title">
                  <span className="cp-step cp-step-output">02</span>
                  <span>AI Response</span>
                </div>

                <button
                  type="button"
                  className="cp-copy-btn"
                  onClick={copyResponse}
                  disabled={!response || loading}
                >
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>

              <div className="cp-output-body">
                {loading && !response ? (
                  <div className="cp-state">
                    <div className="cp-loader">
                      <span />
                      <span />
                      <span />
                    </div>
                    <strong>Generating response...</strong>
                    <p>Sending your prompt to Gemini.</p>
                  </div>
                ) : error ? (
                  <div className="cp-state cp-error-state">
                    <span className="cp-error-icon">!</span>
                    <strong>Something went wrong</strong>
                    <p>{error}</p>
                    <button
                      type="button"
                      className="cp-retry-btn"
                      onClick={runPrompt}
                      disabled={!prompt.trim() || loading}
                    >
                      Try again ↗
                    </button>
                  </div>
                ) : response ? (
                  <div className="cp-response-wrap">
                    <div className="cp-response-status">
                      <span className="cp-live-dot" />
                      {loading ? "STREAMING RESPONSE..." : "GENERATED RESPONSE"}
                    </div>
                    <pre className="cp-response-text">{response}</pre>
                  </div>
                ) : (
                  <div className="cp-state cp-empty-state">
                    <span className="cp-empty-icon"><PromptLabIcon /></span>
                    <strong>Ready to test your prompt</strong>
                    <p>
                      Run the selected prompt to compare results live alongside
                      this chapter.
                    </p>
                  </div>
                )}
              </div>

              <div className="cp-output-footer">
                <span>
                  <i /> Gemini API
                </span>
                <span>
                  {response ? `${response.length} chars` : "Waiting for output"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
