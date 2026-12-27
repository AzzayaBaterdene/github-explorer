import { toSegments, type LanguageShares } from "../lib/format";

export const COLOURS = [
  "#5b8def",
  "#8fbf7f",
  "#e3a857",
  "#c78fd6",
  "#6cc3c3",
  "#e88b8b",
]; 

export function LanguageBar({ shares }: { shares: LanguageShares[] }) {
  return (
    <svg
      viewBox="0 0 100 8" // the drawing is 100 units wide, so percent = width
      preserveAspectRatio="none" // stretch it to the full width of the box
      className="h-3 w-full rounded"
      aria-hidden="true" // the legend (Step 5) is the readable version
    >
      {toSegments(shares).map((s, i) => (
        <rect
          key={s.language}
          x={s.x}
          y={0}
          width={s.percent}
          height={8}
          fill={COLOURS[i % COLOURS.length]} // wraps around if there are more than 6 languages
        />
      ))}
    </svg>
  );
}
