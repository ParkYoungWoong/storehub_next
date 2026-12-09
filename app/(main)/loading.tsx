import PageLoader from '@/components/ui/PageLoader'

// 페이지가 준비되는 동안 본문 자리에 먼저 출력됩니다.
// loading.tsx 는 같은 폴더의 page.tsx 와 하위 경로를 <Suspense> 로 감쌉니다.
// 어느 페이지로 이동하든 로딩 화면이 바로 나오도록, 페이지가 있는 폴더마다 하나씩 둡니다.
export default function Loading() {
  return <PageLoader />
}
