# ytkace-notify

공식 YouTube 앱 알림을 누르면 사이드로드한 YTKACE에서 그 영상이 열리게 하는 Scriptable 스크립트입니다.

사이드로드한 YTKACE는 푸시 알림을 받지 못합니다. 그래서 알림은 공식 YouTube 앱이 받고, 단축어 알림 자동화가 Scriptable로 같은 내용의 알림을 한 번 더 띄웁니다. 이 알림을 누르면 YTKACE가 계정 알림함에서 같은 알림을 찾아 엽니다.

## 필요한 것

- iOS 27 이상 (단축어 '알림을 수신할 때' 자동화)
- 공식 YouTube (App Store)
- `ytkace://` 주소를 지원하는 수정판 YTKACE (이 저장소에는 없습니다)
- [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) (App Store, 무료)

## 파일

| 파일 | 용도 |
| --- | --- |
| `ytkace-notify.js` | 알림 자동화가 실행하는 스크립트입니다. Scriptable에 'YTKACE 알림 전달'이라는 이름으로 저장됩니다. |
| `install.js` | 설치 단축어에 넣는 코드입니다. `ytkace-notify.js`를 받아 Scriptable에 저장하고, 알림 권한을 받은 뒤 테스트 알림을 띄웁니다. |

## 설치 단축어 만들기

1. 단축어 앱에서 새 단축어를 만들고 Scriptable의 **Run Script** 동작을 넣습니다.
2. 'saved script'를 눌러 인라인 스크립트로 바꾸고, `install.js` 내용을 그대로 붙여 넣습니다.
3. **실행 시 열기**를 켭니다. 알림 허용 창과 결과 창을 띄우려면 Scriptable이 앞에 나와야 합니다.

이 단축어를 실행하면 최신 `ytkace-notify.js`를 받아 저장합니다. 스크립트가 바뀌었을 때 다시 실행하면 새 버전으로 덮어씁니다.

## 알림 자동화

- 트리거: 알림 → 앱은 공식 YouTube
- 동작: Scriptable **Run Script** → 'YTKACE 알림 전달', Input Type은 Text, 항목은 알림의 제목과 본문 두 개
- 실행 시 보기와 실행 시 열기는 끕니다.

공식 YouTube 알림은 잠금 화면·알림 센터·배너 중 하나 이상을 켜 두어야 자동화가 실행됩니다. 사운드는 꺼 두는 것을 권합니다.
