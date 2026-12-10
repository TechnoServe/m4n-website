import type { ChartMode } from "@/lib/impact";
import { foodColors, results, type Food } from "@/lib/results";

const FOODS: Food[] = ["flour", "oil", "rice", "sugar"];

// Layout of the SVG (viewBox units; it scales to its container).
// Narrower columns get a narrower viewBox so labels stay readable instead of shrinking with the chart:
// phones (single column) and tablets (chart beside the story, 768–1023px).
const WIDE = 560;
const MID = 420;
const NARROW = 320;
const ROW_H = 34;
const PAD_L = 96;
const PAD_R = 56;

type Row = { name: string; parts: { key: string; value: number; color: string }[]; total: number };

function foodOf(label: string): Food {
  if (/flour/i.test(label)) return "flour";
  if (/oil/i.test(label)) return "oil";
  if (/sugar/i.test(label)) return "sugar";
  return "rice";
}

function buildRows(mode: ChartMode, food: Food | "all"): Row[] {
  let rows: Omit<Row, "total">[];

  if (mode === "mills") {
    rows = Object.entries(results.mills).map(([name, n]) => ({
      name,
      parts: [{ key: "mills", value: n, color: foodColors.all }],
    }));
  } else if (mode === "quality") {
    // Average of the latest test results per country (markets without data skipped)
    const byCountry: Record<string, number[]> = {};
    for (const [country, label, , quality] of results.matrix) {
      if (quality == null) continue;
      if (food !== "all" && foodOf(label) !== food) continue;
      (byCountry[country] ??= []).push(quality);
    }
    rows = Object.entries(byCountry).map(([name, list]) => ({
      name,
      parts: [
        {
          key: "quality",
          value: Math.round(list.reduce((a, b) => a + b, 0) / list.length),
          color: foodColors.all,
        },
      ],
    }));
  } else {
    // People reached, stacked by food
    rows = Object.entries(results.reach).map(([name, r]) => ({
      name,
      parts: (food === "all" ? FOODS : [food]).map((f) => ({
        key: f,
        value: r[f] ?? 0,
        color: foodColors[f],
      })),
    }));
  }

  return rows
    .map((r) => ({ ...r, total: r.parts.reduce((n, p) => n + p.value, 0) }))
    .filter((r) => r.total > 0)
    .sort((a, b) => b.total - a.total);
}

function formatValue(mode: ChartMode, total: number) {
  if (mode === "quality") return `${total}%`;
  if (mode === "mills") return String(total);
  return `${total}M`;
}

type Props = { mode: ChartMode; food: Food | "all"; title: string };

// Horizontal bar chart for the Impact story.
export function ImpactChart({ mode, food, title }: Props) {
  const rows = buildRows(mode, food);
  return (
    <>
      <Bars rows={rows} mode={mode} title={title} W={WIDE} className="max-sm:hidden md:max-lg:hidden" />
      <Bars rows={rows} mode={mode} title={title} W={MID} className="max-md:hidden lg:hidden" />
      <Bars rows={rows} mode={mode} title={title} W={NARROW} className="sm:hidden" />
    </>
  );
}

type BarsProps = { rows: Row[]; mode: ChartMode; title: string; W: number; className: string };

function Bars({ rows, mode, title, W, className }: BarsProps) {
  const INNER = W - PAD_L - PAD_R;
  const max = mode === "quality" ? 100 : (rows[0]?.total ?? 1);
  const H = rows.length * ROW_H + 8;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      className={`block h-auto w-full ${className}`}
    >
      {rows.map((r, i) => {
        const y = i * ROW_H + 4;
        let x = PAD_L;
        return (
          <g key={r.name}>
            <text x={PAD_L - 10} y={y + 20} textAnchor="end" className="fill-brown text-[13px] font-semibold">
              {r.name.length > 12 ? `${r.name.slice(0, 11)}…` : r.name}
            </text>
            <rect x={PAD_L} y={y + 4} width={INNER} height={20} className="fill-sand" />
            {r.parts.map((p) => {
              const w = Math.max(0, (p.value / max) * INNER);
              const rect = (
                <rect
                  key={p.key}
                  x={x}
                  y={y + 4}
                  width={w}
                  height={20}
                  fill={p.color}
                  className="transition-all duration-400"
                />
              );
              x += w;
              return rect;
            })}
            <text x={W - PAD_R + 10} y={y + 20} className="fill-brown text-[13px] font-semibold">
              {formatValue(mode, r.total)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
