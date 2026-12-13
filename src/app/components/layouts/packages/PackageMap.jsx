"use client";

// Land mask on a 2° grid, so the map is a dot-matrix.
// key = latitude of the row, value = [fromCol, toCol] ranges. Col 0 = 60°E, each col = 2°.
const LAND = {
  36: [[0, 30], [33, 34]],
  34: [[0, 30], [33, 33]],
  32: [[0, 30]],
  30: [[0, 30]],
  28: [[0, 30]],
  26: [[0, 30]],
  24: [[4, 30]],
  22: [[4, 29]],
  20: [[7, 13], [17, 23], [25, 25]],
  18: [[7, 11], [17, 23], [30, 31]],
  16: [[7, 10], [19, 24], [30, 31]],
  14: [[7, 10], [19, 24], [30, 31]],
  12: [[7, 10], [19, 20], [22, 24], [31, 32]],
  10: [[8, 10], [19, 20], [22, 23], [31, 32]],
  8: [[9, 10], [19, 20], [31, 33]],
  6: [[10, 10], [18, 18], [20, 21], [28, 28], [31, 32]],
  4: [[6, 7], [18, 19], [21, 22], [27, 29]],
  2: [[19, 22], [25, 29]],
  0: [[20, 22], [25, 28], [30, 30]],
  "-2": [[21, 22], [25, 28], [30, 31]],
  "-4": [[21, 23], [30, 31]],
  "-6": [[22, 24]],
  "-8": [[23, 31]],
  "-10": [[30, 30], [32, 32]],
};

// Map bounds in degrees: lon 59–131, lat 37 to -13
const LON0 = 59, LAT0 = 37, SPAN_LON = 72, SPAN_LAT = 50;
const project = (lat, lon) => ({ x: ((lon - LON0) / SPAN_LON) * 100, y: ((LAT0 - lat) / SPAN_LAT) * 100 });
const fmt = (lat, lon) => `${Math.abs(lat).toFixed(1)}°${lat < 0 ? "S" : "N"}, ${lon.toFixed(1)}°E`;

const DOTS = Object.entries(LAND).flatMap(([lat, ranges]) =>
  ranges.flatMap(([a, b]) =>
    Array.from({ length: b - a + 1 }, (_, k) => ({ col: a + k, row: (36 - Number(lat)) / 2 }))
  )
);

const CSS = `
@keyframes mp-dot { from { opacity:0; transform:scale(0) } to { opacity:1; transform:none } }
@keyframes mp-ping { 0% { transform:scale(.5); opacity:.9 } 100% { transform:scale(3.4); opacity:0 } }
@keyframes mp-blink { 0%,100% { opacity:1 } 50% { opacity:.35 } }
.mp-dot { transform-box:fill-box; transform-origin:center; animation:mp-dot .5s cubic-bezier(.2,.7,.2,1) both }
.mp-ring { animation:mp-ping 1.8s cubic-bezier(.2,.6,.3,1) infinite }
.mp-core { animation:mp-blink 1.1s ease-in-out infinite }
@media (prefers-reduced-motion:reduce) { .mp-dot, .mp-ring, .mp-core { animation:none } }
`;

export default function PackageMap({ packages, visibleIds, selectedId, onSelect }) {
  const sel = packages.find((p) => p.id === selectedId);
  const s = sel ? project(sel.lat, sel.lon) : null;
  const flip = s && s.x > 62;

  return (
    <div className="relative aspect-[72/50] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-mint-tint/70 via-surface to-background">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Dot-matrix land */}
      <svg viewBox="0 0 720 500" className="absolute inset-0 size-full" aria-hidden="true">
        {DOTS.map(({ col, row }) => (
          <circle key={`${col}-${row}`} cx={col * 20 + 10} cy={row * 20 + 10} r="4.2"
            className="mp-dot fill-secondary/30" style={{ animationDelay: `${(col + row) * 14}ms` }} />
        ))}
      </svg>

      {/* Crosshair that glides to the selected place */}
      {s && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-secondary/30 transition-[left] duration-700 ease-out" style={{ left: `${s.x}%` }} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 h-px bg-secondary/30 transition-[top] duration-700 ease-out" style={{ top: `${s.y}%` }} />
        </>
      )}

      {/* Pins */}
      {packages.map((p) => {
        const { x, y } = project(p.lat, p.lon);
        const on = p.id === selectedId;
        const visible = visibleIds.includes(p.id);
        return (
          <button key={p.id} type="button" aria-label={p.name} aria-pressed={on} onClick={() => onSelect(p.id)}
            className="group absolute grid size-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center"
            style={{ left: `${x}%`, top: `${y}%` }}>
            {on && (
              <>
                <span key={`a-${p.id}`} className="mp-ring absolute size-3 rounded-full border border-secondary" />
                <span key={`b-${p.id}`} className="mp-ring absolute size-3 rounded-full border border-secondary [animation-delay:.9s]" />
              </>
            )}
            <span className={`relative rounded-full border-2 border-background transition duration-300 group-hover:scale-125 ${
              on ? "mp-core size-3.5 bg-primary" : visible ? "size-2.5 bg-secondary" : "size-2 bg-secondary/30"
            }`} />
          </button>
        );
      })}

      {/* Label that follows the selection */}
      {sel && s && (
        <div aria-hidden="true"
          className="pointer-events-none absolute w-max max-w-[45%] rounded-xl border border-border bg-background/95 px-3 py-1.5 shadow-lg backdrop-blur transition-[left,top] duration-700 ease-out"
          style={{ left: `${s.x}%`, top: `${s.y}%`, transform: `translate(${flip ? "calc(-100% - 18px)" : "18px"}, -50%)` }}>
          <p className="font-editorial text-base font-semibold leading-tight">{sel.name}</p>
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-foreground/60">{sel.place}</p>
        </div>
      )}

      {/* Corner readouts */}
      <p className="absolute left-3 bottom-2 text-[0.6rem] uppercase tracking-[0.2em] tabular-nums text-foreground/60">
        {sel ? fmt(sel.lat, sel.lon) : "Select a destination"}
      </p>
      <p className="absolute right-3 top-2 text-[0.6rem] uppercase tracking-[0.25em] text-secondary">Destinations</p>
    </div>
  );
}