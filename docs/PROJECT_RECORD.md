# 링크나무 프로젝트 기록

- 기준: 2026-12-31, 커밋 `96724f0`
- 근거: 소스 코드, 설정 파일, git 이력, 개발 당시 작업 내용, 배포된 사이트와 DB 조회 결과
- 근거를 찾지 못한 내용은 **확인 필요**로 표시했다.
- 할 일은 [PLAN.md](PLAN.md), 작업별 경과는 [DEVLOG.md](DEVLOG.md)에서 관리한다.

## 다시 시작할 때 먼저 볼 것

1. `main`에 푸시하면 Vercel에 자동으로 배포된다. 푸시 전에 `npm run typecheck`와 `npm run build`를 실행한다.
2. 로컬에서 카드를 눌러도 실제 클릭 수가 올라간다. 로컬 `.env.local`과 배포 사이트가 같은 기록을 보고 있기 때문이다. 개발할 때는 [6장](#6-실행-빌드-배포)대로 DB 이름을 따로 지정한다.
3. 프로필과 링크는 `src/data/profile.ts` 한 파일에서 바꾼다. 단, 링크의 `id`를 바꾸면 클릭 수가 0부터 다시 시작한다.
4. Next.js 코드를 고치기 전에 `AGENTS.md`의 지침대로 `node_modules/next/dist/docs/`에서 해당 문서를 확인한다.

## 1. 프로젝트 개요

**목적:** 내 모든 링크를 한 페이지에 모아 두고 URL 하나로 공유하는 Linktree 형태의 서비스다. `PRD.md`의 대상 사용자는 개인 창작자, 개발자, 프리랜서다. 현재 코드는 한 사람의 프로필만 보여 주며 회원 가입이나 편집 화면은 없다.

| 기능 | 상태 |
| --- | --- |
| 프로필 (이름, 소개, 원형 사진) | 완료 |
| 링크 카드 목록 | 완료. 4개 중 3개는 예시 주소 |
| 다크모드 토글 | 완료. 선택을 브라우저에 저장하고, 선택 전에는 시스템 설정을 따름 |
| 링크별 클릭 수 저장과 표시 | 완료 |

- 저장소: https://github.com/krkwaksh77/linknamu2 (공개)
- 배포 주소: https://linknamu2-smoky.vercel.app

## 2. 개발 스택

버전은 `node_modules`에 실제로 설치된 값이다. `package.json`은 `^` 범위로 지정하고, 정확한 버전은 `package-lock.json`이 고정한다.

| 항목 | 버전 | 용도 | 선택 이유 |
| --- | --- | --- | --- |
| TypeScript | 5.9.3 | 언어 (`strict` 사용) | `CLAUDE.md`에 지정됨. 지정한 이유는 확인 필요 |
| Next.js | 16.5.3 | 화면과 API (App Router) | `CLAUDE.md`에 지정됨. 지정한 이유는 확인 필요 |
| React / React DOM | 19.3.1 | UI | Next.js가 사용하는 UI 라이브러리 |
| Tailwind CSS | 3.4.19 | 스타일 | `CLAUDE.md`에 지정됨. 4가 아닌 3을 쓴 이유는 확인 필요 |
| PostCSS / Autoprefixer | 8.5.35 / 10.7.1 | CSS 처리 | Tailwind 3을 PostCSS 플러그인으로 실행하기 위해 사용 |
| mongodb | 7.10.1 | DB 접속 | 클릭 수 저장소가 MongoDB Atlas로 지정됨. ODM 없이 공식 드라이버만 쓴 이유는 확인 필요 |
| Pretendard | 1.3.9 | 글꼴 | 확인 필요 |
| Vercel | 해당 없음 | 배포 | `CLAUDE.md`에 지정됨. 지정한 이유는 확인 필요 |

- Node.js는 20.9.0 이상이 필요하다(Next.js 요구 사항). 개발 PC의 버전은 Node.js v26.14.0, npm 11.21.3이다. Vercel의 Node 버전은 확인 필요.
- 린터와 자동 테스트는 설치되어 있지 않다.

## 3. 구조

### 폴더 구성

```text
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 제목·설명, 글꼴, 초기 테마 적용
│  │  ├─ page.tsx                   메인 화면
│  │  ├─ globals.css                전역 스타일
│  │  ├─ icon.svg                   브라우저 탭 아이콘
│  │  └─ api/clicks/
│  │     ├─ route.ts                GET  /api/clicks
│  │     └─ [id]/route.ts           POST /api/clicks/{id}
│  ├─ components/
│  │  ├─ ProfileHeader.tsx          사진, 이름, 소개
│  │  ├─ LinkList.tsx               카드 목록, 클릭 수 상태와 API 호출
│  │  ├─ LinkCard.tsx               카드 한 장
│  │  └─ ThemeToggle.tsx            다크모드 버튼
│  ├─ data/profile.ts               프로필과 링크 데이터
│  └─ lib/
│     ├─ mongodb.ts                 DB 연결
│     └─ clicks.ts                  클릭 수 저장·조회
├─ public/                          profile.jpg (사용 중), profile.svg (미사용)
├─ docs/                            PLAN, DEVLOG, 이 문서
├─ tailwind.config.ts               색상과 글꼴
├─ PRD.md, wireframe.png            최초 기획과 화면 구성
├─ CLAUDE.MD, AGENTS.md             AI 개발 도구용 지침
└─ .env.example                     환경 변수 양식
```

`@/`는 `src/`를 가리킨다(`tsconfig.json`).

### 주요 모듈

- **`profile.ts`:** 화면 내용의 유일한 원본이다. 목록의 첫 번째 링크가 자동으로 청록색 강조 카드가 된다.
- **`LinkList.tsx`:** 클릭 수 상태를 갖는 클라이언트 컴포넌트다. 조회와 저장 요청을 모두 여기서 보낸다.
- **`LinkCard.tsx`:** 일반 클릭과 휠 클릭에서 `onTrack`을 호출한다. API는 직접 호출하지 않는다.
- **`mongodb.ts`:** 연결을 전역에 보관해 재사용한다. 연결에 실패하면 비워서 다음 요청 때 다시 시도한다.
- **`clicks.ts`:** `recordClick`은 1을 더하고 새 값을 돌려준다. `getClickCounts`는 여러 링크의 값을 한 번에 읽고, 기록이 없으면 0을 준다.

### 데이터 흐름

```text
페이지 열기
  정적 화면 표시 (모든 카드 0회)
  → GET /api/clicks → getClickCounts → MongoDB
  → 카드에 실제 값 표시

카드 클릭
  새 탭에서 링크 열기
  + POST /api/clicks/{id} → recordClick ($inc, upsert) → MongoDB
  → 응답받은 count로 카드 갱신
```

### API

| 요청 | 성공 | 실패 |
| --- | --- | --- |
| `GET /api/clicks` | `200 {"github": 2, "linkedin": 1, ...}` | DB 오류 `503` |
| `POST /api/clicks/{id}` | `200 {"count": 3}` | 등록되지 않은 id `404`, DB 오류 `503` |

### DB

데이터베이스 `linknamu2`의 `clicks` 컬렉션에 링크마다 문서 하나를 저장한다. 데이터베이스와 컬렉션은 첫 저장 때 자동으로 생긴다.

| 필드 | 형식 | 내용 |
| --- | --- | --- |
| `_id` | string | `profile.ts`의 링크 `id` |
| `count` | number | 누적 클릭 수 |
| `lastClickedAt` | Date | 마지막 클릭 시각 (UTC) |

클릭별 이력은 남기지 않으므로 날짜별 통계나 방문자 구분은 할 수 없다.

## 4. 개발 계획과 실제 진행

최초의 단계별 일정 문서는 없다. 아래 "계획"은 `PRD.md`의 핵심 기능과 `CLAUDE.md`를 기준으로 정리했다.

| 단계 | 계획 | 실제 | 커밋 |
| --- | --- | --- | --- |
| 초기 설정 | 프로필, 카드, 다크모드 화면 | 예시 데이터로 화면을 만들고, 클릭 저장 API도 함께 넣음 | `276c731` (12-30) |
| 프로필과 디자인 | 실제 정보 반영 | 프로필과 GitHub 주소 반영, 전체 디자인 교체 | `b41a808` (12-31) |
| 클릭 수 집계 | 링크별 클릭 횟수 기록 | 기록에 더해 카드에 표시, 조회 API 추가 | `96724f0` (12-31) |
| 배포 | Vercel | 배포되어 접속 가능. 최초 배포 시점과 설정 과정은 확인 필요 | 해당 없음 |
| 문서 | 처음 계획에 없음 | `docs/` 문서와 관리 규칙 추가 | 이 기준 커밋 이후 |

**계획이나 처음 구현에서 달라진 점**

- 디자인: 녹색 계열과 테두리 카드 → 흰색·크림색·청록색과 알약형 카드
- 클릭 전송: 응답을 읽을 수 없는 `sendBeacon` → `fetch` + `keepalive`
- 클릭 수: 저장만 함 → 저장하고 화면에도 표시
- 기본 DB 이름: `linknamu` → `linknamu2`

**확인한 내용 (2026-12-31)**

- 타입 검사와 프로덕션 빌드 통과, `npm audit` 취약점 0건
- 임시 DB와 브라우저로 조회, 일반 클릭, 휠 클릭, 없는 id의 404 확인
- `linknamu2`에 네 링크의 클릭 기록이 저장되어 있음
- 배포 사이트의 화면과 조회 API가 정상이며, 조회 결과가 `linknamu2`의 값과 같음

배포 사이트에서 카드를 눌러 숫자가 올라가는지는 직접 시험하지 않았다. **확인 필요.**

## 5. 주요 결정과 문제 해결

### 결정

| 결정 | 이유 |
| --- | --- |
| 프로필과 링크를 DB가 아닌 코드 파일에 둠 | 파일 하나만 고치면 화면이 바뀜. DB와 비교해 정했는지는 확인 필요 |
| 등록된 링크의 클릭만 저장 | 임의의 id로 데이터가 쌓이는 것을 막기 위해 |
| DB에서 `$inc`로 증가 | 값을 읽고 다시 쓰는 방식과 달리 동시 클릭이 누락되지 않음 |
| `fetch` + `keepalive` 사용 | 증가한 값을 응답으로 받아 화면을 갱신하고, 페이지를 떠나도 요청이 전송되게 하기 위해 |
| 화면의 클릭 수를 더 큰 값으로 합침 | 조회와 저장 응답의 순서가 바뀌어도 숫자가 줄어들지 않게 하기 위해 |
| 집계가 실패해도 링크는 열림 | 방문자에게는 링크 이동이 더 중요함. 오류는 콘솔에만 남음 |
| 조회 API를 `force-dynamic`, `no-store`로 설정 | 빌드 시점이나 캐시의 값이 아닌 현재 값을 보여 주기 위해 |
| 화면을 그리기 전에 테마 스크립트 실행 | 다크모드 사용자에게 밝은 화면이 잠깐 보이는 현상을 막기 위해 |
| dating-app 템플릿을 참고하되 원형 사진 유지 | 사용자 요청. 최초 와이어프레임도 원형 사진임 |

### 문제와 해결

- **예전 기록과 섞임:** 기본 DB였던 `linknamu`에 이미 클릭 기록이 있었다. 이전에 만든 다른 프로그램의 기록으로 보였고, 정확한 출처는 확인 필요다. 저장 위치를 `linknamu2`로 바꾸고, 개발 중 `linknamu`에 더해진 값은 원래대로 되돌렸다.
- **DB 연결 문자열 오류:** 처음 문자열은 `mongodb+srv:` 뒤에 `//`가 없었고 사용자와 비밀번호 사이가 `;`였다. 형식을 고친 뒤에도 주소를 찾을 수 없다는 `ENOTFOUND`가 났으며, 실제로 있는 클러스터의 주소로 바꿔 해결했다. 형식은 `mongodb+srv://<사용자>:<비밀번호>@<클러스터 주소>/`이다.
- **`.env.local`이 사라짐:** 작업 중 한 번 파일이 없어져 다시 만들었다. 원인은 확인 필요. git에 없는 파일이므로 값은 별도의 안전한 곳에 보관한다.

## 6. 실행, 빌드, 배포

### 환경 변수

| 이름 | 필수 | 설명 |
| --- | --- | --- |
| `MONGODB_URI` | 예 | MongoDB Atlas 연결 문자열. 비밀번호가 들어 있으므로 커밋하지 않는다 |
| `MONGODB_DB` | 아니요 | 데이터베이스 이름. 비우면 `linknamu2` |

현재 `.env.local`에는 `MONGODB_URI`만 있다. 값은 Atlas의 Connect 메뉴에서 다시 얻을 수 있다. 비밀번호를 잊었다면 Atlas에서 재설정하고 Vercel의 값도 함께 바꾼다.

### 로컬 실행

```bash
git clone https://github.com/krkwaksh77/linknamu2.git
cd linknamu2
npm ci
cp .env.example .env.local   # 처음 한 번만. 기존 파일이 있으면 덮어쓰므로 주의
npm run dev                  # http://localhost:3000
```

`.env.local`에 `MONGODB_URI`를 입력한다. 개발 중의 클릭이 실제 집계에 섞이지 않게 하려면 `MONGODB_DB=linknamu2_dev`처럼 다른 이름을 지정한다. `MONGODB_URI`가 없어도 화면과 링크는 동작하고 클릭 수만 0회로 남는다.

### 검사와 빌드

```bash
npm run typecheck
npm run build
npm run start    # 빌드 결과 실행
```

### 배포

GitHub 저장소와 Vercel이 연결되어 있어 `main`에 푸시하면 배포된다. 커밋 `96724f0`의 GitHub 상태에 Vercel 배포 완료가 표시되어 있다.

배포한 뒤 확인할 것:

1. 배포 주소가 열리는지
2. `/api/clicks`가 숫자를 돌려주는지. `503`이면 Vercel의 `MONGODB_URI`와 Atlas Network Access를 확인한다.

Vercel 대시보드와 Atlas의 설정(환경 변수 목록과 적용 범위, 접속 허용 IP, 프로젝트 이름)은 직접 보지 못했다. **확인 필요.**

### 자주 하는 수정

- **링크 추가:** `profile.ts`의 `links`에 겹치지 않는 `id`, `title`, `url`을 추가한다. DB 작업은 필요 없다.
- **사진 교체:** `public/`에 파일을 넣고 `profile.ts`의 `image`를 바꾼다.
- **색상 변경:** `tailwind.config.ts`의 `colors`를 고친다.

## 7. 남은 작업과 알려진 문제

### 남은 작업

- [ ] LinkedIn, Instagram, Blog의 예시 주소(`example.com`)를 실제 주소로 교체. 배포 사이트에도 예시 주소로 노출되고 있다.
- [ ] 배포 사이트에서 카드 클릭 시 숫자가 올라가는지 확인
- [ ] 로컬 개발용 DB 이름 분리
- [ ] Vercel과 Atlas 설정을 확인해 이 문서의 "확인 필요" 채우기

### 알려진 문제

- **클릭 수를 부풀릴 수 있다.** 저장 API에 횟수 제한이나 중복 방지가 없어, 같은 사람이 반복해서 누르거나 API를 직접 호출해도 모두 집계된다.
- **실제 클릭 수에 개발 중의 클릭이 섞였을 수 있다.** 로컬과 배포 사이트의 기록이 나뉘어 있지 않다.
- **집계 실패가 화면에 보이지 않는다.** 조회에 실패하면 0회로 표시되어 실제 0회와 구분되지 않는다.
- **DB 클러스터를 다른 프로젝트와 함께 쓴다.** 클러스터나 DB 비밀번호를 바꿀 때 다른 프로젝트에 영향이 없는지 확인한다.
- **자동 테스트와 린터가 없다.** 타입 검사와 빌드 외에는 직접 확인해야 한다.
- **탭 아이콘이 이전 녹색 디자인이다.** `src/app/icon.svg`
- **정리할 파일과 주석이 있다.** `public/profile.svg`는 쓰지 않고, `profile.ts`의 "더미 값" 주석은 현재 내용과 맞지 않는다.
- **일부 화면은 눈으로 확인하지 않았다.** 카드에 마우스를 올린 상태와, 클릭 수를 추가한 뒤의 다크모드 화면이다.
