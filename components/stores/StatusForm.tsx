import type { Store } from '@/types'
import { changeStoreStatus } from '@/serverActions/stores'
import SubmitButton from '@/components/ui/SubmitButton'

// 운영 상태를 바꾸는 양식. <form> 의 action 에 서버 액션을 연결합니다.
export default function StatusForm({ store }: { store: Store }) {
  const isOpen = store.status === '운영중'
  return (
    <form action={changeStoreStatus}>
      <input
        type="hidden"
        name="storeId"
        value={store.id}
      />
      <input
        type="hidden"
        name="status"
        value={isOpen ? '휴점' : '운영중'}
      />
      <SubmitButton
        pendingText="변경 중..."
        className="ui-btn-ghost px-4 py-2 text-sm">
        {isOpen ? '휴점으로 전환' : '운영 재개'}
      </SubmitButton>
    </form>
  )
}
