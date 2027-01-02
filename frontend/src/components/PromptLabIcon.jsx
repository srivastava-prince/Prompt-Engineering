export default function PromptLabIcon({
  size = "1em",
  className = "",
  strokeWidth = 2,
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{
        display: "inline-block",
        verticalAlign: "-0.125em",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      {/* Erlenmeyer lab flask */}
      <path d="M9 3h6" />
      <path d="M10 3v5.1L4.6 17.6A2.5 2.5 0 0 0 6.8 21h10.4a2.5 2.5 0 0 0 2.2-3.4L14 8.1V3" />
      {/* Prompt caret inside flask */}
      <path d="M9.6 14.3l2 1.9-2 1.9" />
      <path d="M13 18.1h2" />
      {/* Lab spark/bubble */}
      <circle cx="12" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
