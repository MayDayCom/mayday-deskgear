# 임시 브랜치 배포 점검

- 기준 main 커밋: `12aec2d1b76a63e1a092a93ac37a8555846d0abb`
- 임시 브랜치: `preview/web-redesign`
- GitHub Pages: workflow. Publish Deskgear의 push 대상은 branches: [main]이며 수동 실행만 추가로 허용.
- 저장소 webhook: 0개.
- 임시 브랜치는 Pages 원본이 아니며, 이 브랜치 push에 일치하는 자동 배포 트리거가 없습니다.
- 워크플로 수동 실행, PR 생성/병합, 기본 브랜치 push, Pages 설정 변경을 수행하지 않습니다.
- 변경 범위는 `preview/redesign/`뿐입니다. 운영 HTML/CSS/JS, 펌웨어, 설치 코드는 변경하지 않습니다.
- 배포 상태는 푸시 직전 다시 조회합니다. 조건이 달라지면 푸시를 중단합니다.
