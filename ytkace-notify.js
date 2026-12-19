// YTKACE 알림 전달 1.0.2
// https://github.com/relaxedbrownie/ytkace-notify
// 단축어 '알림' 자동화에서 실행됩니다. 공식 YouTube 알림 내용으로 대체 알림을 띄우고,
// 이 알림을 누르면 ytkace://notification?text=… 가 열려서 YTKACE가 그 알림을 찾아 엽니다.
// 단축어에서 넘기는 값(아무거나 됨):
//   Input Type 'Text' + 항목 2개: [알림 제목, 알림 본문]  ← 권장
//   사전 { title, body } 또는 본문 텍스트 하나

const VERSION = "1.0.2";
let param = args.shortcutParameter;
let title = "";
let body = "";

if (typeof param === "string") {
  try { param = JSON.parse(param); } catch (e) { /* 그냥 텍스트 */ }
}
const texts = (args.plainTexts || []).map(t => String(t ?? "").trim()).filter(Boolean);

if (param && typeof param === "object" && !Array.isArray(param)) {
  title = String(param.title ?? "").trim();
  body = String(param.body ?? "").trim();
} else if (texts.length >= 2) {
  title = texts[0];
  body = texts.slice(1).join("\n");
} else if (texts.length === 1) {
  body = texts[0];
} else if (typeof param === "string") {
  body = param.trim();
}

if (!title && !body && config.runsInApp) {
  // Scriptable 앱에서 직접 실행: 알림 권한 요청 겸 테스트 알림 (누르면 YTKACE가 열림)
  const n = new Notification();
  n.title = "YTKACE 알림 전달 테스트";
  n.body = "이 알림이 보이면 준비 완료예요. 누르면 YTKACE가 열립니다.";
  n.openURL = "ytkace://";
  await n.schedule();
  console.log(`[${VERSION}] 테스트 알림 예약`);
} else if (!title && !body) {
  // 진단: 단축어에서 값이 안 넘어온 경우
  console.log(`[${VERSION}] 받은 값 없음: ${JSON.stringify(param)}`);
  Script.setShortcutOutput(`YTKACE 알림 전달 ${VERSION}: 받은 내용이 없어 건너뜀`);
} else {
  const text = [title, body].filter(Boolean).join(" ");
  const n = new Notification();
  n.title = title || "YouTube";
  n.body = body || title;
  n.sound = "default";
  n.threadIdentifier = "ytkace-youtube";
  n.identifier = `ytkace-${Date.now()}`;
  n.openURL = "ytkace://notification?text=" + encodeURIComponent(text);
  await n.schedule();
  console.log(`[${VERSION}] 알림 예약: ${n.openURL.length}자 주소`);
  Script.setShortcutOutput(`YTKACE 알림 전달 ${VERSION}: 대체 알림을 띄움`);
}
Script.complete();
