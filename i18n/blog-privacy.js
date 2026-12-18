(function () {
  const body = {
    zh: `
        <div class="prose-card">
          <h2>在线视频下载网站背后的真实运作方式</h2>
          <p>当你把 <code>x.com</code> 推文链接粘贴到在线下载站时，你的推文 URL、IP 地址与浏览器信息都会发给第三方后端服务器。由于成千上万用户共用少量机房 IP，在线站经常遭遇三大顽疾：<strong>X 接口限流导致频繁报错</strong>、<strong>弹窗跳转与假下载按钮</strong>，以及<strong>无法批量 ZIP 打包多图长推文</strong>。</p>
          <h2>本地优先浏览器扩展的优势</h2>
          <p>像 <a href="/">ClipPacker</a> 这样的本地扩展完全省去了中间服务器：既然你的浏览器本身已经在 <code>x.com</code> 加载了图片与视频，扩展只需在当前标签页被动捕获直链，并在本地内存完成原图拉取与 ZIP 压缩，既更快又零外泄。</p>
          <h2>如何 4 步自行审计一款扩展是否安全？</h2>
          <ol>
            <li><strong>检查主机权限范围：</strong>只应申请 <code>x.com</code>、<code>twitter.com</code> 与 <code>*.twimg.com</code>，绝不该要求「读取和更改你在所有网站上的数据」。</li>
            <li><strong>用 DevTools 查看网络请求：</strong>在 <code>chrome://extensions</code> 打开扩展 Service Worker 控制台，确认它只在下载时访问 <code>twimg.com</code>，没有未知域名上报。</li>
            <li><strong>认准官方商店分发：</strong>仅从 Chrome 应用商店或 Microsoft Edge 加载项商店安装，确保通过 Manifest V3 审核。</li>
            <li><strong>核对隐私政策：</strong>确认使用 <code>chrome.storage.session</code> 临时存储且关闭标签页自动清理。</li>
          </ol>
          <p><strong>延伸阅读：</strong><a href="/blog/organizing-archiving-x-media-collections.html">高效归档 X 长推文研究资料与设计图库的实战工作流</a>。</p>
        </div>
        <section class="cta-banner"><h2>体验 100% 本地 X 媒体保存</h2><p>无外部服务器、无链接复制粘贴、扩展内零广告。</p><div class="cta-row"><a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">添加到 Microsoft Edge</a><a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">添加到 Google Chrome</a></div></section>`,
    es: `<div class="prose-card"><h2>Extensión local frente a sitios web</h2><p>Los sitios web registran tus enlaces e IP, fallan por límites de X y suelen mostrar pop-ups. Una extensión local como <a href="/">ClipPacker</a> procesa todo en tu navegador sin servidor externo y permite crear archivos ZIP por lotes.</p><h2>Cómo auditar permisos</h2><p>Verifica siempre que la extensión solo pida acceso a <code>x.com</code>, <code>twitter.com</code> y <code>*.twimg.com</code> y provenga de las tiendas oficiales de Edge o Chrome. Siguiente: <a href="/blog/organizing-archiving-x-media-collections.html">Flujo de archivado</a>.</p></div>`,
    fr: `<div class="prose-card"><h2>Extension locale vs sites en ligne</h2><p>Les sites de téléchargement journalisent vos URLs et subissent les blocages d'API. Une extension locale comme <a href="/">ClipPacker</a> fonctionne sans serveur tiers, sans pop-ups et crée vos archives ZIP directement dans le navigateur.</p><h2>Auditer les permissions</h2><p>Vérifiez toujours que les permissions sont limitées à <code>x.com</code>, <code>twitter.com</code> et <code>*.twimg.com</code>. Lire ensuite : <a href="/blog/organizing-archiving-x-media-collections.html">Archiver vos collections X</a>.</p></div>`,
    de: `<div class="prose-card"><h2>Lokale Erweiterung vs. Web-Downloader</h2><p>Online-Downloader protokollieren URLs, scheitern oft an X-Limits und blenden Pop-ups ein. Eine lokale Erweiterung wie <a href="/">ClipPacker</a> arbeitet ohne fremden Server direkt im Browser und erstellt lokale ZIP-Archive.</p><h2>Berechtigungen prüfen</h2><p>Achte darauf, dass nur Zugriff auf <code>x.com</code>, <code>twitter.com</code> und <code>*.twimg.com</code> verlangt wird. Weiterlesen: <a href="/blog/organizing-archiving-x-media-collections.html">Archivierungs-Workflow</a>.</p></div>`,
    ar: `<div class="prose-card"><h2>الإضافة المحلية مقابل مواقع التنزيل</h2><p>مواقع التنزيل تسجل الروابط وتتعطل بسبب قيود X وتمتلئ بالنوافذ المنبثقة، بينما تعمل الإضافة المحلية مثل <a href="/">ClipPacker</a> داخل متصفحك بالكامل دون خادم خارجي مع دعم ZIP.</p><h2>كيف تراجع الأذونات بأمان؟</h2><p>تأكد من اقتصار الأذونات على <code>x.com</code> و<code>twitter.com</code> و<code>*.twimg.com</code> فقط ومن التثبيت عبر المتاجر الرسمية. اقرأ أيضاً: <a href="/blog/organizing-archiving-x-media-collections.html">سير عمل الأرشفة</a>.</p></div>`,
    ru: `<div class="prose-card"><h2>Локальное расширение против веб-сайтов</h2><p>Онлайн-загрузчики логируют URL и IP, часто ломаются из-за лимитов X и показывают всплывающую рекламу. Локальное расширение <a href="/">ClipPacker</a> работает без сторонних серверов и собирает ZIP прямо в браузере.</p><h2>Проверка прав доступа</h2><p>Убедитесь, что расширение запрашивает доступ только к <code>x.com</code>, <code>twitter.com</code> и <code>*.twimg.com</code>. Далее: <a href="/blog/organizing-archiving-x-media-collections.html">Рабочий процесс архивирования</a>.</p></div>`,
    ja: `<div class="prose-card"><h2>ローカル拡張機能とオンラインサイトの違い</h2><p>Web 保存サイトは URL や IP が外部サーバーへ送信され、API 制限やポップアップ広告のリスクがあります。<a href="/">ClipPacker</a> のようなローカル拡張機能はブラウザ内で完結し、高速・安全に一括 ZIP 保存できます。</p><h2>拡張機能の権限チェック方法</h2><p>ホスト権限が <code>x.com</code>・<code>twitter.com</code>・<code>*.twimg.com</code> のみに限定されているか、公式ストア配信かを必ず確認しましょう。関連記事：<a href="/blog/organizing-archiving-x-media-collections.html">アーカイブ整理ワークフロー</a></p></div>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
