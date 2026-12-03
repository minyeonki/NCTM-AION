# NCTM AION Mobile

AION 학생용 모바일 앱의 초기 Capacitor 프로젝트입니다.

현재는 앱 시작 화면과 메뉴 데모이며 HUB 로그인, 실제 AI 및 월드 서버는 아직 연결되지 않았습니다. 실제 학생 정보를 입력하지 마세요.

## Android 디버그 APK 만들기
GitHub **Actions → Android Debug APK → Run workflow**를 누릅니다. 빌드가 성공하면 실행 기록의 `aion-debug-apk` 아티팩트를 내려받아 APK를 설치할 수 있습니다.

Android Debug APK는 테스트용입니다. Play Store 출시는 서명된 AAB, 개인정보 처리방침, 실제 동작하는 기능 및 심사가 별도로 필요합니다.

iOS는 macOS/Xcode와 서명 설정이 추가로 필요합니다.
