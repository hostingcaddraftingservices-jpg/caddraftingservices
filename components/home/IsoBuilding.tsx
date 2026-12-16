/** Isometric line drawing of a building, generated from a few numbers and drawn floor by floor on load. */
const U = 46;
const FLOORS = 6;
const BAYS_X = 5;
const BAYS_Y = 4;
const H = 1.12;

const r = (n: number) => Math.round(n * 10) / 10;
const iso = (x: number, y: number, z: number): [number, number] => [r((x - y) * U * 0.866), r((x + y) * U * 0.5 - z * U)];
const line = (...pts: [number, number, number][]) => pts.map((p, i) => `${i ? "L" : "M"}${iso(...p).join(" ")}`).join("");

const floors = Array.from({ length: FLOORS }, (_, f) => {
  const z = f * H;
  const top = z + H;
  let windows = "";
  for (let b = 0; b < BAYS_X; b++) {
    windows += line([b + 0.2, BAYS_Y, z + 0.25], [b + 0.8, BAYS_Y, z + 0.25], [b + 0.8, BAYS_Y, top - 0.2], [b + 0.2, BAYS_Y, top - 0.2]) + "Z";
    windows += line([b + 0.5, BAYS_Y, z + 0.25], [b + 0.5, BAYS_Y, top - 0.2]);
  }
  for (let b = 0; b < BAYS_Y; b++) {
    windows += line([BAYS_X, b + 0.2, z + 0.25], [BAYS_X, b + 0.8, z + 0.25], [BAYS_X, b + 0.8, top - 0.2], [BAYS_X, b + 0.2, top - 0.2]) + "Z";
  }
  const slab = line([0, BAYS_Y, top], [BAYS_X, BAYS_Y, top], [BAYS_X, 0, top]);
  const posts = [[0, BAYS_Y], [BAYS_X, BAYS_Y], [BAYS_X, 0]].map(([x, y]) => line([x, y, z], [x, y, top])).join("");
  return { z, windows, slab: slab + posts };
});

const roofZ = FLOORS * H;
const roof =
  line([0, BAYS_Y, roofZ], [0, 0, roofZ], [BAYS_X, 0, roofZ]) +
  line([1.2, 2.8, roofZ], [3, 2.8, roofZ], [3, 1.2, roofZ]) +
  line([1.2, 2.8, roofZ + 0.8], [3, 2.8, roofZ + 0.8], [3, 1.2, roofZ + 0.8], [1.2, 1.2, roofZ + 0.8]) + "Z" +
  [[1.2, 2.8], [3, 2.8], [3, 1.2]].map(([x, y]) => line([x, y, roofZ], [x, y, roofZ + 0.8])).join("");
const base = line([-0.6, BAYS_Y + 0.6, 0], [BAYS_X + 0.6, BAYS_Y + 0.6, 0], [BAYS_X + 0.6, -0.6, 0]);
const gridLines = [
  ...Array.from({ length: BAYS_X + 1 }, (_, x) => ({ d: line([x, BAYS_Y + 0.6, 0], [x, BAYS_Y + 1.5, 0]), at: iso(x, BAYS_Y + 1.85, 0), label: String(x + 1) })),
  ...Array.from({ length: BAYS_Y + 1 }, (_, y) => ({ d: line([BAYS_X + 0.6, y, 0], [BAYS_X + 1.5, y, 0]), at: iso(BAYS_X + 1.85, y, 0), label: "ABCDE"[BAYS_Y - y] })),
];

export default function IsoBuilding({ className = "" }: { className?: string }) {
  const draw = (delay: number) => ({ pathLength: 1, className: "animate-draw [stroke-dasharray:1]", style: { animationDelay: `${delay}s` } });
  return (
    <svg viewBox="-290 -385 620 725" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" className={className} role="img" aria-label="Line drawing of a six-storey building with grid references and floor levels">
      <path d={base} strokeWidth="1.5" {...draw(0)} />
      {floors.map((f, i) => (
        <g key={f.z}>
          <path d={f.slab} strokeWidth="2.4" {...draw(0.2 + i * 0.22)} />
          <path d={f.windows} strokeWidth="1" opacity=".7" {...draw(0.35 + i * 0.22)} />
        </g>
      ))}
      <path d={roof} strokeWidth="2" {...draw(1.7)} />
      <g className="animate-fade-in" style={{ animationDelay: "2.1s" }} strokeWidth="1">
        {gridLines.map((g) => (
          <g key={g.label}>
            <path d={g.d} opacity=".6" />
            <circle cx={g.at[0]} cy={g.at[1]} r="13" />
            <text x={g.at[0]} y={g.at[1] + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" stroke="none">{g.label}</text>
          </g>
        ))}
        {[...floors.map((f) => f.z), roofZ].map((z, i) => {
          const [x, y] = iso(0, BAYS_Y, z);
          return (
            <g key={z}>
              <path d={`M${x - 8} ${y}H${x - 62}`} opacity=".6" />
              <text x={x - 62} y={y - 5} fontSize="12" fontWeight="600" fill="currentColor" stroke="none">+{(i * 3.2).toFixed(1)}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
