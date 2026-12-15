# Mayday Deskgear

## 2026-12-15 · 설치 페이지 개편 / Installation page refresh

- 한글·영문 상단 메뉴를 왼쪽에 모으고 제품 전환 옆에 언어 선택을 배치했습니다. PXL 테마 5종과 기능 6종을 조합한 30개 화면을 첫 화면에서 비교할 수 있습니다. 테마 선택과 갤러리를 동기화하고 날짜·설정 화면 확대 보기를 추가했습니다.
- Preview 30 combinations of five themes and six functions, with synchronized galleries and enlarged screenshots. Firmware **v1.00p BETA** and the USB installer are unchanged.
- [변경 내역·검증·복원 / Verification and rollback](docs/web-20261215.md)

## 2026-12-06 · 홈페이지 디자인 적용 / Website redesign

- 중복된 화면 선택 탭·전체 테마 반복 목록·반복 설명·구형 설정 시뮬레이션 바로가기를 제거했습니다. PXL 테마 선택으로 6개 화면을 함께 바꾸고 각 이미지는 원본 크기로 열립니다. / Removed duplicate screen tabs, repeated all-theme listings, redundant descriptions and the legacy settings simulator link. The PXL theme selector updates all six images; image links open the full-size originals.

- 날짜·설정 예시를 테마 갤러리 아래에 항상 펼쳐 표시합니다. 날짜/화면보호기 3개와 설정 화면 6개를 묶어 배치하고 설정 체험 링크를 정리했습니다. / Date, screensaver and settings previews now remain expanded directly below the theme gallery, grouped into three date/screensaver views and six settings screens.

- 기본 USB 업데이트에서 제품 전환을 처리하므로 별도 Wi-Fi 전환 안내와 관련 메뉴·바로가기를 한글·영문 페이지에서 제거했습니다. / Removed the redundant Wi-Fi switching section and related navigation; the main USB installer handles firmware replacement.

- PC 구도를 재정리했습니다. 메뉴를 한 줄로 통합하고 제목·이미지·섹션 간격을 조정했습니다. USB 설치 조작과 업데이트 기록을 나누어 빈 왼쪽 열을 제거했으며, 세로로 긴 데스크톱 보기에서는 한 열로 표시합니다. / Rebalanced desktop typography, imagery and spacing; combined desktop navigation and separated installation controls from update history. Tall portrait desktop viewports use a single-column layout.

- 첫 화면의 브라우저 높이 강제 채움을 제거했습니다. PC와 모바일 데스크톱 보기에서 화면이 세로로 길어도 과도한 빈 공간이 생기지 않습니다. / Removed viewport-height hero sizing to prevent excessive whitespace on tall desktop viewports and mobile desktop mode.

- 승인한 OBI·DESK 미리보기 디자인을 한글·영문 홈페이지에 적용했습니다. 공통 로고·제품 이동·메뉴·폰트를 정리하고 불필요한 대각선 화살표와 모호한 홍보 문구를 제거했습니다.
- 기존 USB 업데이트·새 보드 최초 설치/복구·BIN 다운로드·버전 표시·설치 집계·방문 카운터를 유지합니다. 기존 설치 및 통신 JavaScript와 BIN 파일은 변경하지 않았습니다.
- OBI의 보드 사진·구매 링크·통신/전원 배선도·지원 BMS·출처와 DESK의 30개 테마 화면·설정 예시·Wi-Fi 전환 안내·업데이트 기록을 유지했습니다. DESK의 PXL/화면 선택은 실제 화면 이미지를 변경합니다.
- 수정 전 두 저장소의 전체 파일과 Git 이력을 ZIP으로 백업하고 각 파일의 SHA-256과 압축 무결성을 검증했습니다. PC·모바일 렌더링, 페이지 링크/ID 보존, 테마 선택 조합 및 기존 USB 테스트를 확인했습니다. 이번 작업은 웹페이지 변경이며 실제 USB 플래시는 수행하지 않았습니다.

Applied the approved website design to Korean and English pages while preserving installation, recovery, downloads, firmware versions, counters, wiring, compatibility, credits and update history. Deskgear keeps all 30 screenshots and adds interactive PXL/screen selection. Existing installer modules and firmware binaries are unchanged. Full repository backups, content/asset checks, responsive rendering, theme-selection checks and existing USB regression tests completed; no device was flashed during this website update.

## 2026-12-04 · 펌웨어 표시 이름 / Firmware display names

- 설치할·교체될·유지될 펌웨어 이름을 `MAYDAY_OBI`, `MAYDAY_DESK`로 통일했습니다. 파티션 우선 표기, 오른쪽 정렬, 실제 버전은 유지합니다.
- Both language dialogs use MAYDAY_OBI / MAYDAY_DESK in firmware rows and replacement notices. Internal product IDs, USB commands and firmware BINs are unchanged.


## 2026-12-04 · 교체 대상 확인 후 USB 업데이트 / Confirm the firmware being replaced

- 배포: **DESKGEAR v1.00o · 빌드 2026.12.04-1347**. 로컬 최신 빌드의 일반 BIN과 최초 설치·복구 BIN을 함께 확인했습니다. 버전 번호는 올리지 않습니다.
- 설치 전에 실제로 **교체될 파티션의 프로그램·버전**을 보여주고 사용자 확인 후 업데이트합니다. 현재 실행 중인 펌웨어를 교체 대상으로 오인하지 않도록 구분합니다.
- `app1 · DESKGEAR v1.00m`처럼 파티션부터 표시하고 값을 오른쪽 정렬합니다. 정보가 없거나 빈 슬롯이어도 저장 위치와 교체 경고를 표시한 뒤 일반 USB 업데이트를 허용합니다.
- OBI↔Deskgear 교체를 지원합니다. 구형 수신 펌웨어는 현재 실행 중인 제품의 이 수정 빌드로 한 번 업데이트한 뒤 다른 제품을 받을 수 있습니다.
- Shows the actual target-slot product/version before writing and requires user confirmation. Running firmware is shown separately; slot-first values are right aligned. Unknown target metadata does not block supported app-only USB updates.
- Both BINs match the latest local build. Version number retained. Cross-product receivers require one same-product migration update on legacy firmware. Hardware cross-install remains unverified.

## 2026-12-04 · 펌웨어 표시 정렬 / Firmware row alignment

- 교체·유지 펌웨어를 `app1 · DESKGEAR v1.00m`처럼 파티션부터 표기하고 값 전체를 오른쪽 정렬했습니다. 실제 버전 번호는 유지합니다.
- Target and retained firmware rows show slot first, with right-aligned values and tabular numerals in both languages.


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


## 2026-12-04 · USB 연결 대기 제한 / Bounded USB connection probe

- 새 보드 최초 설치·복구 버튼을 추가했습니다. OBI처럼 실행 펌웨어 조회 없이 통합 설치로 진입하며, 기존 파티션·설정 덮어쓰기 확인은 유지합니다.
- OBI와 같은 황금색 강조, 넉넉한 버튼 여백, 모바일 전체 너비 배치와 한글·영문 안내를 적용했습니다.
- OBI와 같은 버전 조회 코드의 쓰기·읽기·스트림 정리·포트 재연결에 각각 제한 시간을 적용했습니다.
- USB가 응답하지 않거나 연결이 끊기면 무한 대기 대신 재연결·BOOT/RESET 안내를 표시합니다. 업데이트 대상 파티션 확인은 유지합니다.
- Bounded writes, reads, cancellation and serial reconnection prevent indefinite version-probe waits. Existing target partition verification remains unchanged.
- 검증: 시리얼 대기·정리 7개 및 대상 버전 9개 시뮬레이션 통과. 실물 설치 검증은 미수행. No hardware flashing performed.

## 2026-12-03 · USB 업데이트 대상 표시 / USB update target identity

- Pages 배포는 실행·재시도별로 고유한 산출물 이름을 사용하고 메타데이터 등록을 확인해 누락·중복 오류를 방지합니다. Pages deployment uses a unique artifact per attempt and waits for its metadata.
- 설치창에서 실제 교체 대상 파티션의 프로그램·버전과 유지되는 실행 파티션을 구분합니다.
- 버전 비교는 교체 대상과 같은 프로그램끼리만 수행합니다. 다른 프로그램이면 삭제·교체를 명시합니다.
- 구형 기기가 대상 정보를 보내지 않으면 실행 버전을 대신 표시하지 않습니다. 대상 슬롯이 확인되면 경고 후 일반 USB 저장을 허용하며, 최초 설치로 자동 전환하지 않습니다.
- Shows the actual inactive-slot product/version separately from the running firmware that is retained. Compares versions only for the same product and explicitly warns about replacing another product.
- Requires the matching firmware-side TARGET_* response. Legacy responses never substitute the running version; supported USB OTA may proceed after warning about unknown target contents.
- Firmware source patch is archived in docs/firmware-patches/2026-12-03-usb-target-version.patch. Firmware version numbers and write destinations are unchanged.


ESP32-S3 JC3248W535 3.5인치 터치 보드용 탁상 디스플레이입니다. PXL1 Classic, PXL2 Fine, PXL3 Meridian, PXL4 ORBIT, PXL5 GLASS 중에서 선택해 시계·날씨·타이머·집중 타이머·시세·유튜브 구독자 수를 표시합니다.

[설치 및 업데이트](https://maydaycom.github.io/mayday-deskgear/) · [Installation in English](https://maydaycom.github.io/mayday-deskgear/en/) · [버전별 다운로드](https://github.com/MayDayCom/mayday-deskgear/releases)

## 업데이트 기록 / Release history

### v1.00p BETA — 2026-12-09

- 유튜브 `@채널명` 설정 시 정상 채널도 찾지 못하던 오류 수정. 페이지 읽기 범위·채널 메타데이터·주소 이동 처리를 보완했습니다.
- 새 구독자 수 응답 형식을 지원하고 채널 없음/시간 동기화/연결/분석 오류를 구분합니다. 새 안내는 한글·영문으로 표시합니다.
- 사용자가 빌드·기기 업로드 후 정상 작동을 확인한 두 BIN을 배포합니다. 배포 과정에서 재빌드하지 않았습니다. 빌드 `2026.12.09-1326`.
- Fixed @handle resolution, current subscriber display formats and distinct bilingual error reporting. User-built and device-confirmed artifacts; no release-time rebuild.

[v1.00p 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00p)

### v1.00o BETA — 2026-12-03

- **밝기 조절** — PXL1~5 공통으로 10~100% 밝기 조절, 5% 단위 변경과 즉시 확인을 지원합니다. 저장한 밝기는 재부팅 후에도 유지되며 취소하면 이전 밝기로 복귀합니다.
- **화면 설정 개선** — 스타일/밝기 탭을 추가했습니다. 기존 스타일 카드의 위 3개·아래 2개 배치를 유지하고 박스 높이와 내부 세로 정렬을 다듬었습니다.
- **Brightness** — Shared 10–100% brightness in 5% steps with live preview, persistent saving, and cancel-to-restore behavior across PXL1–5.
- **Display settings** — Style/Brightness tabs, with the original three-top/two-bottom style cards made shorter and their contents vertically centered. Korean/English bilingual labels.
- 빌드 / Build `2026.12.03-1752`.

[v1.00o 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00o)

### v1.00n BETA — 2026-12-03

- PXL3·4·5에서 숫자 1처럼 폭이 좁은 글자로 바뀔 때 전체 숫자가 확대되는 현상 수정.
- 시계·타이머·온도의 표시 폭 기준을 고정하고 PXL4 유튜브 화면보호기의 중복 폰트 선택 수정.
- Stabilized numeric font selection in PXL3–5, including clock, countdown, weather and the PXL4 YouTube screensaver. Long prices and counts retain length-based fitting.

[v1.00n 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00n)

### v1.00m BETA — 2026-11-30

- PXL4 ORBIT 및 PXL5 GLASS 테마 추가 — 다섯 가지 테마, 총 30개 기본 화면.
- 고해상도 전용 숫자 폰트, 유리 곡면 및 계기판 디자인, PXL4·5 국내 주식 한글 종목명.
- 모든 테마의 여섯 화면에 메인 설정 아이콘 추가. 길게 누르는 개별 설정은 유지.
- ORBIT and GLASS themes, native antialiased typography, Korean domestic stock labels, and main settings access on all six faces.

[v1.00m 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00m) · [전체 화면 / Display gallery](https://maydaycom.github.io/mayday-deskgear/#screens)

글꼴 라이선스 / Font licenses: [Rajdhani](licenses/Rajdhani-OFL.txt), [Montserrat](licenses/Montserrat-OFL.txt).

### v1.00i BETA — 2026-11-27

- 주식·코인 시세 조회 실패 시 마지막 정상 가격과 등락률 유지.
- 조회 실패 시 10초 후 재시도, 성공 시 1분 갱신 간격 유지 (PXL1·PXL2·PXL3 공통).
- Retain the last valid market quote during temporary connection failures; retry after 10 seconds.

[v1.00i 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00i)

### v1.00h BETA — 2026-11-24

- 메인 설정창에 OBI 스타일 배터리 전압 표시 추가 (IO9, 측정 불가 시 `-- V`).
- 국내 주식 프리마켓·정규장·애프터마켓 시세 자동 전환 (1분 갱신).
- PXL1·PXL2의 시계와 PXL3의 주요 수치 변경 시 짧은 색상 전환 효과 추가.
- Added board battery voltage in Settings, Korean extended-session quotes, and subtle value-change animations.

[v1.00h 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00h)

### v1.00g BETA — 2026-11-23

- 국내 주식 네이버 금융 연동 및 거래일 검증
- PXL1·PXL2 날씨 정렬, PXL2 가격 표시와 스크린세이버 개선
- PXL3 현재가·등락률 동시 표시 및 유튜브 재생 아이콘·스크린세이버 개선
- AM/PM 표시 및 설정 글씨·버튼 정렬 개선
- Naver Finance for Korean stocks, refined weather and quote layouts, simultaneous PXL3 price/change, YouTube screensavers and settings polish.

[v1.00g 릴리즈 / Release](https://github.com/MayDayCom/mayday-deskgear/releases/tag/v1.00g)

### v1.00e BETA

- USB 버전 확인, 반대편 슬롯 업데이트 및 자동 재부팅 / USB version detection and verified inactive-slot updates.

## USB 업데이트

홈페이지의 USB 설치 버튼에서 Deskgear v1.00e 이상을 인식하면 반대편 슬롯에 일반 BIN을 저장합니다. 확인되지 않는 보드는 최초 설치·복구를 명시적으로 선택해야 합니다. v1.00d 이하 또는 OBI를 유지하려면 Wi-Fi로 한 번 전환하세요. [전체 화면 갤러리](https://maydaycom.github.io/mayday-deskgear/#screens)

## MAYDAY OBI와 함께 사용하기

[배터리 진단용 MAYDAY OBI](https://maydaycom.github.io/mayday-obi/)와 같은 보드를 사용합니다. **OBI 사용자는 먼저 v1.10w 이상으로 업데이트해 주세요.** 이후 현재 펌웨어의 Wi-Fi 업데이트 화면에서 일반 `firmware.bin`을 선택하면 반대편 슬롯에 설치합니다. 두 슬롯에 서로 다른 제품이 들어 있으면 복구 메뉴에서 제품명을 확인한 뒤 재부팅해 전환할 수 있습니다. 추가 업데이트는 반대편 슬롯을 교체합니다. `firmware.factory.bin`은 USB 최초 설치·복구용입니다.

The [MAYDAY OBI project](https://maydaycom.github.io/mayday-obi/en/) provides battery diagnostics for the same board. **Update OBI to v1.10w or newer first.** Use the app BIN over Wi-Fi to write the inactive slot. Each new update replaces that slot. Use the factory BIN for USB installation or recovery.

## 배포

같은 빌드의 두 BIN을 `firmware/`에 함께 넣고 변경 내용을 `RELEASE_NOTES.md`에 기록해 main에 커밋합니다. Actions가 두 파일과 슬롯 크기를 대조하고 펌웨어에서 버전을 읽어 릴리즈와 홈페이지를 갱신합니다. 두 파일의 이름은 그대로 유지합니다. 내부 제품 식별자는 기존 OBI와의 호환을 위해 PXL을 사용합니다.


## 홈페이지 디자인 / Website design

Apple 방향의 제품·PXL 5가지 테마 중심으로 한글/영문 홈페이지를 새롭게 정리했습니다. / Refreshed the Korean and English site with an Apple-inspired product and five-theme layout.

설치 기능·펌웨어·카운터·기존 안내 자료는 유지합니다. 백업 기준과 롤백 방법: [웹 변경 로그](docs/web-redesign.md). / Installation, firmware, counters and reference content are preserved. See the [website change and rollback log](docs/web-redesign.md).
