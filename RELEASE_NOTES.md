# Mayday Deskgear v1.00p BETA — 2026-12-09

- **유튜브 @채널 설정 수정** — 정상 채널도 찾지 못하던 페이지 읽기 제한과 조기 종료를 수정하고, 채널 메타데이터와 주소 이동 처리를 보완했습니다.
- **구독자 수 조회 개선** — 유튜브의 새 표시 형식과 구독자·영상 수가 합쳐진 응답을 처리합니다.
- **오류 안내 구분** — 채널 없음, 시간 동기화, 연결 및 응답 분석 실패를 구분합니다. 새 안내는 한글·영문으로 표시합니다.
- 사용자가 직접 빌드·업로드한 뒤 채널 연결이 정상 작동함을 확인한 파일입니다. 배포 과정에서 다시 빌드하지 않았습니다.

Fixed @handle-to-channel-ID lookup, bounded owner-metadata streaming and trusted YouTube redirects. Subscriber parsing supports newer combined-display responses using the channel header's accessibility labels. Lookup errors now distinguish missing channels from clock, connection and response failures. The user confirmed successful operation on the device; these existing artifacts were published without rebuilding.

Build: `2026.12.09-1326`.

- `firmware.bin`: 기존 기기의 일반 업데이트용 / App-only update for existing devices.
- `firmware.factory.bin`: 새 보드 최초 설치·복구용 / Merged image for first installation or recovery.

기존 버전은 이전 릴리즈에 보관됩니다. / Previous versions remain available in earlier releases.
