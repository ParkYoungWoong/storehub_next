'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// 화면 위에 겹쳐 출력하는 모달. 바깥을 누르거나 Esc 키를 누르면 이전 주소로 돌아가며 닫힙니다.
export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') router.back()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [router])

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        onClick={event => event.stopPropagation()}
        className="ui-card max-h-full w-full max-w-lg overflow-auto p-6">
        {children}
      </div>
    </div>
  )
}
