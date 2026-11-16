export type ArrowDirection = 'right' | 'left' | 'diagonal'

export function Arrow({ direction = 'right' }: { direction?: ArrowDirection }) {
  const path = direction === 'diagonal'
    ? 'M5 19 19 5M9 5h10v10'
    : direction === 'left'
      ? 'M21 12H4m6-6-6 6 6 6'
      : 'M3 12h17m-6-6 6 6-6 6'

  return <svg className={`arrow ${direction}`} viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
}
