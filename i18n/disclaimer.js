(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>1. 独立第三方软件声明（与 X Corp. 无任何关联）</h2>
          <p>ClipPacker 是一款独立开发的免费第三方浏览器扩展与资讯网站，与 X Corp.（原 Twitter, Inc.）及其任何子公司均无隶属、赞助、背书或官方授权关系。页面中提及的「X」「Twitter」及相关标识仅用于说明兼容性，商标权归各自权利人所有。</p>
          <h2>2. 不托管、不分发任何第三方媒体</h2>
          <p>ClipPacker 不设任何外部媒体存储、镜像、索引或代理服务器。扩展 100% 在您的本地浏览器内运行，仅作用于您当前浏览 <code>x.com</code> 与 <code>twitter.com</code> 会话中已公开加载的媒体资源。</p>
          <h2>3. 版权与知识产权责任</h2>
          <p>X 平台上发布的所有图片、视频及其他媒体版权均归原作者或相应权利人所有。ClipPacker 仅供合法的个人备份、离线学习、学术研究及保存您自有或已获授权归档的内容。</p>
          <ul>
            <li>您有责任自行核实下载与使用行为是否符合当地版权法、合理使用原则及 X 平台服务条款；</li>
            <li>未经版权方明确授权，严禁将下载内容用于二次分发、转售或商业利用。</li>
          </ul>
          <h2>4. 无担保声明（「按现状」提供）</h2>
          <p>ClipPacker 扩展及 <code>clippacker.com</code> 全部技术指南均按「现状」与「可用」基础提供，不作任何明示或默示担保。因第三方平台改版导致的兼容性波动，我们会尽力跟进修复但不承诺持续不间断可用。</p>
          <h2>5. 相关政策与版权联络</h2>
          <p>请同时查阅我们的 <a href="/privacy.html">隐私政策</a> 与 <a href="/terms.html">服务条款</a>。如权利人对本网站有任何咨询或通知，请发送邮件至 <a href="mailto:support@clippacker.com">support@clippacker.com</a> 或通过 <a href="/contact.html">联系与支持</a> 页面联络。</p>
        </section>`,
    es: `<section class="prose-card"><h2>Aviso legal y derechos de autor</h2><p>ClipPacker es una herramienta independiente no afiliada a X Corp., no aloja ni distribuye archivos de terceros y funciona 100% en local. Todo el contenido descargado pertenece a sus respectivos creadores y debe usarse únicamente para respaldo personal, estudio e investigación legal. Consulta también <a href="/privacy.html">Privacidad</a> y <a href="/terms.html">Términos</a>.</p></section>`,
    fr: `<section class="prose-card"><h2>Mentions légales et droit d'auteur</h2><p>ClipPacker est un outil tiers indépendant non affilié à X Corp., n'héberge aucun média tiers et fonctionne 100% en local. Tous les médias appartiennent à leurs auteurs respectifs et doivent être utilisés uniquement à des fins personnelles légales. Voir aussi <a href="/privacy.html">Confidentialité</a> et <a href="/terms.html">Conditions</a>.</p></section>`,
    de: `<section class="prose-card"><h2>Haftungsausschluss &amp; Urheberrecht</h2><p>ClipPacker ist eine unabhängige Software ohne Verbindung zu X Corp., hostet keine fremden Medien und arbeitet zu 100% lokal. Alle Rechte an Medien liegen bei den jeweiligen Urhebern; Downloads dienen ausschließlich privaten Backups und rechtmäßigen Studienzwecken. Siehe auch <a href="/privacy.html">Datenschutz</a> und <a href="/terms.html">Nutzungsbedingungen</a>.</p></section>`,
    ar: `<section class="prose-card"><h2>إخلاء المسؤولية وحقوق النشر</h2><p>ClipPacker أداة مستقلة تماماً غير مرتبطة بـ X Corp. ولا تستضيف أو توزع أي ملفات وسائط وتعمل محلياً 100%. تعود حقوق جميع الوسائط لأصحابها الأصليين ويجب اقتصار الاستخدام على النسخ الاحتياطي الشخصي والدراسة القانونية. راجع <a href="/privacy.html">الخصوصية</a> و<a href="/terms.html">الشروط</a>.</p></section>`,
    ru: `<section class="prose-card"><h2>Отказ от ответственности и авторские права</h2><p>ClipPacker — независимый инструмент, не связанный с X Corp., не размещает чужие файлы и работает 100% локально. Все права на медиа принадлежат их авторам; использование допускается только для личного архива и обучения. См. <a href="/privacy.html">Конфиденциальность</a> и <a href="/terms.html">Условия</a>.</p></section>`,
    ja: `<section class="prose-card"><h2>免責事項・著作権について</h2><p>ClipPacker は X Corp. と無関係の独立したローカル拡張機能であり、第三者のメディアを一切ホスト・配布しません。すべての画像・動画の著作権は元の権利者に帰属します。個人的なバックアップや学習・研究の範囲で適法にご利用ください。<a href="/privacy.html">プライバシーポリシー</a>および<a href="/terms.html">利用規約</a>もあわせてご確認ください。</p></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
