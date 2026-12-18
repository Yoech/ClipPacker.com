(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>1. 概述</h2>
          <p>ClipPacker 是一款 100% 免费的 Microsoft Edge 与 Google Chrome 本地浏览器扩展，用于协助用户在浏览 <code>x.com</code> 与 <code>twitter.com</code> 时识别并保存已公开加载的图片与视频。保护隐私是 ClipPacker 的核心基础。</p>
          <h2>2. 不收集任何个人数据</h2>
          <p>ClipPacker <strong>不会</strong>收集、存储、出售或向任何外部服务器与第三方传输您的个人身份信息、浏览历史、账号密码、Cookie 或已下载媒体文件。</p>
          <h2>3. 100% 本地处理与存储机制</h2>
          <ul>
            <li><strong>媒体嗅探与 ZIP 打包：</strong>所有链接识别、清晰度解析与图片 ZIP 压缩均完全在您的本地浏览器内完成。</li>
            <li><strong>本地存储：</strong>您的界面偏好（语言选择、ZIP 开关、侧边栏折叠状态）仅保存在本地 <code>chrome.storage.local</code>；当前标签页嗅探到的媒体记录仅暂存于会话内存 <code>chrome.storage.session</code>，关闭标签页或浏览器后自动清除。</li>
          </ul>
          <h2>4. 浏览器权限说明</h2>
          <ul>
            <li><code>webRequest</code> 与主机权限（<code>x.com</code>、<code>twitter.com</code>、<code>*.twimg.com</code>）：仅用于在当前 X 标签页识别已加载的视频/图片链接，以及在创建 ZIP 时本地拉取所选原图。</li>
            <li><code>downloads</code>：仅用于在您点击下载时将单个文件或 ZIP 压缩包保存至本地下载目录。</li>
            <li><code>tabs</code> 与 <code>storage</code>：用于按标签页隔离嗅探记录并记住本地界面偏好。</li>
          </ul>
          <h2>5. 官网广告说明（Google AdSense）</h2>
          <p>ClipPacker 浏览器扩展本体始终保持 100% 无广告、零追踪；仅 <code>clippacker.com</code> 官网资讯页面可能通过 Google AdSense 展示第三方广告（可能使用 Cookie），您可随时在 <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google 广告设置</a> 中管理或关闭个性化广告。</p>
          <h2 id="disclaimer">6. 免责声明与联系方式</h2>
          <p>ClipPacker 为独立第三方工具，与 X Corp. 无任何关联，仅供个人备份、学习与研究归档。详见独立 <a href="/disclaimer.html">免责声明与版权说明</a> 页面。如有疑问请联系 <a href="mailto:support@clippacker.com">support@clippacker.com</a>。</p>
        </section>`,
    es: `<section class="prose-card"><h2>Política de privacidad</h2><p>ClipPacker no recopila, almacena ni transmite datos personales, historial, cookies ni archivos descargados a ningún servidor externo. Toda la detección de medios y la creación de archivos ZIP ocurren 100% en local dentro del navegador. Las preferencias se guardan en <code>chrome.storage.local</code> y las listas por pestaña en <code>chrome.storage.session</code> (se borran al cerrar la pestaña). La extensión no tiene anuncios; solo el sitio web <code>clippacker.com</code> puede mostrar anuncios de Google AdSense. Ver también <a href="/disclaimer.html">Aviso legal</a>.</p></section>`,
    fr: `<section class="prose-card"><h2>Politique de confidentialité</h2><p>ClipPacker ne collecte, ne stocke et ne transmet aucune donnée personnelle, historique, cookie ou média vers un serveur externe. Tout le traitement et la création d'archives ZIP sont 100% locaux. Les préférences restent dans <code>chrome.storage.local</code> et la session d'onglet dans <code>chrome.storage.session</code>. L'extension est sans publicité ; seul le site <code>clippacker.com</code> peut afficher Google AdSense. Voir aussi les <a href="/disclaimer.html">Mentions légales</a>.</p></section>`,
    de: `<section class="prose-card"><h2>Datenschutzerklärung</h2><p>ClipPacker sammelt, speichert oder überträgt keine personenbezogenen Daten, Verläufe, Cookies oder Downloads an externe Server. Medienerkennung und ZIP-Erstellung erfolgen zu 100% lokal im Browser. Einstellungen liegen in <code>chrome.storage.local</code>, Tab-Daten nur temporär in <code>chrome.storage.session</code>. Die Erweiterung ist werbefrei; nur <code>clippacker.com</code> kann Google AdSense anzeigen. Siehe auch <a href="/disclaimer.html">Haftungsausschluss</a>.</p></section>`,
    ar: `<section class="prose-card"><h2>سياسة الخصوصية</h2><p>لا يجمع ClipPacker أو يخزن أو يرسل أي بيانات شخصية أو سجل تصفح أو ملفات تعريف ارتباط إلى أي خادم خارجي. تتم جميع عمليات اكتشاف الوسائط وضغط ZIP محلياً 100% داخل متصفحك، وتُمسح بيانات الجلسة فور إغلاق التبويب. الإضافة خالية من الإعلانات تماماً، بينما قد يعرض موقع <code>clippacker.com</code> إعلانات Google AdSense. راجع أيضاً <a href="/disclaimer.html">إخلاء المسؤولية</a>.</p></section>`,
    ru: `<section class="prose-card"><h2>Политика конфиденциальности</h2><p>ClipPacker не собирает, не хранит и не передаёт личные данные, историю браузера, cookies или скачанные файлы на внешние серверы. Вся обработка и создание ZIP выполняются на 100% локально. Настройки хранятся в <code>chrome.storage.local</code>, а данные вкладок — временно в <code>chrome.storage.session</code>. Само расширение без рекламы; только сайт <code>clippacker.com</code> может показывать Google AdSense. См. также <a href="/disclaimer.html">Отказ от ответственности</a>.</p></section>`,
    ja: `<section class="prose-card"><h2>プライバシーポリシー</h2><p>ClipPacker は個人情報・閲覧履歴・Cookie・ダウンロードメディアを外部サーバーへ一切収集・送信しません。メディア検出と ZIP 作成は 100% ブラウザ内でローカル処理され、タブの検出データは <code>chrome.storage.session</code> に一時保存後、タブを閉じると自動消去されます。拡張機能本体は完全無広告で、<code>clippacker.com</code> のみ Google AdSense 広告を表示する場合があります。<a href="/disclaimer.html">免責事項</a>もあわせてご確認ください。</p></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
