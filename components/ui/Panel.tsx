interface PanelProps {
  title?: string
  className?: string
  children: React.ReactNode
}

export default function Panel({ title, className = '', children }: PanelProps) {
  return (
    <section className={`ui-card p-5 ${className}`}>
      {title && (
        <div className="mb-4 flex items-center gap-2.5">
          <span className="brand-gradient h-4 w-1 rounded-full" />
          <h2 className="text-ink text-sm font-semibold">{title}</h2>
        </div>
      )}
      {children}
    </section>
  )
}
