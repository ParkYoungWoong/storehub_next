interface LoaderProps {
  size?: number
  weight?: number
  className?: string
}

// 로딩 애니메이션. loading.tsx 와 <Suspense> 의 fallback 에서 사용합니다.
export default function Loader({
  size = 32,
  weight = 3,
  className = ''
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-label="로딩 중"
      className={`border-brand animate-spin rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        borderWidth: weight,
        borderStyle: 'solid',
        borderTopColor: 'transparent'
      }}
    />
  )
}
