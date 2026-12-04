# 배포 규칙

GitHub Pages로 웹 앱을 배포할 때 다음 규칙을 따릅니다.

## 1. 승인 요청

- 코드 작성이 끝나고 `npm run lint`와 `npm run build`가 통과하면 배포 안내 메시지를 띄우고 사용자에게 승인을 요청합니다.
- 안내 메시지에는 만들 레포지터리 이름, 공개 범위(public), 배포 방식(GitHub Pages), 예상 URL(`https://<user>.github.io/<repo>/`)을 포함합니다.
- 레포지터리 이름은 프로젝트 이름을 소문자 kebab-case로 정하고, `gh repo view`로 이미 쓰이는 이름이 아닌지 확인합니다.
- 사용자가 승인하기 전에는 레포지터리 생성, push, 배포를 하지 않습니다.

## 2. 승인 후 배포

- `gh` CLI로 프로젝트마다 별도의 public 레포지터리를 만들고 코드를 push합니다.
- push하기 전에 `.env` 파일과 비밀 정보가 커밋에 포함되지 않았는지 확인합니다.
- `vite.config.js`의 `base`를 `/<repo>/`로 설정합니다. 설정하지 않으면 배포된 페이지가 빈 화면으로 열립니다.
- `react-router-dom` 라우트를 사용하면 `HashRouter`나 `404.html` 대체 페이지로 새로고침 시 404 오류를 막습니다.
- GitHub Actions 워크플로(`.github/workflows/deploy.yml`)로 `dist/`를 배포하고, Pages 소스를 GitHub Actions로 설정합니다.

## 3. 링크 제공

- 배포가 끝나면 페이지가 실제로 열리는지 확인한 뒤, 사용자가 직접 열어볼 수 있도록 배포 URL을 제공합니다.
- 레포지터리 URL도 함께 안내합니다. 배포에 실패하면 오류와 수정 내용을 보고합니다.
