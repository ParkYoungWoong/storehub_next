'use client'
import 'leaflet/dist/leaflet.css'
import Link from 'next/link'
import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMapEvents
} from 'react-leaflet'
import type { Store } from '@/types'

interface Props {
  stores: Store[]
  onMove: (bbox: string) => void
}

// 지도를 그리는 코드는 Leaflet 사용법이라 설명하지 않고 붙여 넣습니다.
export default function LeafletMap({ stores, onMove }: Props) {
  return (
    <MapContainer
      center={[37.5665, 126.978]}
      zoom={11}
      className="h-[560px] w-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap"
      />
      <BoundsWatcher onMove={onMove} />
      {stores.map(store => (
        <CircleMarker
          key={store.id}
          center={[store.lat, store.lng]}
          radius={6}
          pathOptions={{ color: '#4f46e5', weight: 2, fillOpacity: 0.5 }}>
          <Popup>
            <div className="space-y-1">
              <p className="text-ink font-semibold">{store.name}</p>
              <p className="text-muted text-xs">
                {store.region} / {store.manager}
              </p>
              <Link
                href={`/stores/${store.id}`}
                className="text-brand text-xs font-semibold">
                상세 보기 &rarr;
              </Link>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}

// 처음 열렸을 때와 지도를 움직일 때마다, 보이는 영역을 '서,남,동,북' 문자열로 알려 줍니다.
// useMapEvents 는 MapContainer 안쪽에서만 쓸 수 있어서 컴포넌트로 나눴습니다.
function BoundsWatcher({ onMove }: { onMove: (bbox: string) => void }) {
  const map = useMapEvents({
    moveend: () => onMove(map.getBounds().toBBoxString())
  })

  useEffect(() => {
    onMove(map.getBounds().toBBoxString())
  }, [map, onMove])

  return null
}
