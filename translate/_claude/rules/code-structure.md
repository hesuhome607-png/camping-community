# 코드 구조 규칙

이 프로젝트에서 웹 앱을 개발할 때 다음 규칙을 따릅니다.

## 현재 설정에서 가져온 규칙

- JavaScript(`.jsx`, `.js`)와 ES 모듈을 사용합니다. 패키지 관리자는 npm만 사용합니다.
- `vite.config.js`에 경로 별칭이 없으므로 상대 경로로 import합니다.
- Hook 규칙을 지킵니다. 컴포넌트 파일에서는 컴포넌트만 export하며, 상수 export는 허용됩니다(`.oxlintrc.json`).
- 공통 값은 `src/theme.js`에서 관리합니다. 스타일은 theme 값과 `sx`를 우선 사용하고, 색상을 하드코딩하지 않습니다.
- `ThemeProvider`와 `CssBaseline`은 `src/main.jsx`에만 둡니다.
- 라우터는 `src/main.jsx`에, 라우트 정의는 `src/App.jsx`에 둡니다.
- 코드를 변경한 후 `npm run lint`와 `npm run build`를 실행해 둘 다 통과하는지 확인합니다.

## 폴더 구조

폴더는 필요할 때만 만듭니다.

```text
src/
├── main.jsx      진입점, Provider
├── App.jsx       라우트 정의
├── theme.js      공통 MUI 테마
├── pages/        라우트 단위 화면
├── components/   재사용 컴포넌트
├── hooks/        커스텀 Hook (useXxx.js)
└── assets/       이미지 등 정적 자원
```

## 작성 규칙

- 컴포넌트는 함수형으로 작성하고, 파일 하나에 주요 컴포넌트 하나를 둡니다. 파일명은 `PascalCase.jsx`로 합니다.
- 세미콜론 없이 작은따옴표를 쓰는 기존 코드 스타일을 따릅니다.
- MUI 컴포넌트는 `@mui/material/Button`처럼 경로로 import합니다.
- 시맨틱 태그, 키보드 조작, 이미지 `alt` 텍스트, 반응형 레이아웃을 지킵니다.
