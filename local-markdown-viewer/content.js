/* Local Markdown Viewer - content script
   file:///*.md を開いたときに自動でレンダリングする */
(function () {
  // 既に処理済みなら何もしない
  if (document.documentElement.dataset.mdvDone === "1") return;

  // Chrome はローカルテキストを <pre> に入れて表示するので、その生テキストを取得
  var pre = document.querySelector("body > pre");
  var raw = pre ? pre.textContent : (document.body ? document.body.textContent : "");
  if (raw == null) return;

  if (typeof marked === "undefined") {
    console.error("[Local Markdown Viewer] marked が読み込めませんでした");
    return;
  }

  marked.setOptions({
    gfm: true,
    breaks: false
  });

  var html;
  try {
    html = marked.parse(raw);
  } catch (e) {
    console.error("[Local Markdown Viewer] パース失敗:", e);
    return;
  }

  // bodyを差し替え
  document.body.innerHTML =
    '<div class="mdv-root"><article class="markdown-body"></article></div>';
  document.querySelector(".markdown-body").innerHTML = html;
  document.documentElement.dataset.mdvDone = "1";

  // タイトルをファイル名に
  try {
    var path = decodeURIComponent(location.pathname);
    var name = path.substring(path.lastIndexOf("/") + 1);
    if (name) document.title = name;
  } catch (e) {}
})();
