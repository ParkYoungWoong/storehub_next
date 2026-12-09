'use client'
import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap
} from 'react-leaflet'
import L from 'leaflet'
import Link from 'next/link'
import type { Store } from '@/types'
import { mapIcon, TILE_URL } from '@/lib/leaflet'

// 기본 지역(경기) 매장에 맞춰 초기 지도 범위를 잡는 자식 컴포넌트.
// 마커 자체는 전부 렌더링하므로 축소/이동하면 전국 매장도 볼 수 있다.
const DEFAULT_REGION = '경기'

function FitToDefaultRegion({ stores }: { stores: Store[] }) {
  const map = useMap()
  useEffect(() => {
    const regional = stores.filter(s => s.region === DEFAULT_REGION)
    const focus = regional.length > 0 ? regional : stores
    if (focus.length === 0) return
    const bounds = L.latLngBounds(
      focus.map(s => [s.lat, s.lng] as [number, number])
    )
    map.fitBounds(bounds, { padding: [40, 40] })
  }, [map, stores])
  return null
}

export default function StoreMap({ stores }: { stores: Store[] }) {
  return (
    <MapContainer
      center={[37.4, 127.2]} // 초기 중심(경기 부근). 이후엔 FitToDefaultRegion이 조정
      zoom={9}
      scrollWheelZoom
      className="h-full w-full">
      <TileLayer url={TILE_URL} />
      {stores.map(store => (
        <Marker
          key={store.id}
          position={[store.lat, store.lng]}
          icon={mapIcon}>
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
          <Tooltip>{store.name}</Tooltip>
        </Marker>
      ))}
      <FitToDefaultRegion stores={stores} />
    </MapContainer>
  )
}
