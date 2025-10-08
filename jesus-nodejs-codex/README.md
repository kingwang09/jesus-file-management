# Jesus Node.js Codex

Node.js 기반 초기 프로젝트 구성입니다. 간단한 HTTP 서버와 기본 개발 도구가 포함되어 있습니다.

## 요구 사항

- Node.js 20 이상 (권장)
- npm (또는 호환되는 패키지 매니저)

## 설치

```sh
npm install
```

## 스크립트

- `npm run start` : 프로덕션 모드로 서버 실행
- `npm run dev` : 개발 모드로 파일 변경 감지하며 실행 (`NODE_ENV=development`)
- `npm run lint` : ESLint 검사 실행
- `npm test` : Node.js 내장 테스트 러너 실행

## 프로젝트 구조

```
.
├── package.json
├── src
│   └── index.js
├── .eslintrc.json
├── .gitignore
└── README.md
```

## 다음 단계 제안

1. 필요한 라이브러리를 설치하고, 서비스 요구사항에 맞는 모듈을 추가하세요.
2. `src` 디렉터리에 실제 도메인 로직과 라우팅 등을 구성하세요.
3. ESLint 규칙을 팀 컨벤션에 맞게 조정하고, 필요하다면 Prettier 등 추가 도구를 설정하세요.
