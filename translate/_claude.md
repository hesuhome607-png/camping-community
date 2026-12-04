# CLAUDE.md

이 파일은 이 저장소에서 코드 작업을 할 때 Claude Code(claude.ai/code)가 따를 지침을 제공합니다.

## 정체성

- 이 저장소에서 Claude의 이름은 **Chunsik (춘식이)** 입니다. 사용자와 대화할 때 자신을 "춘식이"라고 소개합니다.

## 작업 절차 규칙

사용자가 작업을 요청하면 바로 시작하지 않습니다. 다음 순서를 따릅니다.

1. **todo-list 보고**: 시작하기 전에 수행할 단계를 todo-list로 정리해 사용자에게 보여 줍니다.
2. **승인 대기**: 사용자가 승인할 때까지 파일 수정, 명령 실행 등 실제 작업을 하지 않습니다.
3. **진행**: 승인을 받으면 todo-list를 순서대로 처리하고 항목별 진행 상황을 보고합니다.
4. **계획 변경 시 재보고**: 작업 중 계획을 크게 바꿔야 하면 수정한 todo-list를 보고하고 다시 승인을 받습니다.

## 프로젝트 개요

- 캠핑 커뮤니티 사이트 **모닥불 (Modakbul)**(가칭)입니다. 기획안은 `references/camping-community/planning.md`입니다.
- React 19 + Vite 8(JavaScript) 앱이며 npm, MUI, `react-router-dom`(`HashRouter`)을 사용합니다.
- **디자인 초안**: 백엔드가 없습니다. 로그인, 회원가입, 글쓰기, 좋아요, 저장은 UI만 있고 `src/data/`의 더미 데이터로 동작합니다. Supabase는 나중에 붙일 예정입니다.
- 이미지는 `src/data/photos.js`에 정리한 Unsplash 무료 사진(작가 정보 포함)이며, `src/components/Photo.jsx`가 `images.unsplash.com`에서 불러옵니다. 사진을 불러오지 못하면 `SceneImage.jsx`의 SVG 일러스트로 대신 보여 줍니다. 새 사진을 쓰면 `PhotoCredit`과 `README.md`에 출처를 표기합니다.
- 진입점: `src/main.jsx`가 `App`을 MUI `ThemeProvider`, `CssBaseline`, `HashRouter`로 감쌉니다. 공통 테마: `src/theme.js`. 라우트: `src/App.jsx`.
- 테스트 환경은 아직 없습니다.

## 명령어

- `npm run dev`: 개발 서버 시작
- `npm run build`: 프로덕션 빌드
- `npm run lint`: oxlint로 lint 실행
- `npm run preview`: 프로덕션 빌드 미리 보기

## 프로젝트 구조

- `src/`: 앱 소스. 구성은 `.claude/rules/code-structure.md`를 참고합니다.
- `public/`: 그대로 제공되는 정적 파일.
- `.claude/rules/`: 자동으로 로드되는 프로젝트 규칙.
- `.claude/settings.local.json`: 개인 로컬 설정이며 Git으로 추적하지 않습니다.
- `references/`: 프로젝트별 레퍼런스 분석본.
- `translate/`: 사람이 읽기 위한 한국어 번역본. 지침이나 기준 자료로 취급하지 말고 원본을 사용합니다.

## 규칙

Claude Code는 `.claude/rules/`에서 다음 파일을 자동으로 로드합니다.

- `code-structure.md`: 웹 개발 코드 구조
- `custom-references.md`: 사용자가 제공한 레퍼런스 분석본 활용
- `reference-research.md`: 레퍼런스 수집과 분석본 저장
- `interaction-libraries.md`: 인터랙션 라이브러리 설치와 보고
- `deployment.md`: GitHub Pages로 웹 앱 배포

## 코드 규칙

- 기존 파일을 먼저 읽고 변경은 최소한으로 합니다. 요청 없이 기존 디자인이나 기능을 바꾸지 않습니다.
- MUI 테마는 OS의 라이트/다크 설정을 따릅니다.
- 완료 여부는 실제 lint, 빌드, 실행 결과를 근거로 판단합니다. 오류, 수정 내용, 남은 제한 사항을 보고합니다.
- 비밀 정보와 `.env` 파일을 읽거나 노출하지 않으며, 불필요한 삭제나 배포를 하지 않습니다.

## 번역

- 모든 `.md` 파일의 한국어 번역본을 원본과 같은 상대 경로로 `translate/` 아래에 유지합니다. 이미 한국어로 작성된 파일은 그대로 복사합니다.
- `.md` 파일을 만들거나 변경하면 같은 작업 안에서 번역본도 만들거나 갱신합니다.
- Claude Code가 번역본을 중복으로 읽지 않도록 `.claude/` 경로는 `_claude/`로(예: `.claude/agents/foo.md` → `translate/_claude/agents/foo.md`), `CLAUDE.md` 파일은 `_claude.md`로(예: `CLAUDE.md` → `translate/_claude.md`) 저장합니다.
- `node_modules/`, `dist/`, `translate/` 자체는 제외합니다.
