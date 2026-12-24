# Portfolio (`jangseunghyeok.github.io`)

React + Vite + TypeScript + Tailwind CSS 기반의 모바일 앱 개발자 포트폴리오 템플릿입니다.

## 주요 특징
- **데이터 단일 관리**: `src/data/portfolio.ts` 파일만 수정하면 전체 화면에 자동 반영됩니다.
- **앱 개발자 특화 섹션**: Hero & 핵심 지표 · 개발 철학 · 출시 앱(Published Apps) · 경력 & 프로젝트(고유 앵커 `#project-1`) · 기술 심화/트러블슈팅(Problem-Analysis-Solution-Result) · 스킬 · 연락처
- **모션 및 다크모드 지원**: 스크롤 리빌, 숫자 카운트업, 슬라이딩 내비게이션, 부드러운 아코디언, 라이트/다크 테마 전환
- **GitHub Pages 자동 배포**: `main` 브랜치 push 시 `.github/workflows/deploy.yml`이 자동 빌드 및 배포합니다.

## 로컬 실행
```bash
npm install
npm run dev
```

## 빌드 확인
```bash
npm run build
npm run preview
```

## GitHub Pages 최초 1회 설정
1. GitHub 저장소 **Settings** → **Pages** 이동
2. **Build and deployment** → **Source**를 `GitHub Actions`로 변경
3. `main` 브랜치에 push하면 `https://jangseunghyeok.github.io/`에 자동 배포됩니다.
