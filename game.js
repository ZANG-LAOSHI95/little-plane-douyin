// 抖音小游戏入口：使用全屏 WebView 承载现有 HTML5 游戏。
// 正式发布前建议将游戏内 DOM/输入框/存储迁移为小游戏原生实现。
const info = tt.getSystemInfoSync();
const canvas = tt.createCanvas();
canvas.width = info.windowWidth * info.pixelRatio;
canvas.height = info.windowHeight * info.pixelRatio;
const ctx = canvas.getContext('2d');
ctx.scale(info.pixelRatio, info.pixelRatio);

const WEB_URL = 'https://zang-laoshi95.github.io/little-plane/';
let webView = null;

function drawLoading(text) {
  ctx.fillStyle = '#10131f';
  ctx.fillRect(0, 0, info.windowWidth, info.windowHeight);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('小飞机加载中…', info.windowWidth / 2, info.windowHeight / 2 - 12);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = '#aeb6d4';
  ctx.fillText(text || '', info.windowWidth / 2, info.windowHeight / 2 + 22);
}

drawLoading('正在打开游戏页面');

try {
  webView = tt.createWebView();
  webView.onLoad(() => drawLoading('加载完成'));
  webView.onError((err) => {
    drawLoading('页面加载失败：' + (err && err.errMsg ? err.errMsg : '未知错误'));
  });
  webView.loadURL(WEB_URL);
} catch (err) {
  drawLoading('当前环境不支持 WebView：' + err.message);
}

// 保持小游戏循环，避免入口脚本结束后画面停止。
function loop() {
  requestAnimationFrame(loop);
}
loop();
