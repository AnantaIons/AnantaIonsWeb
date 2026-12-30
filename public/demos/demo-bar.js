/* Shared "this is a demo" bar for the showcase sites. */
(function () {
  if (/[?&]tile=1/.test(location.search)) return;
  var bar = document.createElement('div');
  bar.setAttribute('role', 'note');
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;gap:6px 14px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 16px;background:#080808;color:#F3EEE3;font:500 14px/1.4 system-ui,-apple-system,Segoe UI,Arial,sans-serif';
  bar.innerHTML = '<span>Demo website by Ananta Ions. The business is made up.</span>' +
    '<a href="../../digital/#experience" target="_top" style="color:#080808;background:#CFA250;padding:9px 16px;border-radius:99px;text-decoration:none;font-weight:600">Back to Ananta Ions</a>';
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(bar); document.body.style.paddingBottom = bar.offsetHeight + 'px'; });
})();
