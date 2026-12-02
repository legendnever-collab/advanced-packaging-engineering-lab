# M1 검증 · 2026-11-30

로컬 Branch는 m1/pcb-hdi-fcbga, 출발점은 r0-review (a077ba89fa22d74621caa0dcd89d231775bed9a4)이다. Public 원격에는 로컬 작업 결과를 게시하지 않았다.

| 이번에 다시 실행한 항목 | R0 | M1 |
|---|---|---|
| TypeScript, Knowledge 검사, Production build | 통과 | 통과 |
| 기존 Thermal model 시험 | 6 통과 | 6 통과 |
| 기존 Chromium Browser suite, 1440/390/360 px | 146/152/152 통과 | 146/152/152 통과 |
| Standalone SHA-256 | 9fafeba75b4804fa4f5b8e6e90538991b05430509250fa9ae0e96c01e28553e6 | ea1df6ce0f5fbc88182330723f580ea0c234db6dfb7e732fe43383b736f81de5 |
| M1 전용 상호작용 | 해당 없음 | 세 Viewport 통과 |

R0 HTML은 기존 보고서와 일치했다. M1 HTML은 두 번 빌드해 동일 Hash를 확인했다. Node 24, Chromium headless 158에서 수행했다. 기존 Browser suite가 검사한 범위는 M0 네 Architecture, Glass flow 여섯 단면, Lesson·Failure·Decision 경로, Calculator, Glossary, Reference, History navigation이다.

**M1 수락 과제.** Package Architecture에서 실습 진입, PTH와 Blind 각각의 정답·오답·단면 직접 클릭, 6개 단계의 Before/After 이미지, 두 Witness 조합과 Finished-chain 대조, 서술 입력, V0 14개 State decode, 좁은 화면 Overflow 및 JS 오류를 검사했다. 재실행은 Python Playwright 설치 후 `python tests/build-up-browser.py`로 한다. 로컬 Chromium 경로는 CHROMIUM으로 지정할 수 있다.

**기술 근거.** M1 Brief가 지정한 교재 범위는 [기존 본문 조사 기록](REFERENCE_INVENTORY.md)과 대조했다. 이번 실행에서는 원본 교재를 다시 열람하지 않았다. [IPC Microvia Reliability 연구](https://www.electronics.org/system/files/technical_resource/E30%26S02-6.pdf)의 관찰 위치와 [HDI 무전해 Cu 연구](https://doi.org/10.1186/s40712-025-00374-w)의 도금층 논의를 확인했다. 두 Witness 조합, 기판 Layer 번호와 형상은 교육 예시다. 공개 Recipe, 정량 공정창, Failure probability를 산출하지 않는다.

**한계.** Mobile은 Chromium viewport로 검증했다. Android/iOS 실기기, Safari, 독립 Packaging 전문가의 물리 검토와 사용자의 자유서술 수락 평가는 남아 있다. 판독 결과는 선택한 위치·단면·검출 한계에 한정한다. 서술 입력은 현재 화면에서만 유지한다.

**M2 실행 지시문.** 사용자 검토가 끝난 M1 기준에서 RDL·SAP·mSAP 실습을 분기한다. Resist opening, 도금 직후, Seed etch 후의 같은 위치에서 CD를 비교한다. Short/Open에 대해 Lithography·Plating·Etch 중 다음 측정 위치를 선택하고 경쟁 가설을 반증하는 과제를 구현한다. 공개 근거와 예시를 구분하고 M0·M1 회귀를 재실행한다.
