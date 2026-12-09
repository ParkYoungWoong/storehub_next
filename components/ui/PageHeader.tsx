interface PageHeaderProps {
  eyebrow: string
  title: string
  description: React.ReactNode
}

// 페이지 상단 제목 영역. 대시보드/매장 목록/매장 지도가 같은 모양을 공유한다.
export default function PageHeader({
  eyebrow,
  title,
  description
}: PageHeaderProps) {
  return (
    <header className="border-line border-b pb-5">
      <p className="ui-eyebrow text-brand text-xs">{eyebrow}</p>
      <h1 className="font-display text-ink mt-1.5 text-2xl font-extrabold tracking-tight">
        {title}
      </h1>
      <p className="text-muted mt-1 text-sm">{description}</p>
    </header>
  )
}
