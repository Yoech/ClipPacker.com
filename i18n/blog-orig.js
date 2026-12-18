(function () {
  const body = {
    zh: `
        <div class="prose-card">
          <h2>为什么「右键 → 图片另存为」拿到的总是模糊图？</h2>
          <p>为了保证信息流滑动流畅和节省移动端流量，你在 <code>x.com</code> 浏览首页或博主媒体页时，浏览器默认并不会加载 4096×4096 原图，而是根据卡片宽度动态请求压缩后的衍生图（长边通常只有 680px 或 900px）。</p>
          <p>即使点击放大到全屏灯箱，X 通常也只返回 <code>large</code> 或 <code>medium</code> 档位，并且常在 Chromium 浏览器中转成 <code>WebP</code> 格式，给设计参考、印刷或离线归档带来不便。</p>
          <h2>拆解 <code>pbs.twimg.com</code> 图片参数</h2>
          <p>X 推文图片托管在 <code>pbs.twimg.com/media/</code>，核心由 <code>format</code> 与 <code>name</code> 两个参数控制：</p>
          <div class="table-wrap"><table><thead><tr><th>参数值</th><th>最大尺寸</th><th>常见场景</th><th>是否适合归档</th></tr></thead><tbody>
            <tr><td><code>name=thumb</code></td><td>150 × 150 px（裁切）</td><td>方形微缩图</td><td>否 — 裁切严重</td></tr>
            <tr><td><code>name=small</code></td><td>长边 680 px</td><td>时间线卡片与多图网格</td><td>否 — 细节与文字模糊</td></tr>
            <tr><td><code>name=medium</code></td><td>长边 1200 px</td><td>桌面端展开卡片</td><td>否 — 4K 原图被明显压缩</td></tr>
            <tr><td><code>name=large</code></td><td>长边 2048 px</td><td>全屏灯箱预览</td><td>一般 — 仍会缩小 3K/4K 原图</td></tr>
            <tr><td><code>name=4096x4096</code></td><td>长边 4096 px</td><td>手动「加载 4K」选项</td><td>较好，但更大原图仍受限</td></tr>
            <tr><td><code>name=orig</code></td><td><strong>上传时的原始尺寸</strong></td><td>最高画质归档文件</td><td><strong>推荐 — 始终为无损最高画质</strong></td></tr>
          </tbody></table></div>
          <h2>自动化 <code>name=orig</code> 与本地 ZIP 打包</h2>
          <p>手动改地址栏参数只适合偶尔保存 1 张图；面对 4 图画作集或 30 张图的研究长推文时极其低效。<a href="/">ClipPacker</a> 会在本地自动将所有检测到的 <code>pbs.twimg.com</code> 链接重写为 <code>name=orig</code>，并支持在浏览器内存中将多张原图一键打包成单个 <code>.zip</code> 文件。</p>
          <p><strong>延伸阅读：</strong>继续了解 <a href="/blog/x-video-resolution-and-mp4-guide.html">X 视频分辨率、码率与多版本 MP4 指南</a> 或查看 <a href="/guide.html">ClipPacker 使用指南</a>。</p>
        </div>
        <section class="cta-banner"><h2>一键保存每一张 X 无损原图</h2><p>自动升级 <code>name=orig</code> 原图并支持本地批量 ZIP 打包。</p><div class="cta-row"><a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">添加到 Microsoft Edge</a><a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">添加到 Google Chrome</a></div></section>`,
    es: `<div class="prose-card"><h2>Por qué el clic derecho guarda fotos comprimidas</h2><p>En <code>x.com</code>, el timeline solicita miniaturas <code>name=small</code> (680px) o <code>name=medium</code> (1200px) desde <code>pbs.twimg.com</code>. Para obtener el archivo exacto sin pérdida necesitas el parámetro <code>name=orig</code>.</p><h2>Automatizar <code>name=orig</code> y ZIP local</h2><p><a href="/">ClipPacker</a> reescribe automáticamente cada foto detectada a <code>name=orig</code> y empaqueta decenas o cientos de imágenes originales en un solo archivo <code>.zip</code> localmente. Ver también la <a href="/blog/x-video-resolution-and-mp4-guide.html">guía de video MP4</a>.</p></div>`,
    fr: `<div class="prose-card"><h2>Pourquoi le clic droit enregistre des aperçus compressés</h2><p>Sur <code>x.com</code>, le fil charge <code>name=small</code> (680px) ou <code>name=medium</code> (1200px) depuis <code>pbs.twimg.com</code>. Seul <code>name=orig</code> renvoie la résolution d'origine complète.</p><h2>Automatiser <code>name=orig</code> et l'archive ZIP</h2><p><a href="/">ClipPacker</a> convertit automatiquement chaque photo vers <code>name=orig</code> et regroupe vos sélections dans un seul ZIP local. Lire ensuite : <a href="/blog/x-video-resolution-and-mp4-guide.html">Guide vidéo MP4</a>.</p></div>`,
    de: `<div class="prose-card"><h2>Warum Rechtsklick komprimierte Bilder speichert</h2><p>Auf <code>x.com</code> lädt die Timeline meist <code>name=small</code> (680px) oder <code>name=medium</code> (1200px) von <code>pbs.twimg.com</code>. Nur <code>name=orig</code> liefert die volle Originalauflösung.</p><h2>Automatisches <code>name=orig</code> &amp; lokales ZIP</h2><p><a href="/">ClipPacker</a> stellt jedes Bild automatisch auf <code>name=orig</code> um und bündelt mehrere Fotos lokal in eine einzige <code>.zip</code>-Datei. Weiterlesen: <a href="/blog/x-video-resolution-and-mp4-guide.html">X-Video-MP4-Guide</a>.</p></div>`,
    ar: `<div class="prose-card"><h2>لماذا يحفظ النقر بالزر الأيمن صوراً مضغوطة؟</h2><p>يعرض <code>x.com</code> عادةً نسخاً مصغرة مثل <code>name=small</code> أو <code>name=medium</code> من <code>pbs.twimg.com</code>، بينما يمنحك <code>name=orig</code> الدقة الأصلية الكاملة.</p><h2>أتمتة <code>name=orig</code> وضغط ZIP محلياً</h2><p>يقوم <a href="/">ClipPacker</a> تلقائياً بترقية جميع الصور إلى <code>name=orig</code> وتجميعها في ملف ZIP واحد داخل متصفحك. اقرأ أيضاً: <a href="/blog/x-video-resolution-and-mp4-guide.html">دليل فيديو MP4</a>.</p></div>`,
    ru: `<div class="prose-card"><h2>Почему правый клик сохраняет сжатые копии</h2><p>Лента <code>x.com</code> загружает миниатюры <code>name=small</code> (680px) или <code>name=medium</code> (1200px) с <code>pbs.twimg.com</code>. Полный оригинал отдаётся только с параметром <code>name=orig</code>.</p><h2>Автоматизация <code>name=orig</code> и локальный ZIP</h2><p><a href="/">ClipPacker</a> автоматически переписывает все фото на <code>name=orig</code> и собирает десятки или сотни оригиналов в один локальный ZIP. Читайте также: <a href="/blog/x-video-resolution-and-mp4-guide.html">Гид по видео MP4</a>.</p></div>`,
    ja: `<div class="prose-card"><h2>右クリック保存で画質が落ちる理由</h2><p><code>x.com</code> のタイムラインでは <code>pbs.twimg.com</code> から <code>name=small</code>（680px）や <code>name=medium</code>（1200px）の縮小版が読み込まれます。元の解像度をそのまま得るには <code>name=orig</code> が必要です。</p><h2><code>name=orig</code> 自動変換とローカル ZIP</h2><p><a href="/">ClipPacker</a> は検出した画像を自動で <code>name=orig</code> に変換し、複数枚をブラウザ内で1つの ZIP にまとめます。関連記事：<a href="/blog/x-video-resolution-and-mp4-guide.html">X 動画 MP4 ガイド</a></p></div>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
