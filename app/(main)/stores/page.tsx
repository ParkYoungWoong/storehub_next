import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import { getStores } from '@/lib/stores'
import PageHeader from '@/components/ui/PageHeader'
import StoreTable from '@/components/table/StoreTable'

export const metadata: Metadata = {
  title: '매장 목록'
}

export default async function StoresPage({
  searchParams
}: PageProps<'/stores'>) {
  await requireSession()
  const { q } = await searchParams // 쿼리스트링
  const query = typeof q === 'string' ? q : ''
  const stores = await getStores()

  // 표(TanStack Table)는 클라이언트 컴포넌트이고, 서버에서 가져온 데이터를 Props 로 받습니다.
  // 주소의 검색어가 바뀌어 페이지를 다시 받으면, key 가 달라져 표가 새 검색어로 초기화됩니다.
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Directory"
        title="매장 목록"
        description={`총 ${stores.length}개 매장 / 행을 클릭하면 상세 정보가 열립니다`}
      />
      <StoreTable
        key={query}
        data={stores}
        initialQuery={query}
      />
    </div>
  )
}
