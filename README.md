# StoreHub

전국 매장 1,000곳의 위치, 매출, 운영 현황을 확인하는 대시보드 예제입니다.
[Next.js 16 핵심 정리](https://heropy.dev/p/n7JHmI) 글에서 설명하는 기능을 하나의 프로젝트에서 확인할 수 있습니다.

데모 버전은 [storehubnext.vercel.app](https://storehubnext.vercel.app)에서 확인할 수 있습니다.
회원가입 후 사용할 수 있으며, 데모에서 변경한 매장의 운영 상태는 초기화될 수 있습니다.

## 기술 스택

- Next.js 16(App Router, Cache Components)
- React 19(React Compiler)
- TypeScript
- Tailwind CSS
- TanStack Query
- Recharts
- React Leaflet, OpenStreetMap
- json-server(REST)

## 실행 방법

```bash
# 패키지 설치
npm install
# 환경변수 파일 생성
cp .env.example .env
# 프로젝트 실행
npm run dev
```

`.env` 파일의 `AUTH_API_KEY`에는 발급받은 API Key를 추가합니다.
`npm run dev` 명령은 Next.js 개발 서버(http://localhost:3000)와 json-server(http://localhost:3003)를 동시에 실행합니다.

계정은 API Key마다 따로 관리되므로, 처음에는 `/signup` 페이지에서 회원가입이 필요합니다.

### 환경변수

| 이름           | 설명                                            |
| -------------- | ----------------------------------------------- |
| `API_BASE_URL` | 매장 데이터 API 주소                            |
| `AUTH_API_KEY` | 인증 API(`https://api.heropy.dev/v1`)의 API Key |

### 매장 데이터

매장 데이터는 `db.json` 파일에 저장된 모의 데이터(Mock Data)입니다.
매장의 운영 상태를 변경하면 `db.json` 파일이 수정되며, 다음 명령으로 초기화할 수 있습니다.

```bash
npm run gen:db
```

## 페이지

| 경로                | 페이지    | 주요 기능                                   |
| ------------------- | --------- | ------------------------------------------- |
| `/signin`           | 로그인    | 서버 액션, 쿠키 세션                        |
| `/signup`           | 회원가입  | 서버 액션                                   |
| `/`                 | 대시보드  | 비동기 컴포넌트 스트리밍, 캐싱              |
| `/stores`           | 매장 목록 | `searchParams`를 사용한 검색과 페이지네이션 |
| `/stores/[storeId]` | 매장 상세 | 동적 경로, 동적 메타데이터, 서버 액션       |
| `/map`              | 매장 지도 | `next/dynamic`, TanStack Query              |

매장 목록에서 매장을 선택하면 상세 정보를 모달로 출력합니다.
모달이 열린 상태에서 새로고침하거나 주소로 접근하면 상세 페이지를 출력합니다.

## 글의 내용과 파일

| 글의 내용                | 파일                                                                   |
| ------------------------ | ---------------------------------------------------------------------- |
| 설치 및 구성             | `next.config.ts`, `eslint.config.mjs`, `.prettierrc`                   |
| Server vs Client         | `app/(main)/page.tsx`(서버), `components/charts/`(클라이언트)          |
| 페이지, 레이아웃         | `app/layout.tsx`, `app/(main)/layout.tsx`                              |
| 컴포넌트 방식의 탐색     | `components/SidebarNav.tsx`, `app/(main)/stores/page.tsx`              |
| 프로그래밍 방식의 탐색   | `components/ui/Modal.tsx`                                              |
| 동적 경로                | `app/(main)/stores/[storeId]/page.tsx`, `app/(main)/stores/page.tsx`   |
| 로딩                     | 각 페이지 폴더의 `loading.tsx`                                         |
| 에러                     | `app/(main)/error.tsx`                                                 |
| 찾을 수 없는 페이지      | `app/not-found.tsx`                                                    |
| 비동기 컴포넌트 스트리밍 | `app/(main)/page.tsx`                                                  |
| 경로 그룹                | `app/(main)`, `app/(auth)`                                             |
| 경로 병렬 처리           | `app/(main)/stores/layout.tsx`, `app/(main)/stores/@modal/default.tsx` |
| 경로 가로채기            | `app/(main)/stores/@modal/(...)stores/[storeId]/page.tsx`              |
| Proxy                    | `proxy.ts`                                                             |
| API                      | `app/api/stores/route.ts`, `app/api/stores/[storeId]/route.ts`         |
| 서버 액션                | `serverActions/auth.ts`, `serverActions/stores.ts`                     |
| 인증                     | `lib/auth.ts`, `app/(auth)/signin/page.tsx`                            |
| 캐싱                     | `lib/stores.ts`, `serverActions/stores.ts`                             |
| React Compiler           | `next.config.ts`                                                       |
| 폰트                     | `styles/fonts.ts`, `app/layout.tsx`                                    |
| 메타데이터               | `app/layout.tsx`, 각 페이지의 `metadata`, `generateMetadata`           |
| 정적 에셋                | `app/icon.svg`                                                         |
| 환경변수                 | `.env`, `.env.example`                                                 |

TanStack Query의 쿼리 공급자(`providers/query.tsx`)는 [TanStack Query 핵심 정리](https://heropy.dev/p/HZaKIE) 글의 'with Next.js' 내용을 참고하세요.

## 참고

- 매장 데이터는 서버 컴포넌트에서 가져옵니다. 지도 페이지만 브라우저에서 `/api/stores`로 요청합니다.
- 지도를 이동하면 보이는 영역의 매장만 가져오고, 같은 영역의 데이터는 60초 동안 캐시를 사용합니다.
- 매장 데이터는 `stores` 태그로 캐싱합니다. 운영 상태를 변경하면 `updateTag` 함수로 목록, 상세, 대시보드를 함께 갱신합니다.
- `db.json` 파일을 직접 수정했다면, 개발 서버를 다시 실행하거나 강력 새로고침(`Cmd/Ctrl` + `Shift` + `R`)으로 캐시를 갱신합니다.
- Vercel에서는 json-server를 실행할 수 없으므로, 배포된 사이트는 `app/api/mock` 폴더의 모의 API를 사용합니다.
