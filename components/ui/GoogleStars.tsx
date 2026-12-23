/** Five filled stars, for a review that gave all five */
export default function GoogleStars({ label }: { label: string }) {
  return (
    <span role="img" aria-label={label} className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 20 20" className="h-6 w-6 fill-current md:h-7 md:w-7"><path d="m10 1.2 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L10 15l-5.4 3 1.1-6.1L1.2 7.6l6.1-.8z" /></svg>
      ))}
    </span>
  )
}
