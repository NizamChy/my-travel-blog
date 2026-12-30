import outline from "@/data/outline.json";
import { PLACES } from "@/data/posts";
import { MAP, project, southness, spread } from "@/lib/geo";

const LABEL_X = MAP.width + 34;
const VIEW_WIDTH = 640;
const LABEL_GAP = 38;

const land = outline
  .map((ring) => {
    const points = ring.map(([lon, lat]) => {
      const { x, y } = project(lat!, lon!);
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    return `M${points.join("L")}Z`;
  })
  .join("");

const dots = PLACES.map((place) => project(place.lat, place.lon));
const labelYs = spread(
  dots.map((dot) => dot.y),
  LABEL_GAP,
  24,
  MAP.height - 24,
);

const NORTHMOST = PLACES[0]!.lat;
const SOUTHMOST = PLACES[PLACES.length - 1]!.lat;

export function MapPanel({ current }: { current: string | null }) {
  const place = PLACES.find((p) => p.id === current);
  const sea = place ? Math.round(southness(place.lat, SOUTHMOST, NORTHMOST) * 100) : 0;

  return (
    <nav
      aria-label="Places on the map"
      className="flex items-center justify-center px-2 py-8 text-white transition-colors duration-700 lg:sticky lg:top-0 lg:h-dvh lg:py-6"
      style={{ backgroundColor: `color-mix(in oklab, var(--color-sea) ${sea}%, var(--color-hill))` }}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${MAP.height}`}
        className="h-auto max-h-full w-full max-w-[34rem] lg:h-full"
      >
        <defs>
          <linearGradient id="fade">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset="0.3" stopColor="white" />
          </linearGradient>
          <mask id="map-edge">
            <rect width={MAP.width} height={MAP.height} fill="url(#fade)" />
          </mask>
        </defs>
        <path d={land} mask="url(#map-edge)" fill="white" fillOpacity="0.16" />
        {PLACES.map((p, i) => {
          const dot = dots[i]!;
          const y = labelYs[i]!;
          const on = p.id === current;
          return (
            <a
              key={p.id}
              href={`#${p.id}`}
              aria-current={on ? "location" : undefined}
              className={`group transition-colors duration-300 hover:text-sand ${on ? "text-sand" : "text-white"}`}
            >
              <rect
                x={LABEL_X - 8}
                y={y - LABEL_GAP / 2}
                width={VIEW_WIDTH - LABEL_X + 8}
                height={LABEL_GAP}
                fill="transparent"
              />
              <path
                d={`M${dot.x} ${dot.y}L${LABEL_X - 34} ${y}H${LABEL_X - 10}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={on ? 3 : 1.25}
                className={on ? "" : "opacity-45 group-hover:opacity-100"}
              />
              <circle
                cx={dot.x}
                cy={dot.y}
                r={on ? 11 : 5.5}
                fill="currentColor"
                className="transition-all"
              />
              <text x={LABEL_X} y={y + 8} fontSize="25" fontWeight={on ? 700 : 500} fill="currentColor">
                {p.name}
              </text>
            </a>
          );
        })}
      </svg>
    </nav>
  );
}
