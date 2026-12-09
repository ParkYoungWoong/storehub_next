'use client'

// 페이지 출력 중 에러가 발생하면 본문 자리에 출력됩니다.
// 매장 데이터 API(json-server)가 꺼져 있을 때 이 화면을 볼 수 있습니다.
export default function Error({
  error,
  retry
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
      <p className="text-ink text-base font-bold">문제가 발생했습니다.</p>
      <p className="text-muted text-sm">{error.message}</p>
      <button
        onClick={() => retry()}
        className="ui-btn ui-btn-primary px-5 py-2.5 text-sm">
        다시 시도
      </button>
    </div>
  )
}
