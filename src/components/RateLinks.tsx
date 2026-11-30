import Link from "next/link";
import { ratePath } from "@/lib/rates";

/**
 * Featured /percent-of/{rate} pages linked from the homepage and calculator
 * pages. 20, 25 and 30 come first — they lead the Search Console queries —
 * then the other common rates that have a table page.
 */
export const COMMON_RATE_LINKS = [
  "20",
  "25",
  "30",
  "5",
  "10",
  "15",
  "40",
  "50",
  "75",
  "80",
] as const;

/** Static, server-rendered links to the /percent-of/{rate} tables. */
export function RateLinks({
  heading = "Common percentages",
  className = "",
  compact = false,
  showIndexLink = true,
}: {
  heading?: string;
  className?: string;
  compact?: boolean;
  showIndexLink?: boolean;
}) {
  return (
    <nav
      aria-label={heading}
      className={`rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      <h2
        className={
          compact
            ? "text-sm font-bold text-slate-900 dark:text-white"
            : "text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        }
      >
        {heading}
      </h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Tables for n% of, n% off and plus n% on common numbers and prices
      </p>
      <ul
        className={
          compact
            ? "mt-3 space-y-2 text-sm"
            : "mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2"
        }
      >
        {COMMON_RATE_LINKS.map((r) => (
          <li key={r}>
            <Link
              href={ratePath(r)}
              className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
            >
              What is {r}% of a number
            </Link>
          </li>
        ))}
      </ul>
      {showIndexLink && (
        <p className="mt-3 text-sm">
          <Link
            href="/percent-of"
            className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
          >
            All percent-of tables
          </Link>
        </p>
      )}
    </nav>
  );
}
