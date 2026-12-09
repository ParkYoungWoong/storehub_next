import Loader from '@/components/ui/Loader'

// 페이지 본문 자리의 한가운데에 출력하는 로딩 표시
export default function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center">
      <Loader />
    </div>
  )
}
