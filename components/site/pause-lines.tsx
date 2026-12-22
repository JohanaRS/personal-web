import { cn } from "@/lib/utils"

/**
 * Recurso gráfico de la marca: líneas que llegan enredadas, hacen una pausa
 * (el espacio vacío) y siguen ordenadas.
 */
const W = 1440
const H = 150
const LINES = 15
const PAUSE_START = 0.5
const PAUSE_END = 0.565
const STEPS = 72

/** Generador con semilla fija: el servidor y el navegador dibujan lo mismo. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const random = seeded(2027)
const between = (min: number, max: number) => min + random() * (max - min)

const curves = Array.from({ length: LINES }, (_, i) => {
  const [ampA, phaseA, freq, ampB, phaseB] = [
    between(-1, 1),
    between(0, 2 * Math.PI),
    between(1.2, 3.4),
    between(-1, 1),
    between(0, 2 * Math.PI),
  ]
  const base = H / 2 + (i - (LINES - 1) / 2) * ((H * 0.62) / (LINES - 1))
  const tangled = Array.from({ length: STEPS + 1 }, (_, k) => {
    const t = (k / STEPS) * PAUSE_START
    const e = (1 - t / PAUSE_START) ** 1.5
    const chaos = e * (3 - 2 * e)
    const wave =
      ampA * Math.sin(freq * 2 * Math.PI * t + phaseA) + ampB * 0.6 * Math.sin(freq * 11 * t + phaseB)
    const y = base * (1 - chaos) + (H / 2 + (base - H / 2) * 0.5) * chaos + chaos * H * 0.27 * wave
    return `${Math.round(t * W)},${y.toFixed(1)}`
  }).join(" ")
  return { tangled, base: base.toFixed(1) }
})

export function PauseLines({ className, animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      aria-hidden="true"
      focusable="false"
      className={cn("block h-24 w-full lg:h-[150px]", animate && "pause-lines-animated", className)}
    >
      <g>
        {curves.map((c) => (
          <polyline key={c.base} points={c.tangled} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g>
        {curves.map((c) => (
          <line key={c.base} x1={PAUSE_END * W} x2={W} y1={c.base} y2={c.base} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}
