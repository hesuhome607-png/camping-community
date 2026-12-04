# 캠핑 커뮤니티 사이트 기획

- 프로젝트: `camping-community`
- 작성일: 2026-11-27
- 수정: 2026-11-27, 댓글(답글·수정)·좋아요(댓글 포함)·저장·프로필 확인 기능 추가
- 근거 자료: [camping-community.md](camping-community.md) (레퍼런스 6곳 분석)
- 가칭: **모닥불** (영문 `Modakbul`). 서비스 이름은 확정 전이에요.

---

## 1. 서비스 개요

### 한 줄 소개
캠퍼들이 로그인해서 캠핑장 후기, 장비 이야기, 캠핑 요리를 나누는 **모닥불 같은 커뮤니티**예요.

### 목적
- 로그인한 회원이 사진과 함께 게시글을 올리고, 다른 회원과 댓글과 좋아요로 소통해요.
- 대형 카페처럼 게시판이 너무 많아 길을 잃지 않도록, **적은 카테고리 + 태그**로 정리해요.

### 타깃 사용자

| 유형 | 특징 | 주로 하는 일 |
|---|---|---|
| 초보 캠퍼 | 장비와 캠핑장을 고르는 중 | 질문 글 쓰기, 후기 읽기 |
| 주말 캠퍼 | 한 달에 1~2번 오토캠핑 | 캠핑장 후기, 요리 글 쓰기 |
| 백패커·차박러 | 가볍게 다니는 캠핑 | 장비 리뷰, 코스 공유 |
| 비회원 방문자 | 검색으로 들어옴 | 글 읽기만 가능, 쓰려면 가입 |

---

## 2. 핵심 기능

### MVP (1차)

| 기능 | 내용 | 권한 |
|---|---|---|
| 회원가입 / 로그인 / 로그아웃 | 이메일+비밀번호. 가입 시 닉네임 입력 | 누구나 |
| 게시글 목록 | 카테고리 탭, 최신순·인기순 정렬, 페이지 나눔 | 누구나 |
| 게시글 상세 | 제목, 본문, 사진, 태그, 작성자, 작성일, 조회수 | 누구나 |
| 게시글 작성 | 카테고리 선택, 제목, 본문, 사진(최대 5장), 태그 | 로그인 회원 |
| 게시글 수정 / 삭제 | 본인 글만 | 작성자 |
| 댓글 | 작성, 수정, 삭제, 답글(1단계), 댓글 좋아요 | 읽기 누구나, 쓰기 로그인 회원 |
| 좋아요 | 글·댓글마다 한 번, 다시 누르면 취소 | 로그인 회원 |
| 저장(북마크) | 글을 저장하고 마이페이지에서 모아 보기 | 로그인 회원, 목록은 본인만 |
| 프로필 확인 | 다른 회원의 공개 프로필과 활동 보기 | 누구나 |
| 검색 | 제목·본문 키워드, 태그 | 누구나 |
| 마이페이지 | 내 글, 내 댓글, 저장한 글, 프로필 편집 | 본인 |

### 확장 (2차 이후)
- 팔로우, 팔로우한 회원의 새 글 모아 보기
- 알림(내 글에 댓글·답글·좋아요가 달리면), 쪽지
- 인기글·베스트 후기 모아보기, 이미지 모아보기
- 저장 폴더(예: "가 보고 싶은 캠핑장", "살 장비")
- 소셜 로그인(카카오, 구글)
- 신고하기, 관리자 숨김 처리
- 캠핑장 정보 연결(지도, 위치 태그)

### 소통·개인화 기능 상세

#### 댓글
| 항목 | 내용 |
|---|---|
| 작성 | 글 상세 아래 입력창. 1~1,000자. `Ctrl+Enter`로 등록 |
| 답글 | 댓글에 "답글" 버튼. **1단계 깊이까지만** 허용해요(답글에 다시 답글을 달면 같은 묶음 맨 아래에 붙고 `@닉네임`이 앞에 붙어요) |
| 수정 | 작성자만. 수정하면 작성 시간 옆에 "(수정됨)" 표시 |
| 삭제 | 작성자만. 답글이 없으면 완전히 지우고, 답글이 있으면 "삭제된 댓글입니다"로 남겨 답글 흐름을 지켜요 |
| 작성자 배지 | 글쓴이가 단 댓글에 "작성자" 배지 |
| 정렬 | 등록순(기본) / 최신순 토글. 답글은 항상 등록순 |
| 표시 | 댓글 20개씩 "더 보기". 답글은 3개까지 보이고 "답글 N개 더 보기" |
| 비회원 | 입력창 대신 "로그인하고 댓글 남기기" 버튼 |
| 글 삭제 시 | 댓글과 답글도 함께 삭제 |

#### 좋아요
| 항목 | 내용 |
|---|---|
| 대상 | 게시글, 댓글(답글 포함) |
| 동작 | 하트 버튼 토글. 누르면 바로 숫자와 아이콘이 바뀌고(낙관적 업데이트), 서버 저장이 실패하면 되돌리고 안내 메시지를 보여 줘요 |
| 중복 방지 | 회원·대상마다 한 번(DB 기본 키로 보장) |
| 본인 글 | 본인 글·댓글에도 누를 수 있어요 |
| 비회원 | 누르면 "로그인이 필요해요" 안내 + 로그인 버튼 |
| 표시 | 글 카드, 글 상세, 댓글마다 좋아요 수. 프로필에 "받은 좋아요" 합계 |
| 활용 | 목록 "인기순" 정렬 = 최근 30일 글 중 좋아요 수 + 댓글 수 기준 |
| 접근성 | `aria-pressed`로 눌림 상태 전달, 키보드로 누를 수 있어요 |

#### 저장(북마크)
| 항목 | 내용 |
|---|---|
| 위치 | 글 상세 제목 옆, 글 카드 오른쪽 위에 북마크 아이콘 |
| 동작 | 토글. 저장하면 "저장했어요 · 저장 목록 보기" 알림(스낵바) |
| 공개 범위 | **비공개**. 저장 목록은 본인만 보고, 다른 사람에게는 저장 수도 보여 주지 않아요 |
| 모아 보기 | 마이페이지 "저장한 글" 탭. 저장한 순서(최신순), 카테고리 필터 |
| 삭제된 글 | 원글이 지워지면 저장 목록에서도 사라져요 |
| 비회원 | 누르면 로그인 안내 |

좋아요는 "공감 표시(공개)", 저장은 "나중에 다시 보기(비공개)"로 역할을 나눠요.

#### 프로필 확인
| 항목 | 내용 |
|---|---|
| 들어가는 곳 | 글 카드·글 상세·댓글의 작성자 아바타나 닉네임을 누르면 `/users/:nickname` |
| 보여 주는 정보 | 아바타, 닉네임, 한 줄 소개(최대 60자), 캠핑 스타일 태그(최대 3개, 예: `#오토캠핑` `#솔캠`), 가입일 |
| 활동 수 | 작성한 글 수, 댓글 수, 받은 좋아요 수 |
| 탭 | 작성한 글(카드 그리드) / 댓글(댓글 내용 + 원글 제목 링크) |
| 숨기는 정보 | 이메일, 저장한 글, 좋아요 누른 글 |
| 내 프로필 | 본인 프로필이면 "프로필 편집" 버튼이 보여요 |
| 프로필 편집 | 마이페이지에서 아바타 업로드(정사각형으로 자르기, 2MB 이하), 닉네임(2~20자, 중복 검사), 소개, 스타일 태그 |
| 아바타가 없을 때 | 닉네임 첫 글자 + 숲 초록 원형 기본 아바타 |
| 탈퇴한 회원 | 글은 남기되 작성자를 "탈퇴한 캠퍼"로 표시하고 프로필 링크 없음(2차에서 탈퇴 기능과 함께) |

### 카테고리 (6개)
캠핑퍼스트의 실제 게시판 분류에서 많이 쓰는 갈래만 골랐어요.

| 카테고리 | slug | 예시 글 |
|---|---|---|
| 캠핑장 후기 | `review` | "가평 ○○캠핑장 1박 후기" |
| 장비 이야기 | `gear` | 텐트·타프, 침낭·매트, 의자·테이블, 화기 |
| 캠핑 요리 | `recipe` | 레시피, 오늘의 메뉴 |
| 질문 있어요 | `qna` | 초보 질문, 날씨·캠핑장 질문 |
| 꿀팁 | `tip` | 정리법, 안전 수칙 |
| 자유 | `free` | 잡담, 캠핑 인증샷 |

### 태그 (고캠핑 태그 칩 참고)
- 스타일: `#오토캠핑` `#백패킹` `#차박` `#글램핑` `#미니멀`
- 입지: `#숲` `#계곡` `#바다` `#산` `#호수`
- 조건: `#반려견동반` `#아이와함께` `#솔캠` `#겨울캠핑`
- 글 작성 시 추천 태그를 칩으로 보여 주고, 직접 입력도 할 수 있어요(최대 5개).

---

## 3. 화면 구성 (IA)

```text
/                    홈
├── /posts           게시글 목록 (?category=review&tag=숲&sort=popular)
├── /posts/:id       게시글 상세
├── /write           글쓰기          🔒 로그인 필요
├── /posts/:id/edit  글 수정         🔒 작성자만
├── /login           로그인
├── /signup          회원가입
├── /users/:nickname 공개 프로필 (?tab=posts|comments)
├── /me              마이페이지      🔒 로그인 필요 (?tab=posts|comments|saved)
├── /me/edit         프로필 편집     🔒 로그인 필요
└── *                404
```

- GitHub Pages로 배포하므로 새로고침 404를 막기 위해 `HashRouter`를 써요(`deployment.md` 규칙).
- 🔒 화면에 비회원이 들어오면 `/login`으로 보내고, 로그인 후 원래 화면으로 돌아와요.

### 화면별 구성

**홈 `/`**
- 헤더: 로고, 카테고리 메뉴, 검색 아이콘, 로그인 버튼(로그인 후엔 프로필 아바타).
- 히어로: 숲 사진 위 세리프 카피와 "글쓰기" 버튼. 어나드처럼 **캠핑 스타일 3갈래 카드**(오토캠핑 / 백패킹 / 차박)를 두고, 누르면 해당 태그 목록으로 가요.
- 카테고리 바로가기: 6개 카테고리를 아이콘 카드로.
- 인기 태그 칩 한 줄.
- 최신 후기: 사진 카드 그리드(모두다의 "한글 제목 + 장소" 카드 방식).
- 최신 질문: 텍스트 리스트(제목, 댓글 수, 작성 시간).

**게시글 목록 `/posts`**
- 카테고리 탭, 정렬(최신순 / 인기순), 태그 필터 칩.
- 후기·요리처럼 사진이 중요한 카테고리는 카드 그리드, 질문·자유는 리스트형.
- 아래쪽 페이지 나눔.

**게시글 상세 `/posts/:id`**
- 카테고리 배지, 제목, 저장 버튼.
- 작성자 줄: 아바타 + 닉네임(누르면 공개 프로필), 작성일, 조회수.
- 사진 슬라이드, 본문, 태그 칩.
- 본문 아래 행동 줄: 좋아요(수), 댓글 수, 저장, 링크 복사. (작성자에게만) 수정·삭제 메뉴.
- 댓글 영역: 댓글 수와 정렬 토글 → 입력창 → 댓글 목록.
  - 댓글 한 개: 아바타, 닉네임(+작성자 배지), 시간(+수정됨), 내용, 좋아요, 답글, (본인만) 수정·삭제.
  - 답글은 들여쓰기해서 부모 댓글 아래에 보여 줘요.
- 비회원에게는 입력창 대신 "로그인하고 댓글 남기기" 안내.

**글쓰기 / 수정 `/write`**
- 카테고리 선택 → 제목 → 본문 → 사진 업로드(미리보기, 순서 변경, 삭제) → 태그 칩.
- 필수값 검사(카테고리, 제목 2~80자, 본문 10자 이상).
- 작성 중 나가려 하면 확인 안내.

**로그인 / 회원가입**
- 가운데 카드 하나. 이메일, 비밀번호(가입 시 닉네임, 비밀번호 확인).
- 오류 메시지를 입력칸 아래에 보여 줘요.

**공개 프로필 `/users/:nickname`**
- 위: 아바타(크게), 닉네임, 한 줄 소개, 캠핑 스타일 태그 칩, 가입일.
- 활동 수 3칸: 글 / 댓글 / 받은 좋아요.
- 탭: 작성한 글(카드 그리드, 페이지 나눔) / 댓글(내용 + 원글 제목 링크).
- 본인이면 "프로필 편집" 버튼. 없는 닉네임이면 "찾을 수 없는 캠퍼예요" 화면.

**마이페이지 `/me`**
- 공개 프로필과 같은 머리 영역 + "프로필 편집", "내 공개 프로필 보기" 버튼.
- 탭: 내 글 / 내 댓글 / **저장한 글**(본인만 보이는 탭, 자물쇠 아이콘).

**프로필 편집 `/me/edit`**
- 아바타 업로드·자르기·삭제, 닉네임(입력 중 중복 검사), 한 줄 소개(글자 수 표시), 스타일 태그 칩 선택.
- 저장 / 취소. 저장 후 마이페이지로 돌아가요.

### 플로팅 글쓰기 버튼
카보노미의 떠 있는 CTA처럼, 목록과 홈 오른쪽 아래에 주황 "글쓰기" 버튼을 둬요. 비회원이 누르면 로그인 화면으로 가요.

---

## 4. 사용자 흐름

```text
[비회원 방문] → 홈 → 글 읽기 → "글쓰기" 클릭
      → 로그인 화면 → (계정 없음) 회원가입 → 닉네임 설정
      → 원래 하려던 글쓰기 화면으로 복귀 → 작성 → 상세 화면으로 이동

[회원] → 상세 → 좋아요 / 댓글 → 마이페이지에서 내 활동 확인

[소통] 글 상세 → 댓글에 답글 → 답글 단 회원 닉네임 클릭
      → 공개 프로필에서 그 회원의 다른 글 보기 → 마음에 드는 글 좋아요

[저장] 목록에서 캠핑장 후기 카드의 북마크 클릭 → "저장했어요" 알림
      → 캠핑 가기 전 마이페이지 "저장한 글" 탭에서 다시 열기

[비회원] 좋아요 / 저장 / 답글 클릭 → 로그인 안내 → 로그인 후 같은 글로 복귀
```

---

## 5. 디자인 방향

레퍼런스 종합에서 정한 방향을 값으로 옮겼어요. 실제 구현 때 `src/theme.js`에 넣어요.

### 컬러 토큰

| 토큰 | 라이트 | 다크 | 근거 |
|---|---|---|---|
| `background.default` | `#FBF8F4` | `#1A1C17` | 모두다 `#FDF9F8`·`#F7F2EC` 사이 |
| `background.paper` | `#FFFFFF` | `#23261F` | |
| `primary.main` (숲 초록) | `#3E7A57` | `#7DBE95` | 고캠핑 `#488D64`를 조금 진하게 |
| `secondary.main` (모닥불 주황) | `#E2631F` | `#F28A4C` | Hipcamp `#EC5017`, 고캠핑 `#F38601` |
| `sand` (보조 면, 태그 칩) | `#EFE6D8` | `#3A352C` | 모두다 `#C9B89C`를 밝게 |
| `text.primary` | `#2E2B22` | `#F1EDE4` | Hipcamp `#33311F`, 고캠핑 `#342F2B` |
| `text.secondary` | `#6C675E` | `#B5AFA3` | 고캠핑 `#6C6763` |
| `divider` | `#E4DDD1` | `#3A3D35` | |

- 주황은 "글쓰기", "좋아요" 같은 핵심 행동에만 써요(카보노미의 CTA 한 색 원칙).
- 테마는 기존 프로젝트 규칙대로 OS의 라이트/다크 설정을 따라가요.

### 타이포그래피

| 용도 | 폰트 | 크기 / 굵기 |
|---|---|---|
| 본문, UI | Pretendard | 16px / 400, 보조 14px |
| 섹션 제목 | Pretendard | 24~32px / 700 |
| 감성 카피(히어로) | Nanum Myeongjo | 28~40px / 400~700 |
| 숫자, 영문 라벨 | Pretendard | 12~13px / 600, 자간 넓게 |

### 형태와 간격
- 카드 모서리 16px, 이미지 카드 20px, 버튼·태그 칩은 알약형(999px).
- 간격 기본 단위 8px(MUI `spacing`), 섹션 사이 64~96px.
- 최대 폭 1200px, 모바일 좌우 여백 16px.

### 움직임
- 카드·섹션 등장: 아래에서 16px 올라오며 페이드, 0.8초, `cubic-bezier(0.25, 1, 0.5, 1)` (모두다 참고, 시간은 조금 줄임).
- 버튼·링크 호버: 0.2초 색 변화.
- `prefers-reduced-motion`이면 애니메이션을 끄도록 해요.

### 레퍼런스에 없어서 직접 정한 값
- 다크 모드 색 전체(레퍼런스 6곳 모두 다크 모드가 없었어요).
- `primary.main` `#3E7A57`: 고캠핑 초록을 흰 배경 대비(WCAG AA 4.5:1 이상)에 맞게 진하게 조정한 값이에요. 구현 때 대비를 다시 확인해요.
- `divider`, `text.secondary` 다크 값, 간격 단위, 최대 폭 1200px.
- 서비스 가칭 "모닥불".

### 따라 하지 않을 것
- 고캠핑의 첫 화면 팝업 여러 장, 캠핑퍼스트의 너무 많은 게시판과 광고.
- 레퍼런스 사이트의 로고, 문구, 이미지는 쓰지 않아요. 사진은 직접 준비하거나 무료 이미지(출처 표기)를 써요.

---

## 6. 기술 구성

### 프론트엔드
- 기존 프로젝트 구성 그대로: React 19 + Vite + MUI, `react-router-dom`(`HashRouter`).
- 폴더(`code-structure.md` 규칙):

```text
src/
├── main.jsx            HashRouter, ThemeProvider, AuthProvider
├── App.jsx             라우트 정의
├── theme.js            위 컬러·타이포 토큰
├── lib/supabase.js     Supabase 클라이언트
├── hooks/              useAuth.js, usePosts.js, usePost.js, useComments.js,
│                       useLike.js, useBookmark.js, useProfile.js
├── pages/              HomePage, PostListPage, PostDetailPage, PostEditorPage,
│                       LoginPage, SignupPage, ProfilePage, MyPage, ProfileEditPage,
│                       NotFoundPage
└── components/         AppHeader, PostCard, PostListItem, CategoryTabs, TagChips,
                        CommentSection, CommentItem, CommentForm, LikeButton,
                        BookmarkButton, AuthorChip, UserAvatar, ProfileHeader,
                        ActivityStats, AvatarUploader, ImageUploader, LoginPrompt,
                        RequireAuth, WriteFab
```

- `useLike`, `useBookmark`는 낙관적 업데이트와 실패 시 되돌리기를 맡아요.
- `LoginPrompt`는 비회원이 좋아요·저장·댓글을 누를 때 띄우는 로그인 안내예요.
- `ProfileHeader`는 공개 프로필과 마이페이지가 함께 써요.

### 백엔드: Supabase
- **Auth**: 이메일 로그인. 2차에 소셜 로그인 추가.
- **Database**: Postgres + RLS(행 단위 보안).
- **Storage**: `post-images` 버킷과 `avatars` 버킷. 둘 다 공개 읽기이고, 로그인 회원이 `<user_id>/` 본인 폴더에만 올리고 지울 수 있어요.
- 키는 `.env`의 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`로 관리하고 저장소에 올리지 않아요.

### 데이터 테이블 초안

```sql
-- 회원 프로필 (auth.users와 1:1)
profiles (
  id          uuid primary key references auth.users on delete cascade,
  nickname    text unique not null check (char_length(nickname) between 2 and 20),
  avatar_url  text,
  bio         text check (char_length(bio) <= 60),
  camping_styles text[] default '{}' check (cardinality(camping_styles) <= 3),
  created_at  timestamptz default now()
)

-- 게시글
posts (
  id          bigint generated always as identity primary key,
  author_id   uuid not null references profiles(id) on delete cascade,
  category    text not null check (category in ('review','gear','recipe','qna','tip','free')),
  title       text not null check (char_length(title) between 2 and 80),
  content     text not null,
  image_urls  text[] default '{}',
  tags        text[] default '{}',
  view_count  int default 0,
  like_count  int default 0,
  comment_count int default 0,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
)

-- 댓글 (답글 포함)
comments (
  id          bigint generated always as identity primary key,
  post_id     bigint not null references posts(id) on delete cascade,
  parent_id   bigint references comments(id) on delete cascade,  -- null이면 댓글, 값이 있으면 답글
  author_id   uuid not null references profiles(id) on delete cascade,
  content     text not null check (char_length(content) between 1 and 1000),
  is_deleted  boolean default false,   -- 답글이 있는 댓글을 지우면 true로 남김
  like_count  int default 0,
  created_at  timestamptz default now(),
  updated_at  timestamptz              -- 값이 있으면 "(수정됨)"
)

-- 글 좋아요
post_likes (
  post_id     bigint references posts(id) on delete cascade,
  user_id     uuid references profiles(id) on delete cascade,
  created_at  timestamptz default now(),
  primary key (post_id, user_id)
)

-- 댓글 좋아요
comment_likes (
  comment_id  bigint references comments(id) on delete cascade,
  user_id     uuid references profiles(id) on delete cascade,
  created_at  timestamptz default now(),
  primary key (comment_id, user_id)
)

-- 저장(북마크)
bookmarks (
  post_id     bigint references posts(id) on delete cascade,
  user_id     uuid references profiles(id) on delete cascade,
  created_at  timestamptz default now(),
  primary key (user_id, post_id)
)
```

- 인덱스: `posts(category, created_at desc)`, `posts(author_id, created_at desc)`, `posts using gin(tags)`, `comments(post_id, parent_id, created_at)`, `comments(author_id, created_at desc)`, `bookmarks(user_id, created_at desc)`.
- 트리거로 갱신하는 숫자: `posts.like_count`, `posts.comment_count`, `comments.like_count`. 조회수는 RPC 함수로 올려요.
- 답글 깊이 제한: `parent_id`가 가리키는 댓글의 `parent_id`가 null인지 트리거로 확인해요(1단계까지만).
- 댓글 삭제: 답글이 있으면 RPC가 `is_deleted = true`, `content = ''`로 바꾸고, 없으면 행을 지워요.
- 공개 프로필 활동 수: `profile_stats` 뷰(글 수, 삭제되지 않은 댓글 수, 받은 좋아요 합계)로 한 번에 읽어요.
- 가입하면 트리거로 `profiles` 행을 만들어요.
- 탈퇴 기능(2차)을 넣을 때 `posts.author_id`를 `on delete set null`로 바꿔 글을 남기고 "탈퇴한 캠퍼"로 보여 줘요.

### RLS 정책 요약

| 테이블 | 읽기 | 쓰기 | 수정 / 삭제 |
|---|---|---|---|
| `profiles` | 누구나 | 트리거만 | 본인 |
| `posts` | 누구나 | 로그인 회원(`author_id = auth.uid()`) | 작성자 |
| `comments` | 누구나 | 로그인 회원 | 작성자(수정, 삭제) |
| `post_likes` | 누구나 | 로그인 회원 본인 | 본인(취소) |
| `comment_likes` | 누구나 | 로그인 회원 본인 | 본인(취소) |
| `bookmarks` | **본인만** | 로그인 회원 본인 | 본인(취소) |
| `profile_stats` (뷰) | 누구나 | - | - |

- `profiles`는 공개 열(닉네임, 아바타, 소개, 스타일, 가입일)만 있어서 누구나 읽어도 돼요. 이메일은 `auth.users`에만 있어요.
- 다른 사람이 어떤 글을 저장했는지는 RLS로 막혀서 알 수 없어요.

---

## 7. 개발 단계

| 단계 | 작업 | 완료 기준 |
|---|---|---|
| 0. 준비 | Supabase 프로젝트, 테이블, RLS, 버킷 생성. `theme.js` 토큰 반영 | 마이그레이션 적용, 보안 advisor 경고 없음 |
| 1. 인증 | 회원가입, 로그인, 로그아웃, `RequireAuth`, 헤더 상태 | 가입 → 로그인 → 보호 화면 접근 확인 |
| 2. 게시글 | 목록, 상세, 작성, 수정, 삭제, 사진 업로드 | 남의 글 수정이 RLS로 막히는지 확인 |
| 3. 댓글 | 댓글·답글 작성, 수정, 삭제(삭제된 댓글 처리), 정렬, 작성자 배지 | 답글의 답글이 1단계로 붙는지, 남의 댓글 수정이 막히는지 확인 |
| 4. 좋아요·저장 | 글·댓글 좋아요, 저장, 조회수, 비회원 로그인 안내 | 숫자가 맞게 바뀌는지, 실패 시 되돌아가는지, 남의 저장 목록이 안 보이는지 확인 |
| 5. 프로필 | 공개 프로필, 활동 수, 프로필 편집, 아바타 업로드 | 작성자 클릭 → 프로필 이동, 이메일이 노출되지 않는지 확인 |
| 6. 탐색 | 카테고리 탭, 태그 필터, 검색, 정렬, 페이지 나눔 | URL 쿼리로 같은 화면이 다시 열리는지 확인 |
| 7. 홈·마이페이지 | 홈 섹션, 마이페이지 탭(내 글, 내 댓글, 저장한 글) | 모바일(360px)과 데스크톱 레이아웃 확인 |
| 8. 마무리 | 접근성(키보드, alt), 다크 모드, 등장 애니메이션 | `npm run lint`, `npm run build` 통과 |
| 9. 배포 | GitHub Pages 배포(승인 후) | 배포 URL에서 로그인·글쓰기 동작 확인 |

---

## 8. 정해야 할 것

- 서비스 이름(가칭 "모닥불").
- 지금 작업 중인 `cloud-storage` 화면과 같은 저장소에 만들지, 새 프로젝트로 분리할지.
- 사용할 Supabase 프로젝트(기존 프로젝트에 테이블 추가 / 새 프로젝트).
- 히어로와 카드에 쓸 사진 출처.
- 프로필 주소를 닉네임(`/users/:nickname`)으로 할지, 바뀌지 않는 ID로 할지. 닉네임을 바꾸면 예전 주소가 끊겨요.
- 팔로우·알림을 MVP에 넣을지(현재는 2차).
