// YTKACE 알림 전달 설치 1.0.0
// https://github.com/relaxedbrownie/ytkace-notify
// 단축어의 Scriptable 'Run Script' 동작을 인라인 스크립트로 바꾸고 '실행 시 열기'를 켠 채 넣어 씁니다.
// GitHub에서 ytkace-notify.js를 받아 Scriptable에 'YTKACE 알림 전달'로 저장하고,
// 알림 권한을 받은 뒤 테스트 알림을 띄웁니다. 다시 실행하면 최신 버전으로 덮어씁니다.

const INSTALLER = "1.0.0";
const SOURCE = "https://raw.githubusercontent.com/relaxedbrownie/ytkace-notify/main/ytkace-notify.js";
const NAME = "YTKACE 알림 전달";
const log = [`설치 ${INSTALLER}`, `시각 ${new Date().toISOString()}`];

// 실패했을 때: 진단 정보를 복사할 수 있게 하고, 복사하면 알려 준다
async function showFailure(message) {
  const alert = new Alert();
  alert.title = "설치하지 못했어요";
  alert.message = message;
  alert.addAction("진단 정보 복사");
  alert.addCancelAction("닫기");
  if (await alert.presentAlert() === 0) {
    Pasteboard.copyString(`${message}\n\n${log.join("\n")}`);
    const done = new Alert();
    done.title = "복사했어요 ✓";
    done.message = "설치해 준 사람에게 붙여 넣어 보내 주세요.";
    done.addAction("확인");
    await done.presentAlert();
  }
}

try {
  let fm;
  try {
    fm = FileManager.iCloud();
    fm.documentsDirectory();
    log.push("저장 위치 iCloud");
  } catch (e) {
    fm = FileManager.local();
    log.push("저장 위치 이 기기");
  }

  const request = new Request(`${SOURCE}?t=${Date.now()}`);
  let code = "";
  try {
    code = await request.loadString();
  } catch (e) {
    log.push(`받기 오류 ${e}`);
  }
  const status = request.response ? request.response.statusCode : 0;
  const version = (code.match(/const VERSION = "([^"]+)"/) || [])[1];
  log.push(`받기 HTTP ${status}, ${code.length}자, 버전 ${version || "없음"}`);
  if (status !== 200 || !version) {
    throw new Error("스크립트를 받지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요.");
  }

  const path = fm.joinPath(fm.documentsDirectory(), `${NAME}.js`);
  fm.writeString(path, code);
  log.push(`저장 ${path}`);

  // 처음 실행이면 여기서 알림 허용 창이 뜬다
  const test = new Notification();
  test.title = "YTKACE 알림 전달 테스트";
  test.body = "이 알림을 눌러 YTKACE가 열리면 준비 끝이에요.";
  test.openURL = "ytkace://";
  await test.schedule();
  log.push("테스트 알림 예약");

  const alert = new Alert();
  alert.title = "설치했어요";
  alert.message = `'${NAME}' ${version} 버전을 저장했어요.\n알림 허용 창이 떴다면 '허용'을 눌러 주세요. 그다음 뜨는 테스트 알림을 눌러 YTKACE가 열리면 준비 끝이에요.`;
  alert.addAction("확인");
  await alert.presentAlert();
} catch (e) {
  log.push(`오류 ${e}`);
  await showFailure(String(e.message || e));
}
Script.complete();
