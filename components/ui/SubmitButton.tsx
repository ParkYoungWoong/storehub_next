'use client'
import { useFormStatus } from 'react-dom'

interface SubmitButtonProps {
  className?: string
  pendingText?: string
  children: React.ReactNode
}

// 서버 액션이 처리되는 동안 버튼을 비활성화하고 문구를 바꿉니다.
// useFormStatus 는 <form> 안쪽의 클라이언트 컴포넌트에서만 동작합니다.
export default function SubmitButton({
  className = '',
  pendingText,
  children
}: SubmitButtonProps) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={`ui-btn ${className}`}>
      {pending && pendingText ? pendingText : children}
    </button>
  )
}
