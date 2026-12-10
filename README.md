# StoreHub - 전국 매장 관리 대시보드 (Next.js)

프랜차이즈 본사 관리자가 전국 매장 1,000곳의 위치, 매출, 현황을 보는 내부 대시보드 예제입니다.
Next.js App Router의 핵심 기능을 하나의 앱에서 살펴볼 수 있도록 구성했습니다.
설명은 [Next.js 16 핵심 정리](https://heropy.dev/p/n7JHmI) 글을 기준으로 합니다.

## 기술 스택

Next.js 16(App Router, Cache Components) + TypeScript + React 19(React Compiler) + Tailwind CSS + TanStack Query + Recharts + React Leaflet + OpenStreetMap + json-server(가짜 REST)

## 실행 방법

```bash
npm install

# .env.example 을 복사해 .env 를 만들고, AUTH_API_KEY 에 발급받은 API Key 를 넣습니다.
cp .env.example .env

# json-server(가짜 API)와 Next.js 개발 서버를 한 번에 실행
npm run dev
```

- 앱: http://localhost:3000
- 가짜 API(json-server): http://localhost:3003

따로 실행하려면 터미널 2개에서:

```bash
npm run watch-server   # json-server (포트 3003)
npm run watch-dev      # Next.js 개발 서버
```

### 환경변수

| 이름           | 설명                                                        |
| -------------- | ----------------------------------------------------------- |
| `API_BASE_URL` | 매장 데이터 API(json-server) 주소                           |
| `AUTH_API_KEY` | 인증 API(`https://api.heropy.dev/v1`) 호출에 필요한 API Key |

두 값 모두 서버에서만 읽습니다. `NEXT_PUBLIC_` 접두사가 없으므로 브라우저로 전달되지 않습니다.

### 계정

계정은 API Key마다 따로 관리됩니다. 처음에는 `/signup`에서 회원가입한 뒤 사용하세요.

### 데이터 초기화

운영 상태를 바꾸면 `db.json`이 수정됩니다. 처음 상태로 되돌리려면 다음 명령을 실행합니다.

```bash
npm run gen:db
```

매장 1~41번은 직접 만든 매장이고, 42번부터는 시군구 경계(통계청 2018) 안쪽의 좌표로 만든 가짜 매장입니다. 매장 목록은 `scripts/store-seeds.json`에 있습니다.

## 화면

| 경로                | 화면                                      | 살펴볼 내용                                |
| ------------------- | ----------------------------------------- | ------------------------------------------ |
| `/signin`           | 로그인                                    | 서버 액션, 쿠키 세션                       |
| `/signup`           | 회원가입                                  | 서버 액션                                  |
| `/`                 | 대시보드 (요약 + 막대/라인 차트)          | 비동기 컴포넌트 스트리밍, 캐시             |
| `/stores`           | 매장 목록 (검색 + 페이지 번호)            | `searchParams`, 주소로 다루는 페이지네이션 |
| `/stores/[storeId]` | 매장 상세 (월별 차트 + 운영 상태 변경)    | 동적 경로, 메타데이터, 서버 액션           |
| `/map`              | 매장 지도 (보이는 영역의 매장만 가져오기) | 브라우저 전용 라이브러리, TanStack Query   |

매장 목록의 주소는 `/stores?q=부산&page=2`처럼 검색어와 페이지 번호를 담습니다.
매장 이름을 누르면 상세 정보가 목록 위에 모달로 열립니다.
이 상태에서 새로고침하거나 주소로 직접 접근하면 모달이 아닌 상세 페이지가 열립니다.

## 글의 내용이 적용된 위치

| 글의 절                  | 파일                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| 설치 및 구성             | `next.config.ts`, `eslint.config.mjs`, `.prettierrc`                                                 |
| Server vs Client         | `app/(main)/page.tsx`(서버), `components/charts/`(클라이언트)                                        |
| 페이지, 레이아웃         | `app/layout.tsx`, `app/(main)/layout.tsx`                                                            |
| 컴포넌트 방식의 탐색     | `components/SidebarNav.tsx` (`Link`, `usePathname`), `app/(main)/stores/page.tsx` (페이지 번호)      |
| 프로그래밍 방식의 탐색   | `components/ui/Modal.tsx` (`router.back`)                                                            |
| 동적 경로                | `app/(main)/stores/[storeId]/page.tsx` (`params`), `app/(main)/stores/page.tsx` (`searchParams`)     |
| 로딩                     | 각 페이지 폴더의 `loading.tsx`                                                                       |
| 에러                     | `app/(main)/error.tsx`                                                                               |
| 찾을 수 없는 페이지      | `app/not-found.tsx`, 상세 페이지의 `notFound()`                                                      |
| 비동기 컴포넌트 스트리밍 | `app/(main)/page.tsx`                                                                                |
| 경로 그룹                | `app/(main)`, `app/(auth)`                                                                           |
| 경로 병렬 처리           | `app/(main)/stores/layout.tsx`, `app/(main)/stores/@modal/default.tsx`                               |
| 경로 가로채기            | `app/(main)/stores/@modal/(...)stores/[storeId]/page.tsx`                                            |
| Proxy                    | `proxy.ts`                                                                                           |
| API                      | `app/api/stores/route.ts`, `app/api/stores/[storeId]/route.ts`                                       |
| 서버 액션                | `serverActions/auth.ts`, `serverActions/stores.ts`, 상세 페이지의 운영 상태 양식                     |
| 인증                     | `lib/auth.ts`, `app/(auth)/signin/page.tsx`, `app/(main)/layout.tsx`, 각 페이지의 `requireSession()` |
| 캐싱                     | `lib/stores.ts` (`'use cache'`, `cacheTag`, `cacheLife`), `serverActions/stores.ts` (`updateTag`)    |
| React Compiler           | `next.config.ts`                                                                                     |
| 폰트                     | `styles/fonts.ts`, `app/layout.tsx`                                                                  |
| 메타데이터               | `app/layout.tsx`(제목 템플릿), 각 페이지의 `metadata`, 상세 페이지의 `generateMetadata`              |
| 정적 에셋                | `app/icon.svg`                                                                                       |
| 환경변수                 | `.env`, `.env.example`                                                                               |

TanStack Query는 [TanStack Query 핵심 정리](https://heropy.dev/p/HZaKIE) 글의 'with Next.js' 절과 같은 쿼리 공급자(`providers/query.tsx`)를 씁니다.

## 폴더 구조

```
app/
  layout.tsx               루트 레이아웃(폰트, 전역 스타일, 제목 템플릿, 쿼리 공급자)
  not-found.tsx            404 페이지
  (auth)/                  로그인 전 화면
    signin/, signup/
  (main)/                  로그인 후 화면
    layout.tsx             메뉴 + 사용자 이름과 로그아웃
    page.tsx               대시보드
    loading.tsx, error.tsx
    stores/
      layout.tsx           children + modal 슬롯
      page.tsx             매장 목록(검색, 페이지 번호)
      [storeId]/page.tsx   매장 상세(운영 상태 양식)
      @modal/              목록 위에 겹쳐 출력하는 모달(경로 병렬 처리 + 가로채기)
    map/page.tsx           매장 지도
  api/
    stores/                매장 목록(지역, 보이는 영역으로 거르기), 상세 JSON API
    auth/expired/          무효한 세션 쿠키를 지우고 로그인으로 이동
components/
  SidebarNav               메뉴(현재 메뉴 표시)
  charts/                  RegionBarChart, MonthlyLineChart
  maps/                    StoreMap(브라우저 전용으로 불러오기 + TanStack Query), LeafletMap(지도 그리기)
  stores/StoreInfo         매장 기본 정보(상세 페이지와 모달에서 사용)
  AuthCard                 로그인, 회원가입 화면의 틀
  ui/                      Modal, SubmitButton, Logo, NavIcon, PageHeader, Panel, StatusBadge, Loader, PageLoader
lib/
  auth.ts                  세션 쿠키, getSession, requireSession (서버 전용)
  stores.ts                매장 데이터와 대시보드 집계 (캐시 함수, 서버 전용)
providers/query.tsx        TanStack Query 쿼리 공급자
serverActions/
  auth.ts                  signIn, signUp, signOut
  stores.ts                changeStoreStatus
proxy.ts                   로그인 여부에 따른 경로 보호
styles/fonts.ts            next/font
types/index.ts             매장 타입
scripts/gen-db.mjs         db.json 생성 (매장 목록은 scripts/store-seeds.json)
```

## 알아 둘 점

- 화면에 필요한 데이터는 대부분 서버 컴포넌트가 가져옵니다. 브라우저에서 가져오는 것은 지도의 매장뿐이고, 이때도 json-server가 아니라 이 앱의 API(`/api/stores`)를 부릅니다.
- 매장 목록은 서버에서 검색하고 20개씩 잘라서 보냅니다. 검색어와 페이지 번호는 주소에 있어서 새로고침, 공유, 뒤로 가기를 해도 같은 화면이 나옵니다.
- 차트(Recharts)와 지도(React Leaflet)는 클라이언트 컴포넌트입니다. 지도는 서버에서 렌더링할 수 없어서 `next/dynamic`의 `ssr: false`로 브라우저에서만 불러옵니다.
- 지도는 움직일 때마다 보이는 영역(`bbox`)의 매장만 TanStack Query로 가져옵니다. 똑같은 영역으로 돌아오면 60초 동안은 다시 요청하지 않고 캐시를 씁니다.
- 매장 데이터는 `stores` 태그 하나로 캐시합니다. 운영 상태를 바꾸면 `updateTag`로 목록, 상세, 대시보드 집계가 함께 갱신됩니다.
- `db.json`을 직접 고치면 캐시가 만료되기 전까지 화면에 반영되지 않습니다. 개발 서버를 다시 실행하거나 강력 새로고침(Cmd/Ctrl + Shift + R)을 하면 반영됩니다.
- Cache Components를 사용하면 개발 서버가 페이지마다 탐색이 지연되는 원인을 검사합니다. 페이지 폴더마다 `loading.tsx`를 두고, 메뉴의 `usePathname`을 `<Suspense>`로 감싼 이유입니다.
- json-server는 `id`를 문자열로 다루므로, 매장의 `id`도 문자열입니다.
