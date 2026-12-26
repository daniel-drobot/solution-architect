const corners = [
  'right-full bottom-full origin-bottom-right',
  'bottom-full left-full origin-bottom-left',
  'top-full left-full origin-top-left',
  'top-full right-full origin-top-right',
]

export function CropMarks() {
  return corners.map((corner, index) => (
    <span
      key={corner}
      aria-hidden
      className={`pointer-events-none absolute scale-(--studio-label-scale,1) ${corner}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className="block stroke-studio-mark"
        style={{ rotate: `${index * 90}deg` }}
      >
        <path d="M1 17.25H11M17.25 1V11" strokeWidth="1.5" />
      </svg>
    </span>
  ))
}
