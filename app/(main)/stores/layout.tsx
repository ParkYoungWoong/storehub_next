// children 에는 목록이나 상세 페이지가, modal 에는 @modal 슬롯의 페이지가 전달됩니다. (경로 병렬 처리)
export default function StoresLayout({
  children,
  modal
}: LayoutProps<'/stores'>) {
  return (
    <>
      {children}
      {modal}
    </>
  )
}
