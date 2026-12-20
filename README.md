# 방과 후: 마지막 종 V5.8 — 로컬 개발판

배포 소스 a8cb81bd7d83f9af220326d80dfa956eba7951b2에서 게임 규칙을 유지하고 파일을 분리한 독립 사본입니다. 원격 저장소, 인증 정보, 개인 저장 데이터는 포함하지 않습니다.

## 실행
이 폴더를 Codex에서 프로젝트로 엽니다. Python 3이 있으면 이 폴더에서 다음 중 하나를 실행합니다.

- macOS / Linux `python3 -m http.server 8000 --bind 127.0.0.1 --directory web`
- Windows `py -3 -m http.server 8000 --bind 127.0.0.1 --directory web`

브라우저에서 http://127.0.0.1:8000/ 을 엽니다. 종료는 Ctrl+C입니다. 단순 확인은 web/index.html을 브라우저로 열어도 됩니다. 저장을 위해 같은 브라우저와 주소, 포트를 유지하세요. 기존 사이트 저장은 자동으로 옮겨지지 않습니다.

음성 ID가 있는 학생과 내레이션의 상황별 대사는 서버가 Fish Audio로 문장 전체를 합성합니다. 기다리는 동안 대사창에는 `…`가 표시되고 재생이 시작되면 본문이 나옵니다. 미리 준비한 고정 대사 MP3와 합성 오류 때 재생할 MP3는 `./gen-voice --sync`로 갱신합니다.

로컬에서 API 더빙을 켜려면 `api.key`에 Fish Audio 키를 설정한 뒤 다음 명령을 실행하고 http://127.0.0.1:8010/ 에서 더빙을 켭니다.

```bash
set -a
source ./api.key
set +a
node voice-trial.js
```

로컬 서버는 Fish Audio에서 첫 음성 바이트를 받은 시간, MP3 전체를 받은 시간, 입력 바이트 수를 출력합니다. API 요청이나 재생이 실패하면 기존 더빙을 재생합니다. 8010번 포트의 저장은 8000번 포트의 저장과 별개입니다.

### Cloudflare 배포

**Workers 프로젝트**는 루트의 `wrangler.toml`을 사용합니다. 설정의 `name`을 기존 Worker 이름에 맞춘 뒤 프로젝트 루트에서 `npx wrangler deploy`를 실행합니다. Git 연동 Workers Builds에서도 루트 디렉터리는 저장소 루트, 배포 명령은 `npx wrangler deploy`로 설정합니다. 첫 코드 배포가 끝나면 해당 Worker의 **Settings → Variables and Secrets**에서 `FISH_AUDIO_API_KEY`를 **Secret**으로 추가하고 **Deploy**를 누릅니다. [Workers 정적 파일 설정](https://developers.cloudflare.com/workers/static-assets/binding/) · [Workers 비밀 변수](https://developers.cloudflare.com/workers/configuration/secrets/)

**Pages 프로젝트**는 루트의 `functions/`와 정적 출력 폴더 `web/`를 함께 사용합니다. Git 연동을 사용하거나 프로젝트 루트에서 `npx wrangler pages deploy web`를 실행합니다. Pages 설정의 **Variables and Secrets**에서 `FISH_AUDIO_API_KEY`를 **Secret**으로 추가하고 다시 배포합니다. [Pages Functions 배포](https://developers.cloudflare.com/pages/functions/get-started/#deploy-your-function) · [Pages 비밀 변수](https://developers.cloudflare.com/pages/functions/bindings/#secrets)

공개 사이트에서 API 더빙을 켤 때는 비용을 제어할 수 있도록 Cloudflare에서 `/api/voice`의 요청 제한을 설정합니다.

## 구조
- web/index.html — HTML 진입점
- web/style.css — 가로 16:9 화면과 대화창, 선택지
- web/art.js — 그림 경로. game.js보다 먼저 로드합니다.
- web/backgrounds, web/portraits, web/mystery-cover.png — 배경, 24명 초상, 표지
- web/game.js — 상태 S, 역할 배정 start, 단서 newCase, 토론 newTopic, 조사 interview, 증거 presentEvidence, 투표 cast, 밤 nightResolve, 승패 checkWin, 화면 stage와 showOverlay
- tests — Node.js 내장 모듈을 쓰는 모의 DOM 진행 테스트. 실제 화면·소리·터치 검증은 별도입니다.

## 확인과 배포
Node.js 18 이상에서 프로젝트 루트에서 `node tests/play.mjs`와 `node tests/skip.mjs`를 실행합니다. 정적 호스팅은 `web/`을 출력 폴더로 사용합니다. API 더빙을 배포할 때는 위의 Cloudflare 배포 절차를 따릅니다.
