(function () {
  const body = {
    zh: `
        <div class="prose-card">
          <h2>X 如何转码上传的视频？</h2>
          <p>创作者上传视频后，X 会在 <code>video.twimg.com</code> 生成两类流：供网页自适应切换码率的 <strong>HLS 分片流（<code>.m3u8</code>）</strong>，以及适合直接保存与剪辑的<strong>多档位渐进式 MP4（H.264 + AAC）</strong>。</p>
          <h2>常见分辨率与码率档位</h2>
          <div class="table-wrap"><table><thead><tr><th>档位</th><th>16:9 常见尺寸</th><th>1:1 方形尺寸</th><th>参考码率</th><th>适用场景</th></tr></thead><tbody>
            <tr><td><strong>低清（SD）</strong></td><td><code>480×270</code> / <code>640×360</code></td><td><code>320×320</code></td><td>~256–632 kbps</td><td>弱网快速分享</td></tr>
            <tr><td><strong>标清（720p）</strong></td><td><code>1280×720</code></td><td><code>720×720</code></td><td>~832–2176 kbps</td><td>画质与体积均衡</td></tr>
            <tr><td><strong>高清（1080p）</strong></td><td><code>1920×1080</code></td><td><code>1080×1080</code></td><td>~4000–10000+ kbps</td><td>素材归档、录屏与动效参考</td></tr>
          </tbody></table></div>
          <h2>为什么码率与分辨率同样重要？</h2>
          <p>同样标称 <code>1280×720</code> 的视频，高码率与低码率的清晰度差距巨大。普通工具往往只抓第一条遇到的低清流，而 <a href="/">ClipPacker</a> 会将同一视频的全部 MP4 变体去重合并，默认选中<strong>最高码率 MP4</strong>，同时保留清晰度下拉框供你按需降档。</p>
          <div class="callout"><strong>关于 X 动图（GIF）：</strong>X 会将上传的 GIF 自动转码为轻量循环 MP4，ClipPacker 可直接捕获并保存为标准 <code>.mp4</code> 文件。</div>
          <p><strong>延伸阅读：</strong><a href="/blog/browser-extension-vs-online-downloader-privacy.html">本地浏览器扩展 vs 在线下载站深度对比</a>。</p>
        </div>
        <section class="cta-banner"><h2>无重复、多分辨率 MP4 一键下载</h2><p>自动选中最高码率 MP4，随时下拉切换清晰度。</p><div class="cta-row"><a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">添加到 Microsoft Edge</a><a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">添加到 Google Chrome</a></div></section>`,
    es: `<div class="prose-card"><h2>Cómo procesa X los videos</h2><p>X genera listas HLS y varios archivos MP4 progresivos (360p, 720p, 1080p) en <code>video.twimg.com</code>. Además de la resolución, el <strong>bitrate</strong> determina la nitidez en escenas con movimiento.</p><h2>Deduplicación inteligente en ClipPacker</h2><p><a href="/">ClipPacker</a> agrupa todas las variantes de un mismo video en una sola tarjeta, preselecciona el MP4 de mayor bitrate y permite elegir una resolución menor cuando necesites archivos más ligeros. Ver también: <a href="/blog/browser-extension-vs-online-downloader-privacy.html">Extensión vs. descargadores web</a>.</p></div>`,
    fr: `<div class="prose-card"><h2>Comment X encode les vidéos</h2><p>X génère des flux HLS et plusieurs variantes MP4 progressives (360p, 720p, 1080p) sur <code>video.twimg.com</code>. Le <strong>débit (bitrate)</strong> compte autant que la résolution pour la netteté.</p><h2>Déduplication intelligente avec ClipPacker</h2><p><a href="/">ClipPacker</a> fusionne toutes les résolutions d'une même vidéo, présélectionne le meilleur débit MP4 et laisse changer de qualité dans un menu déroulant. Lire aussi : <a href="/blog/browser-extension-vs-online-downloader-privacy.html">Extension locale vs sites web</a>.</p></div>`,
    de: `<div class="prose-card"><h2>Wie X Videos transkodiert</h2><p>X erstellt HLS-Streams sowie mehrere progressive MP4-Stufen (360p, 720p, 1080p) auf <code>video.twimg.com</code>. Neben der Auflösung entscheidet vor allem die <strong>Bitrate</strong> über die Bildschärfe.</p><h2>Deduplizierung mit ClipPacker</h2><p><a href="/">ClipPacker</a> bündelt alle Varianten eines Videos in einer Karte, wählt standardmäßig die höchste MP4-Bitrate und bietet ein Dropdown für kleinere Größen. Weiterlesen: <a href="/blog/browser-extension-vs-online-downloader-privacy.html">Erweiterung vs. Web-Downloader</a>.</p></div>`,
    ar: `<div class="prose-card"><h2>كيف يعالج X الفيديوهات؟</h2><p>ينشئ X بث HLS وعدة ملفات MP4 بدقات مختلفة (360p و720p و1080p) على <code>video.twimg.com</code>، ويؤثر معدل البت بشكل مباشر على وضوح المشاهد السريعة.</p><h2>إزالة التكرار الذكية في ClipPacker</h2><p>يدمج <a href="/">ClipPacker</a> جميع دقات الفيديو في بطاقة واحدة مع تحديد أعلى جودة MP4 افتراضياً وإتاحة التبديل بين الدقات. اقرأ أيضاً: <a href="/blog/browser-extension-vs-online-downloader-privacy.html">الإضافة المحلية مقابل المواقع</a>.</p></div>`,
    ru: `<div class="prose-card"><h2>Как X кодирует видео</h2><p>На <code>video.twimg.com</code> создаются потоки HLS и несколько вариантов MP4 (360p, 720p, 1080p). На чёткость влияет не только разрешение, но и <strong>битрейт</strong>.</p><h2>Дедупликация в ClipPacker</h2><p><a href="/">ClipPacker</a> объединяет все варианты одного видео в одну карточку, выбирает максимальный битрейт по умолчанию и позволяет переключить качество в списке. Далее: <a href="/blog/browser-extension-vs-online-downloader-privacy.html">Расширение vs онлайн-сайты</a>.</p></div>`,
    ja: `<div class="prose-card"><h2>X の動画エンコードとビットレートの仕組み</h2><p><code>video.twimg.com</code> では HLS 配信と複数のプログレッシブ MP4（360p・720p・1080p）が生成されます。解像度だけでなく<strong>ビットレート</strong>が高いほど動きの激しい映像も鮮明になります。</p><h2>ClipPacker の重複統合と解像度選択</h2><p><a href="/">ClipPacker</a> は同一動画の複数バリエーションを1枚にまとめ、最高ビットレート MP4 を自動選択しつつ、プルダウンで別解像度にも切り替えられます。関連記事：<a href="/blog/browser-extension-vs-online-downloader-privacy.html">ローカル拡張 vs オンラインサイト比較</a></p></div>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
