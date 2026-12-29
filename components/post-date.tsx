export function PostDate({ date }: { date: string }) {
  // Contentlayer emits UTC ISO dates. Keep the calendar day independent of the build host.
  const day = date.slice(0, 10)
  return (
    <time dateTime={day} className="shrink-0 text-[13px] tabular-nums text-muted">
      {day}
    </time>
  )
}
