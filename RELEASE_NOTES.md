## 2026-12-04 · 교체 대상 확인 후 USB 업데이트 / Confirm the firmware being replaced

- 배포: **DESKGEAR v1.00o · 빌드 2026.12.04-1347**. 로컬 최신 빌드의 일반 BIN과 최초 설치·복구 BIN을 함께 확인했습니다. 버전 번호는 올리지 않습니다.
- 설치 전에 실제로 **교체될 파티션의 프로그램·버전**을 보여주고 사용자 확인 후 업데이트합니다. 현재 실행 중인 펌웨어를 교체 대상으로 오인하지 않도록 구분합니다.
- `app1 · DESKGEAR v1.00m`처럼 파티션부터 표시하고 값을 오른쪽 정렬합니다. 정보가 없거나 빈 슬롯이어도 저장 위치와 교체 경고를 표시한 뒤 일반 USB 업데이트를 허용합니다.
- OBI↔Deskgear 교체를 지원합니다. 구형 수신 펌웨어는 현재 실행 중인 제품의 이 수정 빌드로 한 번 업데이트한 뒤 다른 제품을 받을 수 있습니다.
- Shows the actual target-slot product/version before writing and requires user confirmation. Running firmware is shown separately; slot-first values are right aligned. Unknown target metadata does not block supported app-only USB updates.
- Both BINs match the latest local build. Version number retained. Cross-product receivers require one same-product migration update on legacy firmware. Hardware cross-install remains unverified.


## 2026-12-04 · OBI ↔ Deskgear USB 교체 / Cross-product USB installation

- 실행 중인 제품에 맞는 MAYDAY/DGEARX USB 명령을 자동 선택합니다. 설치 페이지의 제품과 실행 제품이 달라도 전송할 수 있습니다.
- 수신 펌웨어는 검증된 OBI/PXL 이미지를 모두 허용합니다. 전송 해시, 이미지 유효성, 같은 보드 메타데이터, 버전·빌드 확인은 유지합니다.
- 대상 슬롯의 기존 프로그램 종류나 버전은 교체를 막는 조건이 아닙니다. 교체 대상과 삭제 경고를 표시하고 사용자 확인 후 진행합니다.
- 이전 수신 펌웨어는 다른 제품을 최종 검증에서 거부하므로 USB_CROSS 지원이 없으면 쓰기를 시작하기 전에 수신 펌웨어 업데이트를 안내합니다. 해당 제품을 이번 빌드로 한 번 업데이트하면 상호 교체할 수 있습니다.
- Automatically uses the running receiver protocol. Updated receivers accept both validated OBI and Deskgear app images; the inactive slot is the only write destination. Legacy cross-install is stopped before any write, with a link to update the running product once.
- Simulation covers both protocols, both incoming products, legacy preflight (zero writes), and metadata mismatch. Hardware cross-install has not been tested. Firmware version numbers remain unchanged.


## 2026-12-04 · USB 업데이트 대상 정보 및 기존 기기 호환 수정

- 대상 버전 미확인·메타데이터 없음은 USB 업데이트를 막는 조건에서 제외했습니다. USB OTA 지원과 서로 다른 실행/대상 슬롯, 저장 공간을 확인하면 일반 BIN 저장을 허용합니다.
- 대상 정보가 없으면 app0/app1 위치와 기존 내용 교체 경고를 표시하고 확인 후 진행합니다. 미확인을 빈 파티션으로 단정하거나 통합 설치로 자동 전환하지 않습니다.
- 대상 정보 조회가 포함된 실제 수정 빌드의 firmware.bin / firmware.factory.bin을 함께 배포합니다. 버전 번호는 OBI v1.11a / Deskgear v1.00o를 유지합니다.
- Primary USB install offers factory confirmation for a silent app only after successful bounded serial cleanup. Unknown does not mean empty; a recognized USB OTA app uses the app-only path even when TARGET_* is absent.
- The paired firmware binaries now include target-slot identity reporting. Old release assets are preserved. No hardware flashing performed.


## 2026-12-03 · USB 업데이트 대상 표시 / USB update target identity

- 설치창에서 실제 교체 대상 파티션의 프로그램·버전과 유지되는 실행 파티션을 구분합니다.
- 버전 비교는 교체 대상과 같은 프로그램끼리만 수행합니다. 다른 프로그램이면 삭제·교체를 명시합니다.
- 구형 기기가 대상 정보를 보내지 않으면 실행 버전을 대신 표시하지 않고 USB 저장을 막습니다. 최초 설치로 자동 전환하지 않습니다.
- Shows the actual inactive-slot product/version separately from the running firmware that is retained. Compares versions only for the same product and explicitly warns about replacing another product.
- Requires the matching firmware-side TARGET_* response. Legacy responses do not substitute the running version or permit an unidentified USB overwrite.
- Firmware source patch is archived in docs/firmware-patches/2026-12-03-usb-target-version.patch. Firmware version numbers and write destinations are unchanged.

## v1.00o (BETA) — 2026-12-03

- PXL1~5 공통 밝기 10~100% 조절, 5% 단위 변경과 즉시 반영.
- 밝기 저장·취소·기본값 지원 및 재부팅 후 저장값 복원.
- 화면 설정에 스타일/밝기 탭 추가. 기존 위 3개·아래 2개 카드 배치를 유지하면서 높이와 세로 정렬 개선.
- 한글·영문 병기. 빌드 2026.12.03-1752.
- Shared brightness control across PXL1–5, live preview, persistent Save, Cancel and Default.
- Style/Brightness tabs preserve the original three-top/two-bottom cards, with reduced height and vertically centered contents.
- Includes firmware.bin for app updates and firmware.factory.bin for initial installation/recovery.

## v1.00n (BETA) — 2026-12-03

- PXL3·4·5에서 좁은 숫자 1이 나타날 때 전체 숫자가 순간 확대되는 현상 수정.
- 시계·타이머·온도 표시 폭 기준 고정, PXL4 유튜브 화면보호기 폰트 선택 일관성 개선.
- 업데이트용 firmware.bin과 최초 설치·복구용 firmware.factory.bin 제공.
- Stabilized numeric sizing in PXL3–5 so narrow digits no longer enlarge the whole value. Fixed field budgets for clocks, countdowns and temperatures, and consistent PXL4 screensaver font selection. Long prices and counts retain length-based fitting.

## v1.00m (BETA) — 2026-11-30

- PXL4 ORBIT과 PXL5 GLASS 테마 추가: 5가지 테마에서 6가지 화면을 선택할 수 있습니다.
- PXL4·5 고해상도 숫자 폰트, 계기판·유리 곡면 디자인 개선 및 국내 주식 한글 종목명 표시.
- PXL1~5의 모든 화면에 메인 설정 아이콘을 추가했습니다. 개별 설정과 기존 기능은 유지합니다.
- 업데이트용 일반 BIN과 최초 설치·복구용 통합 BIN을 제공합니다.

## English

- Added PXL4 ORBIT and PXL5 GLASS, bringing the total to five themes with six display modes each.
- Native antialiased numeric fonts, refined instrument and glass surfaces, and Korean domestic stock names on PXL4/5.
- Main settings gear on every face; per-mode long-press settings remain available.
- Includes app update and factory recovery BIN files.
