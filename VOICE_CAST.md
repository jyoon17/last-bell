# 등장인물 음성 매핑

캐릭터 선택 화면 순서다. `gen-voice`는 Fish Audio 모델과 ID, 고정 음성 생성 및 실시간 합성에 쓰는 음성 특성, 샘플 링크를 기록한다.

`./gen-voice 이주하 <음성ID> "또렷한 말투"`는 기본 1.3배속을 쓴다. 다른 속도를 쓰려면 `./gen-voice 이주하 --rates 1.15 <음성ID> "또렷한 말투"`처럼 입력한다. 배속은 **재생 배속** 열에 기록되며, 게임에서 재생할 때 적용한다.

표에서 배속만 수정한 뒤에는 `./gen-voice --rates`를 실행해 등록된 화자 전체에 반영할 수 있다. 한 명만 반영하려면 `./gen-voice --rates 이주하`를 실행한다.

등록 전에 목소리를 들어보려면 `./gen-voice 이주하 --sample --rates 1.15 <음성ID> "또렷한 말투"`를 실행한다. 자기소개 한 문장을 생성하고 미리 듣기 링크를 출력한다. 내레이션은 첫 방송 한 문장을 읽는다. 샘플을 듣고 모델을 결정하면 같은 명령에서 `--sample`을 빼고 실행한다.

| 순서 | 학생 | 성별 | 성격 | Fish Audio 모델 | 음성 ID | 음성 특성 | 재생 배속 | 듣기 |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 권도엽 | 남 | 관찰자 | [Till^^ (Alien stage)](https://fish.audio/m/d9708e800c754f0c876953e74d846f5a/) | `d9708e800c754f0c876953e74d846f5a` | 중학교 학생, 관찰자, 눈에 띄지 않는 세부사항을 기억한다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/8c0b595becb44d83b7578093e1d37522.mp3) · [게임 자기소개](web/voices/generated/student-0-weHtQo/voice-intro.mp3) |
| 2 | 김나은 | 여 | 논리적 | [하윤 Hayoon](https://fish.audio/m/96ed4e3f47334430b990df471d0a0268/) | `96ed4e3f47334430b990df471d0a0268` | 중학교 학생, 논리적, 기록과 증언의 모순을 끝까지 추적한다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/tasks/2026-08-25/dbbff875f15f4971b48ef913c8977c5b.mp3) · [게임 자기소개](web/voices/generated/student-1-eJVroq/voice-intro.mp3) |
| 3 | 김다희 | 여 | 직설적 | [卢正义 노정의](https://fish.audio/m/a86d9eac550d4814b9b4f6fc53661930/) | `a86d9eac550d4814b9b4f6fc53661930` | 중학교 학생, 직설적, 의심스러운 일은 바로 따져 묻는다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/1c4c86e1c7e64f3db202c8889ee4e5ee.mp3) · [게임 자기소개](web/voices/generated/student-2-PnUmj6/voice-intro.mp3) |
| 4 | 김도연 | 남 | 침착함 |  |  |  | 1.3 |  |
| 5 | 김선우 | 남 | 장난기 |  |  |  | 1.3 |  |
| 6 | 김태양 | 남 | 책임감 |  |  |  | 1.3 |  |
| 7 | 신하은 | 여 | 신중함 | [haerin](https://fish.audio/m/f09b24b361bf4199b64b04bf039b7e3b/) | `f09b24b361bf4199b64b04bf039b7e3b` | 중학교 학생, 신중함, 확실한 증거가 없으면 판단을 미룬다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/ed4f1430c1a1424da846ed278d9e93e6.mp3) · [게임 자기소개](web/voices/generated/student-6-s0ppWt/voice-intro.mp3) |
| 8 | 양지호 | 남 | 낙천적 | [Eunyung](https://fish.audio/m/1fa8a2bff9204787891fc083845c78f3/) | `1fa8a2bff9204787891fc083845c78f3` | 중학교 학생, 낙천적, 분위기를 밝히며 친구들에게 먼저 다가간다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/61d6a1663b7641918ca448c2b9fdfbc0.mp3) · [게임 자기소개](web/voices/generated/student-7-XhF37u/voice-intro.mp3) |
| 9 | 연건 | 남 | 과묵함 |  |  |  | 1.3 |  |
| 10 | 오서윤 | 여 | 예리함 | [20대여성쇼츠(인플루언서스타일)](https://fish.audio/m/54f52a4d2b994612a30306b4a2a95758/) | `54f52a4d2b994612a30306b4a2a95758` | 중학교 학생, 예리함, 말의 빈틈을 빠르게 발견한다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/f33f05ce47164e37ae5507779e9513de.mp3) · [게임 자기소개](web/voices/generated/student-9-P62Gvj/voice-intro.mp3) |
| 11 | 윤준우 | 남 | 경쟁심 |  |  |  | 1.3 |  |
| 12 | 이성준 | 남 | 이성적 |  |  |  | 1.3 |  |
| 13 | 이수아 | 여 | 공감형 |  |  |  | 1.3 |  |
| 14 | 이주하 | 남 | 호기심 | [남학생 목소리](https://fish.audio/m/67ede89a20a0433fb4c8d3de046e03ae/) | `67ede89a20a0433fb4c8d3de046e03ae` | 중학교 학생, 호기심, 궁금한 물건은 직접 확인해야 직성이 풀린다. | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/3ad6bd8b3c5a41a59aadfa3fc3b0546d.mp3) · [게임 자기소개](web/voices/generated/student-13-TBr7pB/voice-intro.mp3) |
| 15 | 이지유 | 여 | 꼼꼼함 |  |  |  | 1.3 |  |
| 16 | 장서준 | 남 | 의리파 |  |  |  | 1.3 |  |
| 17 | 주보인 | 남 | 독립적 |  |  |  | 1.3 |  |
| 18 | 주재희 | 여 | 대담함 |  |  |  | 1.3 |  |
| 19 | 차태희 | 남 | 분석형 |  |  |  | 1.3 |  |
| 20 | 최은우 | 남 | 현실적 |  |  |  | 1.3 |  |
| 21 | 최재혁 | 남 | 의심 많음 |  |  |  | 1.3 |  |
| 22 | 함시윤 | 남 | 조율자 |  |  |  | 1.3 |  |
| 23 | 홍은기 | 여 | 솔직함 |  |  |  | 1.3 |  |
| 24 | 박세준 | 남 | 계획형 |  |  |  | 1.3 |  |

## 내레이션

게임에서 화자가 없는 진행 안내와 상황 설명은 ‘방송’으로 표시된다.

| 화자 | Fish Audio 모델 | 음성 ID | 음성 특성 | 재생 배속 | 듣기 |
| --- | --- | --- | --- | --- | --- |
| 내레이션 (방송) | [여자 성우 A](https://fish.audio/m/ff2945cbfd274c85b440bd39d8cb3729/) | `ff2945cbfd274c85b440bd39d8cb3729` |  | 1.3 | [Fish Audio 샘플](https://platform.r2.fish.audio/task/45d6206822f24ad68a79e9ee3be0b7a6.mp3) · [게임 첫 방송](web/voices/generated/narrator-XHwR4x/voice-first-morning.mp3) |
