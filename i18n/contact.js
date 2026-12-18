(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>邮件直接联系</h2>
          <p>如有技术支持、Bug 反馈、安全漏洞披露、翻译建议或版权/法律联络，欢迎直接发送邮件：</p>
          <div class="callout tip"><strong>支持邮箱：</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>回复时效：</strong> 1–3 个工作日（支持中文与英文沟通）。</div>
          <p>发送邮件前，你也可以先查看 <a href="/faq.html">常见问题（FAQ）</a> 或 <a href="/guide.html">使用指南</a> 获取即时解答。</p>
        </section>
        <section class="prose-card">
          <h2>如何高效反馈 Bug</h2>
          <p>X 网页端会不定期更新页面结构。如果遇到浮动按钮消失或视频无法识别，在邮件中附上以下信息能帮助我们更快定位修复：</p>
          <ul>
            <li><strong>浏览器及版本：</strong>如 Windows/macOS 上的 Microsoft Edge 131 或 Google Chrome 132。</li>
            <li><strong>ClipPacker 版本号：</strong>可在 <code>edge://extensions</code> 或 <code>chrome://extensions</code> 页面查看。</li>
            <li><strong>页面场景：</strong>问题出现在首页时间线、博主媒体页、单条推文页还是书签页。</li>
            <li><strong>复现步骤：</strong>你点击了什么操作以及实际出现的现象。</li>
          </ul>
          <p><em>提示：请勿在邮件中发送密码、Cookie 或账号 Token，ClipPacker 绝不需要你的任何账号凭证。</em></p>
        </section>
        <section class="prose-card">
          <h2>官方商店评价与建议</h2>
          <ul>
            <li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge 官方加载项商店页面</a></li>
            <li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Google Chrome 官方应用商店页面</a></li>
          </ul>
        </section>`,
    es: `
        <section class="prose-card"><h2>Soporte por correo</h2><div class="callout tip"><strong>Correo de soporte:</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>Tiempo de respuesta:</strong> 1–3 días hábiles.</div><p>Para reportar un error, incluye la versión de tu navegador, la versión de ClipPacker y los pasos para reproducirlo. Nunca envíes contraseñas ni cookies.</p></section>
        <section class="prose-card"><h2>Tiendas oficiales</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Google Chrome Web Store</a></li></ul></section>`,
    fr: `
        <section class="prose-card"><h2>Support par e-mail</h2><div class="callout tip"><strong>E-mail :</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>Délai habituel :</strong> 1 à 3 jours ouvrés.</div><p>Pour signaler un bug, indiquez votre navigateur, la version de ClipPacker et les étapes de reproduction. Ne partagez jamais vos mots de passe ou cookies.</p></section>
        <section class="prose-card"><h2>Boutiques officielles</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a></li></ul></section>`,
    de: `
        <section class="prose-card"><h2>Direkter E-Mail-Support</h2><div class="callout tip"><strong>Support-E-Mail:</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>Antwortzeit:</strong> 1–3 Werktage.</div><p>Bitte nenne bei Fehlerberichten deine Browser-Version, ClipPacker-Version und Schritte zur Reproduktion. Sende niemals Passwörter oder Cookies.</p></section>
        <section class="prose-card"><h2>Offizielle Stores</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons Store</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Google Chrome Web Store</a></li></ul></section>`,
    ar: `
        <section class="prose-card"><h2>الدعم عبر البريد الإلكتروني</h2><div class="callout tip"><strong>بريد الدعم:</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>مدة الرد المعتادة:</strong> 1–3 أيام عمل.</div><p>عند الإبلاغ عن مشكلة، يرجى ذكر إصدار المتصفح وإصدار ClipPacker وخطوات التكرار، وتجنب إرسال أي كلمات مرور أو ملفات تعريف ارتباط.</p></section>
        <section class="prose-card"><h2>المتاجر الرسمية</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">متجر Microsoft Edge</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">سوق Chrome الإلكتروني</a></li></ul></section>`,
    ru: `
        <section class="prose-card"><h2>Поддержка по электронной почте</h2><div class="callout tip"><strong>Email поддержки:</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>Время ответа:</strong> 1–3 рабочих дня.</div><p>Сообщая об ошибке, укажите версию браузера, версию ClipPacker и шаги воспроизведения. Никогда не присылайте пароли или cookies.</p></section>
        <section class="prose-card"><h2>Официальные магазины</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a></li></ul></section>`,
    ja: `
        <section class="prose-card"><h2>メールでのお問い合わせ</h2><div class="callout tip"><strong>サポート窓口：</strong> <a href="mailto:support@clippacker.com">support@clippacker.com</a><br /><strong>返信目安：</strong> 1〜3営業日</div><p>不具合報告の際は、ブラウザのバージョン、ClipPacker のバージョン、再現手順を添えてご連絡ください。パスワードや Cookie は絶対に送信しないでください。</p></section>
        <section class="prose-card"><h2>公式ストア</h2><ul><li><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge アドオンストア</a></li><li><a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome ウェブストア</a></li></ul></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
