import Modal from '@/components/ui/Modal'
import Loader from '@/components/ui/Loader'

export default function Loading() {
  return (
    <Modal>
      <div className="flex h-40 items-center justify-center">
        <Loader />
      </div>
    </Modal>
  )
}
