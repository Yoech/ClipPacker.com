(function () {
  const body = {
    zh: `
        <div class="prose-card">
          <h2>为什么单靠 X 书签不足以做长期资料归档？</h2>
          <p>很多设计师、研究者与记者习惯用 X 书签收藏排版案例、论文图表或新闻线索，但半年后再找时，常遇到原帖被删、博主设私或书签搜索失效。而把几十张散图直接堆进「下载」文件夹又难以检索，因此建立一套轻量的本地归档流程非常实用。</p>
          <h2>五步高效归档工作流</h2>
          <ol>
            <li><strong>按主题独立开标签页：</strong>将目标长推文或博主媒体页在新标签页打开。<a href="/">ClipPacker</a> 会自动按标签页隔离媒体，不会混入首页杂项。</li>
            <li><strong>一次导出单个 ZIP：</strong>开启 <strong>ZIP</strong> 开关，把该线索的全部 <code>name=orig</code> 原图打包为单个压缩包；视频则按需选择 1080p 或 720p 直接保存。</li>
            <li><strong>统一可排序命名规范：</strong>采用 <code>YYYY-MM_主题_@博主ID.zip</code>（如 <code>2026-12_ui-grids_@designer.zip</code>），无论按时间排序还是全局搜索都能一秒找到。</li>
            <li><strong>附带极简 <code>source.txt</code> 记录出处：</strong>在解压后的文件夹里放一个文本记录原推文链接、作者署名与保存日期，方便日后引用与标注来源。</li>
            <li><strong>搭配本地素材库工具（可选）：</strong>所有文件均为标准原图 <code>.jpg/.png</code> 与 <code>.mp4</code>，可直接导入 Eagle、PureRef 或 Obsidian 管理。</li>
          </ol>
          <div class="callout"><strong>版权与合规提示：</strong>本地归档仅限个人学习、离线参考与合规研究，请勿将他人作品冒充原创重新发布或未经授权用于商业用途。</div>
          <p><strong>更多文档：</strong>查看 <a href="/guide.html">完整使用指南</a> 或 <a href="/faq.html">常见问题（FAQ）</a>。</p>
        </div>
        <section class="cta-banner"><h2>几秒钟打造整洁的本地媒体资料库</h2><p>按标签页隔离、一键原图 ZIP 打包，让每一次研究归档井井有条。</p><div class="cta-row"><a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">添加到 Microsoft Edge</a><a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">添加到 Google Chrome</a></div></section>`,
    es: `<div class="prose-card"><h2>Flujo en 5 pasos para archivar colecciones de X</h2><ol><li><strong>Aísla cada tema en su propia pestaña:</strong> <a href="/">ClipPacker</a> separa los medios por pestaña en <code>chrome.storage.session</code>.</li><li><strong>Exporta en un ZIP por sesión:</strong> Agrupa todas las fotos <code>name=orig</code> en un solo archivo.</li><li><strong>Usa nombres ordenables:</strong> Por ejemplo <code>2026-12_tema_@autor.zip</code>.</li><li><strong>Guarda un archivo <code>source.txt</code>:</strong> Registra la URL del hilo y el crédito del creador.</li><li><strong>Respeta los derechos de autor:</strong> Solo para respaldo personal, estudio e investigación.</li></ol></div>`,
    fr: `<div class="prose-card"><h2>Archiver ses collections X en 5 étapes</h2><ol><li><strong>Un onglet par sujet :</strong> <a href="/">ClipPacker</a> isole chaque onglet via <code>chrome.storage.session</code>.</li><li><strong>Un ZIP par session :</strong> Regroupez toutes les images <code>name=orig</code> en un seul fichier.</li><li><strong>Nommage structuré :</strong> Par ex. <code>2026-12_sujet_@auteur.zip</code>.</li><li><strong>Ajoutez un <code>source.txt</code> :</strong> Conservez l'URL d'origine et le crédit de l'auteur.</li><li><strong>Respectez le droit d'auteur :</strong> Usage personnel, veille et recherche uniquement.</li></ol></div>`,
    de: `<div class="prose-card"><h2>5-Schritte-Workflow für X-Medienarchive</h2><ol><li><strong>Pro Thema ein eigener Tab:</strong> <a href="/">ClipPacker</a> isoliert Medien je Tab in <code>chrome.storage.session</code>.</li><li><strong>Ein ZIP pro Session:</strong> Alle <code>name=orig</code>-Bilder gesammelt exportieren.</li><li><strong>Klare Benennung:</strong> z. B. <code>2026-12_thema_@handle.zip</code>.</li><li><strong><code>source.txt</code> beilegen:</strong> Ursprungs-URL und Urheber festhalten.</li><li><strong>Urheberrecht beachten:</strong> Nur für private Referenz, Backup und Forschung.</li></ol></div>`,
    ar: `<div class="prose-card"><h2>سير عمل من 5 خطوات لأرشفة وسائط X</h2><ol><li><strong>افتح كل موضوع في تبويب مستقل:</strong> يعزل <a href="/">ClipPacker</a> الوسائط لكل تبويب تلقائياً.</li><li><strong>صدّر ملف ZIP واحد لكل جلسة:</strong> لتجميع جميع الصور الأصلية <code>name=orig</code> بانتظام.</li><li><strong>اعتمد تسمية موحدة:</strong> مثل <code>2026-12_topic_@handle.zip</code>.</li><li><strong>أضف ملف <code>source.txt</code>:</strong> لحفظ رابط السلسلة واسم المبدع.</li><li><strong>احترم حقوق النشر:</strong> للأرشفة الشخصية والدراسة القانونية فقط.</li></ol></div>`,
    ru: `<div class="prose-card"><h2>5 шагов для аккуратного архива медиа с X</h2><ol><li><strong>Отдельная вкладка под каждую тему:</strong> <a href="/">ClipPacker</a> изолирует медиа по вкладкам.</li><li><strong>Один ZIP на сессию:</strong> Упаковывайте все оригиналы <code>name=orig</code> в один файл.</li><li><strong>Понятные имена:</strong> Например <code>2026-12_topic_@handle.zip</code>.</li><li><strong>Файл <code>source.txt</code>:</strong> Сохраняйте ссылку на тред и имя автора.</li><li><strong>Соблюдайте авторские права:</strong> Только для личного архива и изучения.</li></ol></div>`,
    ja: `<div class="prose-card"><h2>X の資料・参考素材を整理する5ステップ</h2><ol><li><strong>テーマごとに専用タブで開く：</strong><a href="/">ClipPacker</a> はタブ単位でメディアを分離します。</li><li><strong>1スレッドを1つの ZIP で出力：</strong><code>name=orig</code> 原画をまとめて保存します。</li><li><strong>検索しやすい命名規則：</strong>例 <code>2026-12_topic_@handle.zip</code>。</li><li><strong><code>source.txt</code> に出典を残す：</strong>元スレッド URL と作成者名を記録します。</li><li><strong>著作権を尊重する：</strong>個人的な学習・バックアップ・研究目的で利用しましょう。</li></ol></div>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
