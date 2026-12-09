import type { StoreStatus } from '@/types'

const styles: Record<StoreStatus, { box: string; dot: string }> = {
  운영중: { box: 'bg-green/12 text-green', dot: 'bg-green' },
  휴점: { box: 'bg-ink/6 text-muted', dot: 'bg-muted' }
}

export default function StatusBadge({ status }: { status: StoreStatus }) {
  const s = styles[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.box}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  )
}
