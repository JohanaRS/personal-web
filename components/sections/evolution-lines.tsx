const curves = [0, 1, 2, 3, 4, 5, 6]

export function EvolutionLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 800"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {curves.map((i) => (
        <path
          key={i}
          d={`M ${40 + i * 34} 820 C ${120 + i * 30} ${560 - i * 18}, ${420 - i * 12} ${520 - i * 26}, ${330 + i * 22} ${260 - i * 14} S ${520 + i * 10} ${40 + i * 8}, ${640} ${-20 + i * 30}`}
          stroke="currentColor"
          strokeWidth={i === 3 ? 1.5 : 1}
          strokeLinecap="round"
        />
      ))}
      <circle cx="330" cy="260" r="4" fill="currentColor" />
      <circle cx="418" cy="218" r="3" fill="currentColor" />
      <circle cx="462" cy="176" r="2.5" fill="currentColor" />
    </svg>
  )
}
