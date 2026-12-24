// "Copy" buttons: <button data-copy="text" hidden>Copy</button>
// Buttons start hidden and are only shown when the clipboard API is available.
(function () {
  "use strict";
  if (!navigator.clipboard || !window.isSecureContext) return;

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(
        function () { flash(btn, "Copied!", label); },
        function () { flash(btn, "Copy failed", label); }
      );
    });
  });

  function flash(btn, text, label) {
    btn.textContent = text;
    setTimeout(function () { btn.textContent = label; }, 1500);
  }
})();
