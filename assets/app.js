(function () {
  var button = document.getElementById('menuButton');
  var nav = document.getElementById('nav');
  if (!button || !nav) return;

  button.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
    }
  });

  // 动态读取 version.json，渲染版本信息；拉取失败时使用静态兜底
  var vEl = document.getElementById('latestVersion');
  var fEl = document.getElementById('latestFile');
  var noteEl = document.getElementById('versionNote');

  function renderFromManifest(data) {
    var pkgs = data.packages || [];
    if (!pkgs.length) {
      noteEl.textContent = '版本清单为空。';
      return;
    }
    var p = pkgs[0];
    if (vEl) vEl.textContent = data.latest || p.version || '';
    if (fEl) fEl.textContent = p.filename || '';
    if (noteEl) {
      noteEl.innerHTML = '已加载版本清单：' + (p.version || '') +
        ' · ' + (p.size || 0) + ' 字节' +
        ' · 校验 ' + (p.sha256 ? p.sha256.slice(0, 16) + '…' : '无');
    }
  }

  fetch('version.json', { cache: 'no-store' })
    .then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    })
    .then(renderFromManifest)
    .catch(function () {
      // 兜底：version.json 不可用时保持页面静态信息
      if (vEl) vEl.textContent = 'v0.2.2-test';
      if (fEl) fEl.textContent = 'jjspoof-v0.2.2-test-closed-noui.zip';
      if (noteEl) noteEl.textContent = '版本清单暂时无法加载，可使用上方静态下载入口。';
    });
})();
