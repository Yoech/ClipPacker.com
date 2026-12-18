(function () {
  const body = {
    zh: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · 最新版本</span><span class="release-date">2026 年 11 月</span></div>
          <h3>8 国语言本地化、阿拉伯语完整 RTL 与并发 ZIP 提速</h3>
          <ul>
            <li><strong>内置 8 国语言：</strong>新增浏览器语言自动识别与即时切换，完整支持英语、简体中文、西班牙语、法语、德语、阿拉伯语、俄语、日语。</li>
            <li><strong>完整 RTL 排版：</strong>为阿拉伯语用户实现原生右向左镜像布局，覆盖侧边栏、下拉菜单与媒体卡片。</li>
            <li><strong>本地 ZIP 并发提速：</strong>优化 <code>pbs.twimg.com</code> 原图并发拉取策略，打包 100+ 张原图时内存占用更低、速度更快。</li>
            <li><strong>智能侧边栏折叠优化：</strong>改进窄屏分屏窗口下的自动贴边折叠与实时数量角标展示。</li>
          </ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">2026 年 10 月</span></div>
          <h3>多分辨率 MP4 视频去重与一键组合下载</h3>
          <ul>
            <li><strong>智能视频去重：</strong>将同一条推文视频的多个 MP4 清晰度流合并为单条卡片，并提供独立清晰度下拉框。</li>
            <li><strong>默认最高码率：</strong>自动优先选中最高分辨率 MP4，同时允许按需切换更小体积的档位。</li>
            <li><strong>组合导出模式：</strong>同时勾选图片和视频时，图片自动打包为一个 ZIP，视频则直接下载 MP4。</li>
            <li><strong>标签页会话隔离：</strong>采用 <code>chrome.storage.session</code> 隔离每个标签页的媒体列表，关闭标签页自动释放内存。</li>
          </ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">2026 年 9 月</span></div>
          <h3>媒体右上角浮动按钮与强制原图升级</h3>
          <ul>
            <li><strong>浮动快捷按钮：</strong>在 <code>x.com</code> 每张图片和视频右上角新增蓝色一键下载按钮（悬停亮橙）。</li>
            <li><strong>强制 <code>name=orig</code> 原图：</strong>全面升级 <code>pbs.twimg.com</code> 链接，单图与 ZIP 均保存无损原图。</li>
            <li><strong>实时筛选标签：</strong>在右侧面板新增「全部 / 视频 / 图片」实时计数筛选。</li>
          </ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">2026 年 8 月</span></div>
          <h3>首个公开版本上线 Edge 与 Chrome 商店</h3>
          <ul>
            <li>基于 Manifest V3 正式上线 Microsoft Edge 与 Google Chrome 商店，100% 免费且全程本地运行。</li>
            <li>提供 <code>x.com</code> / <code>twitter.com</code> 被动媒体嗅探、右侧停靠面板与本地图片 ZIP 打包功能。</li>
          </ul>
        </article>
        <section class="cta-banner"><h2>保持 ClipPacker 为最新版本</h2><p>通过 Edge 与 Chrome 官方商店安装的扩展会在后台自动获取最新更新。</p><div class="cta-row"><a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="footerEdgeStore">Microsoft Edge 商店</a><a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="footerChromeStore">Chrome 应用商店</a></div></section>`,
    es: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · Última</span><span class="release-date">Noviembre 2026</span></div>
          <h3>Localización en 8 idiomas, RTL árabe y ZIP concurrente más rápido</h3>
          <ul><li>Detección automática de idioma en 8 idiomas con soporte RTL completo para árabe.</li><li>Optimización de descarga paralela desde <code>pbs.twimg.com</code> para paquetes ZIP de más de 100 fotos.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">Octubre 2026</span></div>
          <h3>Deduplicación MP4 multi-resolución y descarga combinada</h3>
          <ul><li>Agrupación de resoluciones por video con selector desplegable y máxima calidad por defecto.</li><li>Exportación combinada (imágenes en ZIP + videos MP4 directos) y aislamiento por pestaña en <code>chrome.storage.session</code>.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">Septiembre 2026</span></div>
          <h3>Botones flotantes sobre medios y mejora automática a <code>name=orig</code></h3>
          <ul><li>Botón rápido azul/naranja en la esquina de cada foto y video, más filtros en vivo Todo / Videos / Imágenes.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">Agosto 2026</span></div>
          <h3>Lanzamiento inicial en Edge y Chrome</h3>
          <ul><li>Primera versión pública Manifest V3 100% local y gratuita con panel lateral y empaquetado ZIP.</li></ul>
        </article>`,
    fr: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · Dernière</span><span class="release-date">Novembre 2026</span></div>
          <h3>8 langues intégrées, RTL arabe et ZIP local accéléré</h3>
          <ul><li>Détection automatique parmi 8 langues avec mise en page RTL complète pour l'arabe.</li><li>Téléchargement parallèle optimisé depuis <code>pbs.twimg.com</code> pour les archives ZIP volumineuses.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">Octobre 2026</span></div>
          <h3>Déduplication MP4 multi-résolutions et export combiné</h3>
          <ul><li>Regroupement des résolutions par vidéo avec meilleur débit présélectionné et isolation par onglet via <code>chrome.storage.session</code>.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">Septembre 2026</span></div>
          <h3>Boutons flottants et upgrade automatique <code>name=orig</code></h3>
          <ul><li>Bouton rapide sur chaque média et filtres en direct Tout / Vidéos / Images.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">Août 2026</span></div>
          <h3>Première version publique sur Edge &amp; Chrome</h3>
          <ul><li>Lancement Manifest V3 100% local et gratuit avec panneau latéral et archivage ZIP.</li></ul>
        </article>`,
    de: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · Aktuell</span><span class="release-date">November 2026</span></div>
          <h3>8 Sprachen, Arabisch-RTL &amp; schnelleres ZIP-Archiv</h3>
          <ul><li>Automatische Spracherkennung für 8 Sprachen inkl. vollständiger RTL-Spiegelung für Arabisch.</li><li>Optimierter paralleler Abruf von <code>pbs.twimg.com</code> für 100+ Originalbilder.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">Oktober 2026</span></div>
          <h3>MP4-Deduplizierung &amp; kombinierter Batch-Download</h3>
          <ul><li>Zusammenfassung aller Video-Bitraten mit Auflösungs-Dropdown sowie Tab-Isolation über <code>chrome.storage.session</code>.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">September 2026</span></div>
          <h3>Schwebende Download-Buttons &amp; <code>name=orig</code>-Upgrade</h3>
          <ul><li>Schnell-Button auf jedem Foto und Video sowie Live-Filter für Alle / Videos / Bilder.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">August 2026</span></div>
          <h3>Erstveröffentlichung für Edge &amp; Chrome</h3>
          <ul><li>Start als 100% kostenlose, lokale Manifest-V3-Erweiterung mit Seitenpanel und ZIP-Export.</li></ul>
        </article>`,
    ar: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · الأحدث</span><span class="release-date">نوفمبر 2026</span></div>
          <h3>دعم 8 لغات وتخطيط RTL كامل للعربية وتسريع ضغط ZIP</h3>
          <ul><li>اكتشاف تلقائي لـ 8 لغات مع دعم RTL أصلي للغة العربية وتسريع تجميع أكثر من 100 صورة أصلية في ZIP.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">أكتوبر 2026</span></div>
          <h3>إزالة تكرار فيديوهات MP4 والتنزيل المدمج</h3>
          <ul><li>دمج دقات الفيديو في قائمة واحدة مع اختيار أعلى جودة افتراضياً وعزل التبويبات عبر <code>chrome.storage.session</code>.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">سبتمبر 2026</span></div>
          <h3>الأزرار العائمة وترقية الصور الأصلية <code>name=orig</code></h3>
          <ul><li>إضافة زر تنزيل سريع على كل صورة وفيديو مع فلاتر مباشرة للكل والفيديوهات والصور.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">أغسطس 2026</span></div>
          <h3>الإصدار الأول على Edge وChrome</h3>
          <ul><li>إطلاق الإضافة المجانية والمحلية 100% بمعمارية Manifest V3.</li></ul>
        </article>`,
    ru: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · Актуальная</span><span class="release-date">Ноябрь 2026</span></div>
          <h3>Локализация на 8 языков, RTL и ускорение ZIP</h3>
          <ul><li>Автоопределение 8 языков (включая RTL для арабского) и ускоренная параллельная упаковка 100+ оригиналов фото.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">Октябрь 2026</span></div>
          <h3>Дедупликация MP4 и комбинированная загрузка</h3>
          <ul><li>Объединение вариантов разрешения каждого видео, комбинированный экспорт (ZIP + MP4) и изоляция вкладок в <code>chrome.storage.session</code>.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">Сентябрь 2026</span></div>
          <h3>Плавающие кнопки и авто-перевод в <code>name=orig</code></h3>
          <ul><li>Кнопки быстрого сохранения на каждом медиа и фильтры Все / Видео / Фото.</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">Август 2026</span></div>
          <h3>Первый публичный релиз для Edge и Chrome</h3>
          <ul><li>Запуск бесплатного локального расширения Manifest V3 с боковой панелью и локальным ZIP.</li></ul>
        </article>`,
    ja: `
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.3.0 · 最新</span><span class="release-date">2026年11月</span></div>
          <h3>8言語対応・アラビア語 RTL・ZIP 作成の高速化</h3>
          <ul><li>8言語の自動認識とアラビア語 RTL レイアウトに対応。100枚以上の原画をローカルで並列取得・ZIP 化する際のメモリ効率を改善。</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.2.0</span><span class="release-date">2026年10月</span></div>
          <h3>MP4 複数解像度の重複統合と一括出力</h3>
          <ul><li>同一動画の複数解像度を1件に統合し最高画質を自動選択。<code>chrome.storage.session</code> によるタブ分離を実装。</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.1.0</span><span class="release-date">2026年9月</span></div>
          <h3>メディア右上ボタンと <code>name=orig</code> 自動変換</h3>
          <ul><li>すべての画像・動画にワンクリック保存ボタンを追加し、リアルタイム件数フィルターを搭載。</li></ul>
        </article>
        <article class="release-card"><div class="release-head"><span class="version-badge">v1.0.0</span><span class="release-date">2026年8月</span></div>
          <h3>Edge・Chrome 公式ストアで初回公開</h3>
          <ul><li>完全無料・ローカル処理の Manifest V3 拡張機能として公開。</li></ul>
        </article>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
