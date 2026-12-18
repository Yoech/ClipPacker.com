(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>1. 条款接受</h2>
          <p>安装或使用 ClipPacker 浏览器扩展（下称「本扩展」）或访问 <code>clippacker.com</code>（下称「本网站」），即表示您同意遵守本服务条款及我们的 <a href="/privacy.html">隐私政策</a>。如不同意，请停止使用。</p>
          <h2>2. 工具说明</h2>
          <p>ClipPacker 是一款免费、本地优先的 Microsoft Edge / Google Chrome 扩展，用于在您浏览 <code>x.com</code> 与 <code>twitter.com</code> 时识别页面中已公开加载的媒体并提供单文件保存或本地 ZIP 打包。ClipPacker 不托管、存储或分发任何第三方媒体文件。</p>
          <h2>3. 独立第三方声明</h2>
          <p>ClipPacker 为独立开发项目，与 X Corp.（原 Twitter）无任何关联、赞助或官方授权关系。所有商标归各自权利人所有。</p>
          <h2>4. 合规与个人使用原则</h2>
          <ul>
            <li>遵守您所在司法管辖区的版权、知识产权与隐私保护法律法规；</li>
            <li>遵守 X 平台的服务条款与社区政策；</li>
            <li>不得用于抓取私密账号、绕过付费墙或未经授权二次分发、商业利用受版权保护的作品。</li>
          </ul>
          <h2>5. 免责与责任限制</h2>
          <p>本扩展及本网站按「现状」与「可用」基础提供，不作任何明示或默示担保。因第三方网站改版导致的中断或因用户违规使用引发的责任，ClipPacker 及其开发者不承担任何间接或连带损失。详情请同时查阅 <a href="/disclaimer.html">免责声明</a>。</p>
          <h2>6. 联系方式</h2>
          <p>对本条款有任何疑问，请通过 <a href="/contact.html">联系与支持</a> 或发送邮件至 <a href="mailto:support@clippacker.com">support@clippacker.com</a>。</p>
        </section>`,
    es: `<section class="prose-card"><h2>Términos de uso</h2><p>Al instalar ClipPacker o visitar <code>clippacker.com</code>, aceptas estos términos y nuestra <a href="/privacy.html">Política de privacidad</a>. ClipPacker es una herramienta local independiente no afiliada a X Corp., destinada únicamente a respaldo personal y estudio lícito respetando siempre los derechos de autor. Se proporciona «tal cual» sin garantías. Contacto: <a href="mailto:support@clippacker.com">support@clippacker.com</a>.</p></section>`,
    fr: `<section class="prose-card"><h2>Conditions d'utilisation</h2><p>En utilisant ClipPacker ou <code>clippacker.com</code>, vous acceptez ces conditions et notre <a href="/privacy.html">Politique de confidentialité</a>. Outil local indépendant non affilié à X Corp., réservé à un usage personnel légal dans le respect du droit d'auteur, fourni « en l'état ». Contact : <a href="mailto:support@clippacker.com">support@clippacker.com</a>.</p></section>`,
    de: `<section class="prose-card"><h2>Nutzungsbedingungen</h2><p>Mit der Nutzung von ClipPacker oder <code>clippacker.com</code> stimmst du diesen Bedingungen und unserer <a href="/privacy.html">Datenschutzerklärung</a> zu. Unabhängiges lokales Tool ohne Verbindung zu X Corp., ausschließlich für rechtmäßige private Backups unter Wahrung des Urheberrechts. Bereitstellung erfolgt „wie besehen“. Kontakt: <a href="mailto:support@clippacker.com">support@clippacker.com</a>.</p></section>`,
    ar: `<section class="prose-card"><h2>شروط الاستخدام</h2><p>باستخدام ClipPacker أو موقع <code>clippacker.com</code> فإنك توافق على هذه الشروط و<a href="/privacy.html">سياسة الخصوصية</a>. الأداة مستقلة تماماً وغير مرتبطة بـ X Corp. ومخصصة للنسخ الاحتياطي الشخصي والدراسة القانونية مع احترام حقوق النشر. للتواصل: <a href="mailto:support@clippacker.com">support@clippacker.com</a>.</p></section>`,
    ru: `<section class="prose-card"><h2>Условия использования</h2><p>Используя ClipPacker или сайт <code>clippacker.com</code>, вы соглашаетесь с данными условиями и <a href="/privacy.html">Политикой конфиденциальности</a>. Независимый локальный инструмент, не связанный с X Corp., предназначенный только для законного личного архивирования с соблюдением авторских прав. Контакт: <a href="mailto:support@clippacker.com">support@clippacker.com</a>.</p></section>`,
    ja: `<section class="prose-card"><h2>利用規約</h2><p>ClipPacker または <code>clippacker.com</code> を利用することで、本規約および <a href="/privacy.html">プライバシーポリシー</a> に同意したものとみなされます。本ツールは X Corp. とは無関係の独立したローカル拡張機能であり、著作権法および X の利用規約を遵守した個人的なバックアップ・学習用途に限定して提供されます。お問い合わせ：<a href="mailto:support@clippacker.com">support@clippacker.com</a></p></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
