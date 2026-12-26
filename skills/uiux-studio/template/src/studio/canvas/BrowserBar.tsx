export function BrowserBar({ title }: { title: string }) {
  return (
    <div
      aria-hidden
      className="grid h-10 grid-cols-[1fr_auto_1fr] items-center border-b border-studio-line bg-studio-chrome px-4"
    >
      <span className="flex gap-2">
        {['close', 'minimize', 'zoom'].map((control) => (
          <span key={control} className="size-2.5 rounded-full bg-studio-line-strong/60" />
        ))}
      </span>
      <span className="rounded-md bg-studio-hover px-10 py-1 text-xs text-studio-muted">
        {title}
      </span>
    </div>
  )
}
