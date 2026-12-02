# 음성 추출기 (동영상 → MP3/WAV)

휴대폰 갤러리의 동영상에서 음성만 뽑아 MP3 또는 WAV 파일로 저장하는 설치형 웹앱(PWA)입니다.

- 주소: https://sean1808.github.io/english-study-materials/audio-extractor/
- 모든 처리는 휴대폰 브라우저 안에서 이뤄지며, 영상은 업로드되지 않습니다.
- 한 번 열면 오프라인에서도 작동합니다.
- 안드로이드에서 설치하면 갤러리 → 공유 → "음성추출"로 영상을 바로 보낼 수 있습니다.

## 홈 화면에 추가
- 안드로이드(크롬/삼성 인터넷): 메뉴 → "홈 화면에 추가" 또는 "앱 설치"
- 아이폰(사파리): 공유 버튼 → "홈 화면에 추가"

## 구성
| 파일 | 역할 |
|---|---|
| `index.html` | 화면과 음성 추출(Web Audio API) |
| `encoder.js` | MP3 인코딩 워커 |
| `lame.min.js` | LAME MP3 인코더(lamejs 1.2.1, LGPL — https://lame.sourceforge.io) |
| `sw.js` | 오프라인 캐시, 갤러리 공유 받기 |
| `manifest.webmanifest` | 앱 이름·아이콘·공유 대상 설정 |
