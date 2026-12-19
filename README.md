# 방과 후: 마지막 종 V5.8 — 로컬 개발판

배포 소스 a8cb81bd7d83f9af220326d80dfa956eba7951b2에서 게임 규칙을 유지하고 파일을 분리한 독립 사본입니다. 원격 저장소, 인증 정보, 개인 저장 데이터는 포함하지 않습니다.

## 실행
이 폴더를 Codex에서 프로젝트로 엽니다. Python 3이 있으면 이 폴더에서 다음 중 하나를 실행합니다.

- macOS / Linux `python3 -m http.server 8000 --bind 127.0.0.1 --directory web`
- Windows `py -3 -m http.server 8000 --bind 127.0.0.1 --directory web`

브라우저에서 http://127.0.0.1:8000/ 을 엽니다. 종료는 Ctrl+C입니다. 단순 확인은 web/index.html을 브라우저로 열어도 됩니다. 저장을 위해 같은 브라우저와 주소, 포트를 유지하세요. 기존 사이트 저장은 자동으로 옮겨지지 않습니다.

## 구조
- web/index.html — HTML 진입점
- web/style.css — 가로 16:9 화면과 대화창, 선택지
- web/art.js — 그림 경로. game.js보다 먼저 로드합니다.
- web/backgrounds, web/portraits, web/mystery-cover.png — 배경, 24명 초상, 표지
- web/game.js — 상태 S, 역할 배정 start, 단서 newCase, 토론 newTopic, 조사 interview, 증거 presentEvidence, 투표 cast, 밤 nightResolve, 승패 checkWin, 화면 stage와 showOverlay
- tests — Node.js 내장 모듈을 쓰는 모의 DOM 진행 테스트. 실제 화면·소리·터치 검증은 별도입니다.

## 확인과 배포
Node.js 18 이상에서 프로젝트 루트에서 `node tests/play.mjs`와 `node tests/skip.mjs`를 실행합니다. 별도 패키지 설치나 빌드는 없습니다. 웹에 올릴 때는 web 폴더 안의 파일 전체를 정적 호스팅 루트에 올립니다. 기존 사이트에는 자동 반영되지 않습니다.
