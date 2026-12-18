(function () {
  const body = {
    zh: `
        <h2>基础与免费政策</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>ClipPacker 是完全免费的吗？有没有付费 Pro 版？</summary><div class="faq-answer">ClipPacker 100% 永久免费，没有 Pro 付费墙、没有每日下载次数限制、没有水印，也不锁定高清清晰度。浏览器扩展本体零广告；仅 <code>clippacker.com</code> 官网可能展示标准网页广告用于维持域名与托管成本。</div></details>
          <details class="faq-item"><summary>支持哪些浏览器和操作系统？</summary><div class="faq-answer">支持 Windows、macOS 与 Linux 上的 <strong>Microsoft Edge</strong> 与 <strong>Google Chrome</strong>，同时完全兼容 Brave、Vivaldi、Opera、Arc 等 Chromium 内核桌面浏览器。</div></details>
          <details class="faq-item"><summary>需要注册 ClipPacker 账号或登录吗？</summary><div class="faq-answer">不需要。ClipPacker 没有任何账号体系，从官方商店安装后打开 <code>x.com</code> 即可直接使用。</div></details>
        </div>
        <h2>隐私、安全与权限</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>ClipPacker 会把我的浏览记录或文件上传到外部服务器吗？</summary><div class="faq-answer">绝不会。扩展内部没有任何后端 API 或统计 SDK，所有媒体识别、清晰度去重与 ZIP 打包均在本地浏览器内存中完成。详见 <a href="/privacy.html">隐私政策</a>。</div></details>
          <details class="faq-item"><summary>为什么需要 x.com、twitter.com 和 *.twimg.com 的权限？</summary><div class="faq-answer"><ul><li><code>x.com</code> 与 <code>twitter.com</code>：用于在页面中注入右上角浮动按钮与右侧停靠面板。</li><li><code>*.twimg.com</code> 与 <code>webRequest</code>：用于被动检测当前标签页加载的 MP4 视频流，并在生成 ZIP 时本地拉取所选原图。</li><li><code>downloads</code>：用于在你点击下载时保存文件或 ZIP 到本地下载文件夹。</li><li><code>tabs</code> 与 <code>storage</code>：用于按标签页隔离媒体记录并在本地记住你的界面语言偏好。</li></ul></div></details>
          <details class="faq-item"><summary>关闭标签页后，嗅探到的媒体记录会怎么处理？</summary><div class="faq-answer">所有嗅探到的链接仅暂存于会话内存 <code>chrome.storage.session</code>，一旦关闭对应标签页或退出浏览器就会自动彻底清除。</div></details>
        </div>
        <h2>图片与 ZIP 打包</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>ClipPacker 如何确保下载的是最高清原图？</summary><div class="faq-answer">X 信息流默认只加载 <code>name=small</code> 或 <code>name=medium</code> 缩略图。ClipPacker 在下载与打包前会自动将 <code>pbs.twimg.com</code> 图片链接重写为 <code>name=orig</code>，确保保存无损最高分辨率原图。</div></details>
          <details class="faq-item"><summary>单个 ZIP 最多可以打包多少张图片？</summary><div class="faq-answer">扩展本身不设硬性上限，日常一次打包 50–200 张原图只需数秒。由于打包在浏览器本地内存完成，超大批次（如 500+ 张高分辨率 PNG）建议分批每次 100–200 张以保持流畅。</div></details>
          <details class="faq-item"><summary>可以同时勾选图片和视频一起下载吗？</summary><div class="faq-answer">可以。开启 ZIP 开关并同时勾选图片与视频时，所有图片会自动打成一个 ZIP 压缩包，视频则作为独立 MP4 直接保存，无需二次解压大体积视频。</div></details>
        </div>
        <h2>视频清晰度与排错</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>为什么有些视频需要滚过或点击播放后才显示？</summary><div class="faq-answer">X 为节省带宽会延迟加载视频流。只要推文视频进入视野或开始缓冲，ClipPacker 就会立即捕获全部可用 MP4 分辨率并自动去重。</div></details>
          <details class="faq-item"><summary>支持保存 X 上的动图 GIF 吗？</summary><div class="faq-answer">支持。X 会自动将上传的 GIF 转码为轻量的循环 MP4 视频，ClipPacker 可直接识别并保存为标准 <code>.mp4</code> 文件。</div></details>
          <details class="faq-item"><summary>下载多个视频时浏览器反复弹出「另存为」怎么办？</summary><div class="faq-answer">请在浏览器设置中关闭「下载前询问每个文件的保存位置」，批量下载即可自动顺畅保存至默认下载目录。</div></details>
        </div>
        <section class="cta-banner">
          <h2>还有其他问题？</h2>
          <p>欢迎查阅详细使用指南或直接联系我们反馈问题。</p>
          <div class="cta-row"><a class="btn btn-primary" href="/guide.html">阅读使用指南</a><a class="btn btn-secondary" href="/contact.html">联系支持</a></div>
        </section>`,
    es: `
        <h2>General y precios</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>¿ClipPacker es 100% gratis o tiene plan Pro de pago?</summary><div class="faq-answer">ClipPacker es 100% gratis para siempre, sin límites diarios, sin marcas de agua y sin anuncios dentro de la extensión.</div></details>
          <details class="faq-item"><summary>¿Qué navegadores son compatibles?</summary><div class="faq-answer">Funciona en <strong>Microsoft Edge</strong>, <strong>Google Chrome</strong> y navegadores basados en Chromium (Brave, Vivaldi, Opera, Arc) en Windows, macOS y Linux.</div></details>
        </div>
        <h2>Privacidad y permisos</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>¿ClipPacker envía mi historial o archivos a servidores externos?</summary><div class="faq-answer">Nunca. Toda la detección de medios y la creación de archivos ZIP ocurren 100% en local dentro de tu navegador. Ver <a href="/privacy.html">Política de privacidad</a>.</div></details>
          <details class="faq-item"><summary>¿Por qué solicita permisos en x.com y *.twimg.com?</summary><div class="faq-answer">Solo para mostrar los botones de descarga, detectar videos MP4 cargados en tu pestaña activa y empaquetar imágenes originales localmente en ZIP.</div></details>
        </div>
        <h2>Imágenes ZIP y videos MP4</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>¿Cómo garantiza imágenes en calidad original?</summary><div class="faq-answer">Reescribe automáticamente las URLs de <code>pbs.twimg.com</code> a <code>name=orig</code> antes de descargar o crear el ZIP.</div></details>
          <details class="faq-item"><summary>¿Por qué algunos videos aparecen al desplazar o reproducir?</summary><div class="faq-answer">X carga los videos de forma diferida. En cuanto el reproductor inicia, ClipPacker detecta y agrupa todas las resoluciones MP4.</div></details>
        </div>
        <section class="cta-banner"><h2>¿Tienes más preguntas?</h2><p>Consulta la guía completa o ponte en contacto con nosotros.</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">Guía</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">Contacto</a></div></section>`,
    fr: `
        <h2>Général &amp; gratuité</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>ClipPacker est-il vraiment 100% gratuit ?</summary><div class="faq-answer">Oui. Toutes les fonctions (MP4 HD, photos <code>name=orig</code> et ZIP groupé) sont gratuites à vie, sans limite quotidienne et sans publicité dans l'extension.</div></details>
          <details class="faq-item"><summary>Quels navigateurs sont pris en charge ?</summary><div class="faq-answer">Microsoft Edge, Google Chrome et les navigateurs Chromium (Brave, Vivaldi, Opera, Arc) sur Windows, macOS et Linux.</div></details>
        </div>
        <h2>Confidentialité &amp; permissions</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Mes données sont-elles envoyées à un serveur externe ?</summary><div class="faq-answer">Jamais. Tout fonctionne localement dans votre navigateur et les médias détectés sont effacés à la fermeture de l'onglet. Voir <a href="/privacy.html">Confidentialité</a>.</div></details>
        </div>
        <h2>Images ZIP &amp; vidéos MP4</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Comment obtenir la qualité d'image originale ?</summary><div class="faq-answer">ClipPacker convertit automatiquement les URLs <code>pbs.twimg.com</code> vers <code>name=orig</code> avant le téléchargement ou l'archivage ZIP.</div></details>
          <details class="faq-item"><summary>Pourquoi certaines vidéos apparaissent après lecture ?</summary><div class="faq-answer">X charge les flux vidéo à la demande. Dès que le lecteur démarre, ClipPacker capture toutes les résolutions MP4 disponibles.</div></details>
        </div>
        <section class="cta-banner"><h2>D'autres questions ?</h2><p>Consultez le guide d'utilisation ou contactez le support.</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">Guide</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">Contact</a></div></section>`,
    de: `
        <h2>Allgemein &amp; Kostenlos</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>Ist ClipPacker wirklich 100% kostenlos?</summary><div class="faq-answer">Ja. Alle Funktionen – HD-MP4-Videos, Originalbilder (<code>name=orig</code>) und ZIP-Pakete – sind dauerhaft kostenlos ohne Tageslimits oder Erweiterungswerbung.</div></details>
          <details class="faq-item"><summary>Welche Browser werden unterstützt?</summary><div class="faq-answer">Microsoft Edge, Google Chrome sowie Chromium-Browser (Brave, Vivaldi, Opera, Arc) unter Windows, macOS und Linux.</div></details>
        </div>
        <h2>Datenschutz &amp; Berechtigungen</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Werden Verlauf oder Dateien an externe Server gesendet?</summary><div class="faq-answer">Nein. Alles läuft zu 100% lokal im Browser. Erkannte Tab-Medien werden beim Schließen des Tabs automatisch gelöscht. Siehe <a href="/privacy.html">Datenschutz</a>.</div></details>
        </div>
        <h2>Bilder-ZIP &amp; MP4-Videos</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Wie stellt ClipPacker Originalbildqualität sicher?</summary><div class="faq-answer">Bild-URLs von <code>pbs.twimg.com</code> werden automatisch auf <code>name=orig</code> umgestellt, bevor sie gespeichert oder gezippt werden.</div></details>
          <details class="faq-item"><summary>Warum erscheinen manche Videos erst beim Abspielen?</summary><div class="faq-answer">X lädt Videostreams erst beim Scrollen oder Abspielen. Sobald der Player startet, erkennt ClipPacker sofort alle MP4-Auflösungen.</div></details>
        </div>
        <section class="cta-banner"><h2>Noch Fragen?</h2><p>Lies unsere Anleitung oder kontaktiere unseren Support.</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">Anleitung</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">Kontakt</a></div></section>`,
    ar: `
        <h2>أسئلة عامة والتسعير</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>هل ClipPacker مجاني 100% فعلاً أم يوجد اشتراك مدفوع؟</summary><div class="faq-answer">ClipPacker مجاني 100% للأبد بلا حدود يومية أو علامات مائية أو إعلانات داخل الإضافة.</div></details>
          <details class="faq-item"><summary>ما المتصفحات المدعومة؟</summary><div class="faq-answer">يدعم Microsoft Edge وGoogle Chrome ومتصفحات Chromium مثل Brave وVivaldi وOpera وArc على Windows وmacOS وLinux.</div></details>
        </div>
        <h2>الخصوصية والأذونات</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>هل يتم إرسال بياناتي أو ملفاتي إلى خادم خارجي؟</summary><div class="faq-answer">أبداً. كل عمليات الاكتشاف وضغط ZIP تتم محلياً 100% داخل متصفحك، وتُمسح بيانات الجلسة فور إغلاق التبويب. راجع <a href="/privacy.html">سياسة الخصوصية</a>.</div></details>
        </div>
        <h2>الصور المضغوطة ZIP وفيديوهات MP4</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>كيف يضمن ClipPacker الدقة الأصلية للصور؟</summary><div class="faq-answer">يقوم تلقائياً بتحويل روابط <code>pbs.twimg.com</code> إلى <code>name=orig</code> قبل التنزيل أو الضغط في ملف ZIP.</div></details>
          <details class="faq-item"><summary>لماذا تظهر بعض الفيديوهات فقط بعد تشغيلها؟</summary><div class="faq-answer">يقوم X بتحميل الفيديو عند التشغيل لتوفير البيانات، وبمجرد بدء المشغل يلتقط ClipPacker جميع دقات MP4 المتاحة.</div></details>
        </div>
        <section class="cta-banner"><h2>هل لديك أسئلة أخرى؟</h2><p>تصفح دليل الاستخدام أو تواصل معنا مباشرة.</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">الدليل</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">تواصل معنا</a></div></section>`,
    ru: `
        <h2>Общие вопросы</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>ClipPacker действительно полностью бесплатен?</summary><div class="faq-answer">Да. Все функции — HD MP4, оригиналы <code>name=orig</code> и пакетный ZIP — бесплатны навсегда, без лимитов и рекламы в расширении.</div></details>
          <details class="faq-item"><summary>Какие браузеры поддерживаются?</summary><div class="faq-answer">Microsoft Edge, Google Chrome и браузеры на базе Chromium (Brave, Vivaldi, Opera, Arc) для Windows, macOS и Linux.</div></details>
        </div>
        <h2>Приватность и разрешения</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Передаёт ли расширение мои данные на внешние серверы?</summary><div class="faq-answer">Никогда. Вся обработка и создание ZIP выполняются локально в браузере, а список медиа вкладки очищается при её закрытии. См. <a href="/privacy.html">Конфиденциальность</a>.</div></details>
        </div>
        <h2>Фото в ZIP и видео MP4</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>Как обеспечивается оригинальное качество фото?</summary><div class="faq-answer">ClipPacker автоматически переписывает ссылки <code>pbs.twimg.com</code> на <code>name=orig</code> перед сохранением или упаковкой в ZIP.</div></details>
          <details class="faq-item"><summary>Почему некоторые видео появляются после прокрутки?</summary><div class="faq-answer">X загружает видеопотоки лениво. Как только плеер запускается, ClipPacker сразу собирает все варианты MP4.</div></details>
        </div>
        <section class="cta-banner"><h2>Остались вопросы?</h2><p>Изучите руководство пользователя или свяжитесь с поддержкой.</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">Гид</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">Контакты</a></div></section>`,
    ja: `
        <h2>基本・料金について</h2>
        <div class="faq-list">
          <details class="faq-item" open><summary>ClipPacker は本当に完全無料ですか？有料プランはありますか？</summary><div class="faq-answer">完全無料・回数無制限です。Pro 課金や透かし、拡張機能内の広告は一切ありません。</div></details>
          <details class="faq-item"><summary>対応ブラウザと OS を教えてください。</summary><div class="faq-answer">Windows・macOS・Linux 上の Microsoft Edge・Google Chrome および Brave・Vivaldi・Opera・Arc などの Chromium 系ブラウザに対応しています。</div></details>
        </div>
        <h2>プライバシーと権限</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>閲覧履歴やダウンロードしたファイルが外部に送信されますか？</summary><div class="faq-answer">一切送信されません。すべての検出・ZIP 作成はブラウザ内で完結し、タブを閉じるとセッション情報も自動消去されます。詳しくは <a href="/privacy.html">プライバシーポリシー</a> をご覧ください。</div></details>
        </div>
        <h2>画像 ZIP・MP4 動画について</h2>
        <div class="faq-list">
          <details class="faq-item"><summary>オリジナル画質の画像を確実に保存できる理由は？</summary><div class="faq-answer"><code>pbs.twimg.com</code> のプレビュー URL を自動的に <code>name=orig</code> へ変換してから保存・ZIP 化しているためです。</div></details>
          <details class="faq-item"><summary>一部の動画が再生またはスクロール後に表示されるのはなぜ？</summary><div class="faq-answer">X が通信量節約のため動画を遅延読み込みするためです。プレーヤーが起動すると即座に全 MP4 解像度を自動取得します。</div></details>
        </div>
        <section class="cta-banner"><h2>ご不明点がありますか？</h2><p>詳しい使い方ガイドまたはお問い合わせページをご利用ください。</p><div class="cta-row"><a class="btn btn-primary" href="/guide.html" data-i18n="navGuide">ガイド</a><a class="btn btn-secondary" href="/contact.html" data-i18n="navContact">お問い合わせ</a></div></section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
