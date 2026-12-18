(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>为什么要打造 ClipPacker？</h2>
          <p>在 X（原 Twitter）上整理设计灵感、新闻资料、开源研究或备份个人图文时，大家常遇到三个痛点：右键另存为拿到的只是压缩缩略图；保存 20 张图的长推文要重复点击二十次；多数所谓「免费」在线视频下载站充斥弹窗广告、解析限流与第三方追踪。</p>
          <p>ClipPacker 正是为了提供干净透明的替代方案而生：一款轻量级 Manifest V3 本地扩展，直接在你的浏览器会话中自动保存 <code>name=orig</code> 无损原图与多清晰度 MP4 视频，并支持一键本地打包 ZIP，全程永久免费。</p>
        </section>
        <section class="prose-card">
          <h2>我们的核心工程原则</h2>
          <div class="card-grid" style="margin-bottom:0; margin-top:16px;">
            <div class="info-card"><span class="tag">隐私</span><h3>100% 本地优先架构</h3><p>不设抓取或代理服务器，所有媒体链接识别与 ZIP 打包均严格在本地浏览器内存中完成。</p></div>
            <div class="info-card"><span class="tag">画质</span><h3>绝不妥协的原始画质</h3><p>图片自动升级为 <code>name=orig</code>，视频自动去重并默认选中最高码率 MP4 流。</p></div>
            <div class="info-card"><span class="tag">全球化</span><h3>面向全球多语言用户</h3><p>内置 8 国原生界面语言（含阿拉伯语完整 RTL 右向左排版），自动匹配浏览器语言。</p></div>
            <div class="info-card"><span class="tag">独立开发</span><h3>扩展永久免费、模式透明</h3><p>扩展本体无订阅、无次数限制、零注入广告；仅 <code>clippacker.com</code> 资讯官网通过标准网页广告维持运营。</p></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>尊重创作者与合规使用</h2>
          <p>ClipPacker 为独立第三方工具，与 X Corp. 无任何隶属或授权关系。本工具仅作用于你浏览器中已公开加载的媒体，请尊重创作者知识产权，下载内容仅用于个人备份、学习与合规研究。</p>
        </section>
        <section class="cta-banner"><h2>探索 ClipPacker</h2><p>阅读完整使用指南，或随时联系我们交流建议。</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html">阅读使用指南</a><a class="btn btn-secondary" href="/contact.html">联系我们</a></div></section>`,
    es: `
        <section class="prose-card"><h2>Por qué existe ClipPacker</h2><p>ClipPacker nació como una alternativa limpia, gratuita y 100% local frente a descargadores web llenos de anuncios emergentes, límites de API y miniaturas comprimidas. Funciona directamente en tu navegador para guardar fotos <code>name=orig</code> en ZIP y videos MP4 en varias resoluciones.</p></section>
        <section class="prose-card"><h2>Principios de ingeniería</h2><ul><li><strong>100% local y privado:</strong> Sin servidores externos ni rastreo.</li><li><strong>Calidad original:</strong> Mejora automática a <code>name=orig</code> y máxima calidad MP4 por defecto.</li><li><strong>8 idiomas nativos:</strong> Incluyendo diseño RTL completo para árabe.</li></ul></section>
        <section class="prose-card"><h2>Respeto a los creadores</h2><p>ClipPacker es una herramienta independiente no afiliada a X Corp. Respeta siempre los derechos de autor y utiliza los archivos solo para respaldo personal y estudio.</p></section>`,
    fr: `
        <section class="prose-card"><h2>Pourquoi ClipPacker existe</h2><p>ClipPacker a été conçu comme une alternative propre, gratuite et 100% locale aux sites de téléchargement remplis de pop-ups et de limites d'API. Tout s'exécute localement dans Chrome et Edge pour enregistrer les photos <code>name=orig</code> en ZIP et les vidéos MP4 multi-résolutions.</p></section>
        <section class="prose-card"><h2>Nos principes</h2><ul><li><strong>Architecture locale :</strong> Aucun serveur externe, aucun suivi.</li><li><strong>Fidélité maximale :</strong> Upgrade automatique <code>name=orig</code> et meilleur débit MP4.</li><li><strong>8 langues intégrées :</strong> Avec prise en charge RTL complète pour l'arabe.</li></ul></section>
        <section class="prose-card"><h2>Respect des créateurs</h2><p>ClipPacker est un outil tiers indépendant, non affilié à X Corp. Merci de respecter les droits d'auteur et de réserver les téléchargements à un usage personnel légal.</p></section>`,
    de: `
        <section class="prose-card"><h2>Warum es ClipPacker gibt</h2><p>ClipPacker wurde als saubere, dauerhaft kostenlose und 100% lokale Alternative zu werbeüberladenen Web-Downloadern entwickelt. Bilder werden automatisch als <code>name=orig</code> im ZIP gebündelt und MP4-Videos in mehreren Auflösungen gespeichert.</p></section>
        <section class="prose-card"><h2>Unsere Prinzipien</h2><ul><li><strong>100% Lokal:</strong> Keine externen Server, kein Tracking.</li><li><strong>Originalqualität:</strong> Automatisches <code>name=orig</code> und höchste MP4-Bitrate vorausgewählt.</li><li><strong>8 Sprachen:</strong> Inklusive nativer RTL-Unterstützung für Arabisch.</li></ul></section>
        <section class="prose-card"><h2>Respekt gegenüber Urhebern</h2><p>ClipPacker ist ein unabhängiges Tool ohne Verbindung zu X Corp. Bitte respektiere Urheberrechte und nutze Downloads nur für private Backups und Studienzwecke.</p></section>`,
    ar: `
        <section class="prose-card"><h2>لماذا أنشأنا ClipPacker؟</h2><p>صُمم ClipPacker كبديل نظيف ومجاني ومحلي 100% لمواقع التنزيل المليئة بالإعلانات المنبثقة والقيود، ليتيح حفظ الصور الأصلية <code>name=orig</code> في ملف ZIP وفيديوهات MP4 بدقات متعددة مباشرة داخل متصفحك.</p></section>
        <section class="prose-card"><h2>مبادئنا الهندسية</h2><ul><li><strong>خصوصية محلية 100%:</strong> بلا خوادم خارجية أو تتبع.</li><li><strong>أعلى جودة:</strong> ترقية تلقائية للصور الأصلية وأعلى معدل بت لفيديوهات MP4.</li><li><strong>دعم عالمي:</strong> 8 لغات مدمجة مع تخطيط RTL كامل للعربية.</li></ul></section>
        <section class="prose-card"><h2>احترام المبدعين</h2><p>ClipPacker أداة مستقلة غير مرتبطة بـ X Corp. يرجى احترام حقوق الملكية الفكرية واقتصار الاستخدام على النسخ الاحتياطي الشخصي والدراسة.</p></section>`,
    ru: `
        <section class="prose-card"><h2>Зачем создан ClipPacker</h2><p>ClipPacker создан как чистая, бесплатная и на 100% локальная альтернатива веб-загрузчикам с навязчивой рекламой и лимитами API. Расширение сохраняет оригинальные фото <code>name=orig</code> в ZIP и MP4-видео прямо в браузере.</p></section>
        <section class="prose-card"><h2>Наши принципы</h2><ul><li><strong>100% локально:</strong> Без внешних серверов и трекеров.</li><li><strong>Максимальное качество:</strong> Авто-перевод в <code>name=orig</code> и лучший битрейт MP4.</li><li><strong>8 языков:</strong> Включая полноценный RTL для арабского.</li></ul></section>
        <section class="prose-card"><h2>Уважение к авторам</h2><p>ClipPacker — независимый инструмент, не связанный с X Corp. Пожалуйста, соблюдайте авторские права и используйте загрузки только для личного архива и обучения.</p></section>`,
    ja: `
        <section class="prose-card"><h2>ClipPacker を開発した理由</h2><p>広告だらけの外部保存サイトや API 制限、圧縮サムネイルの悩みを解消するため、100% 無料・完全ローカルで動作する Chrome / Edge 拡張機能として開発しました。<code>name=orig</code> 原画の ZIP 一括保存と複数解像度 MP4 保存をブラウザ内だけで完結できます。</p></section>
        <section class="prose-card"><h2>設計ポリシー</h2><ul><li><strong>100% ローカル処理：</strong>外部サーバーなし・追跡なし。</li><li><strong>最高品質を標準に：</strong>画像は自動で <code>name=orig</code>、動画は最高ビットレート MP4 を自動選択。</li><li><strong>8言語ネイティブ対応：</strong>アラビア語 RTL を含む 8 言語に対応。</li></ul></section>
        <section class="prose-card"><h2>クリエイターへの配慮</h2><p>ClipPacker は X Corp. とは無関係の独立したツールです。著作権を尊重し、個人的なバックアップや学習・研究の範囲でご利用ください。</p></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
