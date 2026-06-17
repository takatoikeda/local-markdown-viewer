/* viewer.html 用：ファイル選択 / ドラッグ&ドロップで .md を表示 */
(function () {
  marked.setOptions({ gfm: true, breaks: false });

  var drop = document.getElementById("drop");
  var fileInput = document.getElementById("file");
  var root = document.getElementById("root");
  var out = document.getElementById("out");

  function render(text, name) {
    out.innerHTML = marked.parse(text);
    drop.classList.add("hidden");
    root.style.display = "block";
    if (name) document.title = name;
  }

  function readFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { render(String(reader.result), file.name); };
    reader.readAsText(file, "utf-8");
  }

  fileInput.addEventListener("change", function () {
    readFile(fileInput.files[0]);
  });

  // ドラッグ&ドロップ（ページ全体で受ける）
  ["dragenter", "dragover"].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      e.preventDefault();
      drop.classList.add("drag");
    });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      e.preventDefault();
      if (ev === "dragleave" && e.relatedTarget) return;
      drop.classList.remove("drag");
    });
  });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files.length) {
      readFile(e.dataTransfer.files[0]);
    }
  });
})();
