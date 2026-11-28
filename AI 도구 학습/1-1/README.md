# 1-1 AI Agent에게 일 제대로 시키는 법 — 결과물

프로젝트명: **오늘의 피드** (페르소나 이름: 하루)
과업: **홍보 메모를 넣으면 인스타그램 홍보 게시글 초안(본문 + 해시태그)을 만드는 일**
비교 모델: Claude · ChatGPT · Gemini

미션 설명: [1-1.md](1-1.md)

## 문서 순서

1. [docs/model-comparison.md](docs/model-comparison.md) — 같은 과업 프롬프트를 모델 3종에 넣고 기준 4개로 비교해 하나를 고른 보고서
2. [docs/system-design.md](docs/system-design.md) — 과업 정의, 페르소나 '하루', 시스템 프롬프트, Few-shot 예시, 입력 템플릿, 검증 질문, v1→v2 개선 이력
3. [docs/run-log.md](docs/run-log.md) — 선정 모델과 나눈 10턴 이상 대화 원문, 환각·문맥 끊김 표시, 작업 기록
4. [docs/unresolved.md](docs/unresolved.md) — 프롬프트를 고쳐도 해결하지 못한 과업과 막힌 이유
5. [docs/interview-notes.md](docs/interview-notes.md) — (참고) 무료 모델, 정책 변경, 문맥 끊김, 작업 단위에 대한 생각 정리

평가 대조표: [review.html](review.html) (평가 문항별로 근거 문서를 나란히 보는 페이지. 내려받아 브라우저로 열기)

프롬프트 원문 파일: [prompts/](prompts/) (시스템 프롬프트 v1·v2 전문, 테스트 메시지)

## 진행 체크리스트

- [x] model-comparison.md: 세 모델에 공통 프롬프트 실행 → 결과 원문·버전·시점 기록 → 점수와 근거 → 선정 결론
- [x] system-design.md 6장: 선정 모델에 Zero-shot 먼저 실행 → Few-shot과 비교 기록, 단계적 추론 유도 여부
- [x] run-log.md: 시스템 프롬프트 v1 적용 후 10턴 이상 대화(조건 변경·같은 입력 반복 포함) → 원문 붙여넣기
- [x] system-design.md 8장: 검증 질문 6개 Pass/Fail 판정
- [x] run-log.md: 환각·문맥 끊김 지점 표시
- [x] system-design.md 9장: 프롬프트 v2 작성, 고친 이유, 다시 실행한 결과
- [x] unresolved.md: 막힌 과업 2건 이상
- [x] 작업 기록 갱신, 키·비밀번호·이메일이 문서에 없는지 확인

## 보너스 (선택)

- [ ] 시스템 프롬프트를 Claude 프로젝트 / ChatGPT GPTs / Gemini Gem으로 배포하고, 배포 화면과 다시 불러 쓴 결과 캡처
- [ ] 로그의 AI 응답 하나를 이미지 생성 AI에 넣어 인스타그램 이미지 만들기
- [ ] Google Apps Script에서 입력 템플릿을 LLM API로 호출 (키 값은 적지 않고 발급·입력 절차만 기록)
