(function () {
  const body = {
    zh: `
        <section class="prose-card">
          <h2>1. 安装 ClipPacker</h2>
          <p>ClipPacker 仅通过 Microsoft Edge 官方加载项商店与 Google Chrome 应用商店分发，安装不到 10 秒，无需注册账号。</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>打开官方扩展商店</h3><p>访问 <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge 加载项商店</a> 或 <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome 应用商店</a>，点击<strong>获取</strong>或<strong>添加至 Chrome</strong>。</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>确认最小必要权限</h3><p>同意安装提示。ClipPacker 仅申请访问 <code>x.com</code>、<code>twitter.com</code> 与 <code>*.twimg.com</code> 用于识别已加载媒体，以及 <code>downloads</code> 权限用于将文件保存到本地下载目录。</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>打开或刷新 x.com</h3><p>如果安装前已经打开了 <code>x.com</code> 标签页，刷新一次页面即可激活浮动按钮与右侧停靠面板。</p></div></div>
          </div>
          <div class="callout tip"><strong>Chromium 内核浏览器提示：</strong>使用 Brave、Vivaldi、Opera 或 Arc 浏览器？可直接从 Chrome 应用商店链接安装，完全兼容。</div>
        </section>
        <section class="prose-card">
          <h2>2. 单图/单视频快捷保存（右上角浮动按钮）</h2>
          <p>日常刷推时无需展开侧边栏即可快速保存：</p>
          <ul>
            <li>将鼠标移动到 <code>x.com</code> 上任意推文图片或视频播放器上方。</li>
            <li>在媒体右上角找到蓝色<strong>保存</strong>快捷按钮（悬停时高亮橙色）。</li>
            <li>单击一次即可直接下载 <code>name=orig</code> 原图，或保存该视频的最高码率 MP4 流。</li>
          </ul>
          <p>ClipPacker 会自动重写图片链接为原图参数，彻底告别模糊缩略图或 WebP 压缩图。</p>
        </section>
        <section class="prose-card">
          <h2>3. 使用智能右侧停靠面板</h2>
          <p>当你需要批量保存长推文、画师媒体页或研究资料时，右侧面板能大幅提升效率：</p>
          <ul>
            <li><strong>自适应布局：</strong>宽屏显示器自动停靠在 <code>x.com</code> 右侧不遮挡正文；窄屏窗口自动贴边折叠并显示实时媒体数量角标。</li>
            <li><strong>实时自动嗅探：</strong>随着你向下滚动时间线，新加载的图片和视频会自动收录并去重。</li>
            <li><strong>一键类型筛选：</strong>点击顶部<strong>全部</strong>、<strong>视频</strong>、<strong>图片</strong>标签按类型筛选，并实时显示数量。</li>
            <li><strong>按标签页隔离：</strong>每个标签页的媒体列表独立暂存在 <code>chrome.storage.session</code> 中，同时打开多个博主主页互不串扰。</li>
          </ul>
        </section>
        <section class="prose-card">
          <h2>4. 自由切换视频分辨率（多清晰度 MP4）</h2>
          <p>X 会为同一条视频生成多个清晰度档位（如 <code>1920x1080</code>、<code>1280x720</code>、<code>720x720</code>）。ClipPacker 会将同一视频的多个变体合并为一条卡片：</p>
          <ol>
            <li>在 <code>x.com</code> 滚动经过或轻点播放视频，让播放器加载视频元数据。</li>
            <li>在右侧面板找到对应视频卡片，默认已自动选中<strong>最高清晰度</strong>。</li>
            <li>如需更小体积以便分享或节省空间，可在下拉菜单中切换较低分辨率后再点击下载。</li>
          </ol>
          <div class="callout"><strong>关于流媒体加载的提示：</strong>X 为省流量会按需延迟加载视频，给视频 1–2 秒缓冲时间可确保捕获全部可用 MP4 分辨率。</div>
        </section>
        <section class="prose-card">
          <h2>5. 将多张原图一键打包为单个 ZIP</h2>
          <ol>
            <li>向下滚动推文或博主媒体页，直到所需图片全部载入右侧面板。</li>
            <li>勾选需要的图片（或保持全选），确认工具栏中的 <strong>ZIP</strong> 开关已开启。</li>
            <li>点击批量下载按钮。ClipPacker 会在浏览器本地并发拉取每张 <code>name=orig</code> 原图并打包成单个 <code>.zip</code> 文件。</li>
            <li>如果同时勾选了图片与视频，系统会自动执行组合下载：图片打成 1 个 ZIP，视频则直接保存为 MP4。</li>
          </ol>
          <p>想深入了解原图参数原理？欢迎阅读：<a href="/blog/how-to-download-original-images-from-x.html">解析 X 图片压缩机制与 name=orig 原图保存方法</a>。</p>
        </section>
        <section class="prose-card">
          <h2>6. 8 国语言与阿拉伯语 RTL 设置</h2>
          <p>ClipPacker 首次启动即自动匹配浏览器语言，内置<strong>英语、简体中文、西班牙语、法语、德语、阿拉伯语（完整 RTL 右向左排版）、俄语、日语</strong> 8 种界面语言，随时可在面板顶部切换并自动保存在 <code>chrome.storage.local</code>。</p>
        </section>
        <section class="prose-card">
          <h2>7. 常见排查清单</h2>
          <div class="table-wrap"><table><thead><tr><th>常见现象</th><th>原因与解决方法</th></tr></thead><tbody>
            <tr><td><strong>x.com 页面未出现面板</strong></td><td>安装或更新后请刷新当前标签页，并确认扩展在 <code>chrome://extensions</code> 或 <code>edge://extensions</code> 中已启用。</td></tr>
            <tr><td><strong>某条视频尚未出现在列表中</strong></td><td>将视频滚入视野或点击播放 1 秒让 X 加载视频流，ClipPacker 会立即捕获。</td></tr>
            <tr><td><strong>浏览器每张图都弹出「另存为」</strong></td><td>请开启 <strong>ZIP</strong> 打包开关合并为单文件，或在浏览器下载设置中关闭「下载前询问每个文件的保存位置」。</td></tr>
            <tr><td><strong>超大 ZIP 需要等待数秒</strong></td><td>一次打包 100+ 张高清原图时，请稍等数秒让本地并发拉取与压缩完成后再关闭标签页。</td></tr>
          </tbody></table></div>
          <p>还有其他疑问？请查看 <a href="/faq.html">常见问题（FAQ）</a> 或通过 <a href="/contact.html">联系与支持</a> 反馈给我们。</p>
        </section>
        <section class="cta-banner">
          <h2>准备好体验 ClipPacker 了吗？</h2>
          <p>几秒钟即可安装 100% 免费、本地运行的 X 媒体下载扩展。</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">添加到 Microsoft Edge</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">添加到 Google Chrome</a>
          </div>
        </section>`,
    es: `
        <section class="prose-card">
          <h2>1. Instalación de ClipPacker</h2>
          <p>ClipPacker se distribuye únicamente en las tiendas oficiales de Microsoft Edge y Google Chrome. La instalación tarda menos de 10 segundos y no requiere registro.</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>Abre la tienda oficial</h3><p>Visita <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons</a> o <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a> y haz clic en <strong>Añadir</strong>.</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>Confirma permisos mínimos</h3><p>ClipPacker solo solicita acceso a <code>x.com</code>, <code>twitter.com</code> y <code>*.twimg.com</code> para detectar medios y <code>downloads</code> para guardar archivos localmente.</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>Actualiza x.com</h3><p>Si ya tenías una pestaña de <code>x.com</code> abierta, recárgala una vez para inicializar el panel lateral y los botones flotantes.</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. Guardado rápido con el botón flotante</h2>
          <p>Pasa el cursor sobre cualquier foto o video en <code>x.com</code> y haz clic en el botón azul <strong>Save</strong> de la esquina superior derecha para descargar al instante la imagen original (<code>name=orig</code>) o el MP4 de mayor calidad.</p>
        </section>
        <section class="prose-card">
          <h2>3. Panel lateral inteligente y selección de resolución</h2>
          <ul>
            <li><strong>Diseño adaptable:</strong> Se acopla automáticamente en pantallas anchas y se pliega con contador en vivo en ventanas estrechas.</li>
            <li><strong>Filtros al instante:</strong> Filtra por <strong>Todo</strong>, <strong>Videos</strong> o <strong>Imágenes</strong> con aislamiento por pestaña en <code>chrome.storage.session</code>.</li>
            <li><strong>MP4 multi-resolución:</strong> Agrupa cada video sin duplicados y preselecciona el mayor bitrate, con menú desplegable para bajar de resolución si lo deseas.</li>
          </ul>
        </section>
        <section class="prose-card">
          <h2>4. Empaquetado de imágenes originales en un ZIP</h2>
          <p>Desplázate por el hilo o perfil hasta cargar las fotos, asegúrate de activar el interruptor <strong>ZIP</strong> y haz clic en Descargar. ClipPacker descarga todas las imágenes en calidad <code>name=orig</code> localmente y las reúne en un solo archivo <code>.zip</code>; si seleccionas videos a la vez, se descargan directamente como MP4.</p>
          <p>Más detalles en nuestra guía: <a href="/blog/how-to-download-original-images-from-x.html">Cómo guardar imágenes originales de X</a> y <a href="/faq.html">Preguntas frecuentes</a>.</p>
        </section>
        <section class="cta-banner">
          <h2>¿Listo para probar ClipPacker?</h2>
          <p>Instala la extensión 100% gratuita y local en segundos.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">Añadir a Microsoft Edge</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">Añadir a Google Chrome</a>
          </div>
        </section>`,
    fr: `
        <section class="prose-card">
          <h2>1. Installer ClipPacker</h2>
          <p>ClipPacker est publié officiellement sur le Microsoft Edge Add-ons Store et le Chrome Web Store. L'installation prend moins de 10 secondes sans création de compte.</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>Ouvrir la boutique officielle</h3><p>Accédez à <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Add-ons</a> ou au <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a> et cliquez sur <strong>Ajouter</strong>.</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>Valider les permissions minimales</h3><p>ClipPacker demande uniquement l'accès à <code>x.com</code>, <code>twitter.com</code>, <code>*.twimg.com</code> et <code>downloads</code> pour sauvegarder vos fichiers en local.</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>Actualiser x.com</h3><p>Rechargez tout onglet <code>x.com</code> déjà ouvert pour activer le panneau latéral et les boutons flottants.</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. Téléchargement rapide et panneau latéral</h2>
          <ul>
            <li><strong>Bouton flottant :</strong> Cliquez sur le bouton bleu en haut à droite de chaque photo ou vidéo pour enregistrer immédiatement en qualité originale (<code>name=orig</code>) ou meilleur MP4.</li>
            <li><strong>Panneau intelligent :</strong> Filtrage en direct (Tout / Vidéos / Images), sélecteur de résolution MP4 par vidéo et isolation par onglet via <code>chrome.storage.session</code>.</li>
            <li><strong>Archive ZIP locale :</strong> Activez l'option <strong>ZIP</strong> pour regrouper des dizaines ou centaines d'images originales dans un seul fichier <code>.zip</code> local.</li>
          </ul>
          <p>Consultez aussi notre <a href="/faq.html">FAQ</a> ou notre guide sur la <a href="/blog/how-to-download-original-images-from-x.html">qualité originale des images X</a>.</p>
        </section>
        <section class="cta-banner">
          <h2>Prêt à essayer ClipPacker ?</h2>
          <p>Installez l'extension 100% gratuite et locale en quelques secondes.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">Ajouter à Microsoft Edge</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">Ajouter à Google Chrome</a>
          </div>
        </section>`,
    de: `
        <section class="prose-card">
          <h2>1. ClipPacker installieren</h2>
          <p>ClipPacker wird offiziell über den Microsoft Edge Add-ons Store und den Chrome Web Store bereitgestellt – kostenlos und ohne Konto.</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>Offiziellen Store öffnen</h3><p>Besuche den <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Store</a> oder den <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a> und klicke auf <strong>Hinzufügen</strong>.</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>Minimale Berechtigungen bestätigen</h3><p>Zugriff erfolgt nur auf <code>x.com</code>, <code>twitter.com</code>, <code>*.twimg.com</code> sowie <code>downloads</code> für lokale Speicherungen.</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>x.com neu laden</h3><p>Lade bereits geöffnete <code>x.com</code>-Tabs einmal neu, damit Seitenpanel und Download-Buttons erscheinen.</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. Schnell-Download, Seitenpanel &amp; ZIP-Archiv</h2>
          <ul>
            <li><strong>Schwebender Button:</strong> Oben rechts auf jedem Foto und Video für sofortiges Speichern in Originalqualität (<code>name=orig</code>) oder höchster MP4-Bitrate.</li>
            <li><strong>Seitenpanel &amp; Auflösungen:</strong> Echtzeit-Filter (Alle / Videos / Bilder), duplikatfreie MP4-Auflösungsauswahl und Tab-Isolation in <code>chrome.storage.session</code>.</li>
            <li><strong>Lokales ZIP-Archiv:</strong> Aktiviere <strong>ZIP</strong>, um dutzende oder hunderte Originalbilder in einer einzigen <code>.zip</code>-Datei zu speichern.</li>
          </ul>
          <p>Weitere Antworten findest du in den <a href="/faq.html">häufig gestellten Fragen (FAQ)</a>.</p>
        </section>
        <section class="cta-banner">
          <h2>Bereit für ClipPacker?</h2>
          <p>Installiere die 100% kostenlose, lokale Erweiterung in wenigen Sekunden.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">Zu Microsoft Edge hinzufügen</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">Zu Google Chrome hinzufügen</a>
          </div>
        </section>`,
    ar: `
        <section class="prose-card">
          <h2>1. تثبيت ClipPacker</h2>
          <p>يتوفر ClipPacker رسمياً عبر متجر Microsoft Edge وسوق Chrome الإلكتروني مجاناً وبلا تسجيل حساب.</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>افتح المتجر الرسمي</h3><p>انتقل إلى <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">متجر Microsoft Edge</a> أو <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">سوق Chrome</a> واضغط <strong>إضافة</strong>.</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>تأكيد الأذونات الأساسية</h3><p>تطلب الإضافة فقط صلاحية الوصول إلى <code>x.com</code> و<code>twitter.com</code> و<code>*.twimg.com</code> و<code>downloads</code> للحفظ المحلي.</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>تحديث صفحة x.com</h3><p>أعد تحميل أي تبويب مفتوح لـ <code>x.com</code> لتفعيل اللوحة الجانبية والأزرار العائمة فوراً.</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. الحفظ السريع، اختيار الدقة وضغط ZIP</h2>
          <ul>
            <li><strong>الزر العائم:</strong> اضغط الزر الأزرق أعلى كل صورة أو فيديو للحفظ الفوري بالدقة الأصلية (<code>name=orig</code>) أو أعلى دقة MP4.</li>
            <li><strong>اللوحة الجانبية الذكية:</strong> تصفية فورية للكل / الفيديوهات / الصور مع قائمة دقات MP4 بلا تكرار وعزل كامل لكل تبويب.</li>
            <li><strong>ضغط ZIP محلي:</strong> فعّل خيار <strong>ZIP</strong> لتجميع عشرات أو مئات الصور الأصلية في ملف <code>.zip</code> واحد داخل متصفحك.</li>
          </ul>
          <p>للمزيد من التفاصيل تصفّح <a href="/faq.html">الأسئلة الشائعة</a> أو <a href="/contact.html">تواصل معنا</a>.</p>
        </section>
        <section class="cta-banner">
          <h2>هل أنت مستعد لتجربة ClipPacker؟</h2>
          <p>ثبّت الإضافة المجانية والمحلية 100% خلال ثوانٍ.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">إضافة إلى Microsoft Edge</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">إضافة إلى Google Chrome</a>
          </div>
        </section>`,
    ru: `
        <section class="prose-card">
          <h2>1. Установка ClipPacker</h2>
          <p>ClipPacker распространяется официально через Microsoft Edge Add-ons и Chrome Web Store. Установка занимает меньше 10 секунд без регистрации.</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>Откройте официальный магазин</h3><p>Перейдите в <a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge Store</a> или <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome Web Store</a> и нажмите <strong>Установить</strong>.</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>Подтвердите минимальные права</h3><p>Расширение запрашивает доступ только к <code>x.com</code>, <code>twitter.com</code>, <code>*.twimg.com</code> и <code>downloads</code> для локального сохранения.</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>Обновите вкладку x.com</h3><p>Перезагрузите уже открытую вкладку <code>x.com</code>, чтобы активировать боковую панель и плавающие кнопки.</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. Быстрое сохранение, выбор MP4 и пакетный ZIP</h2>
          <ul>
            <li><strong>Плавающая кнопка:</strong> Наведите на фото или видео на <code>x.com</code> и нажмите синюю кнопку в углу для сохранения оригинала (<code>name=orig</code>) или лучшего MP4.</li>
            <li><strong>Боковая панель:</strong> Фильтры Все / Видео / Фото, выбор разрешения MP4 без дубликатов и изоляция по вкладкам в <code>chrome.storage.session</code>.</li>
            <li><strong>Локальный ZIP:</strong> Включите переключатель <strong>ZIP</strong>, чтобы упаковать десятки или сотни оригинальных фото в один <code>.zip</code>-архив прямо в браузере.</li>
          </ul>
          <p>Остались вопросы? Загляните в <a href="/faq.html">FAQ</a> или напишите нам через <a href="/contact.html">Контакты</a>.</p>
        </section>
        <section class="cta-banner">
          <h2>Готовы попробовать ClipPacker?</h2>
          <p>Установите 100% бесплатное локальное расширение за пару секунд.</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">Добавить в Microsoft Edge</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">Добавить в Google Chrome</a>
          </div>
        </section>`,
    ja: `
        <section class="prose-card">
          <h2>1. ClipPacker のインストール方法</h2>
          <p>ClipPacker は Microsoft Edge 公式ストアおよび Chrome ウェブストアから無料でインストールできます。アカウント登録は不要です。</p>
          <div class="step-list">
            <div class="step-item"><div class="step-num">1</div><div class="step-body"><h3>公式ストアを開く</h3><p><a href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer">Microsoft Edge ストア</a> または <a href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer">Chrome ウェブストア</a> を開き、<strong>追加</strong>をクリックします。</p></div></div>
            <div class="step-item"><div class="step-num">2</div><div class="step-body"><h3>最小限の権限を確認</h3><p><code>x.com</code>・<code>twitter.com</code>・<code>*.twimg.com</code> のメディア検出と、ローカル保存用の <code>downloads</code> 権限のみを使用します。</p></div></div>
            <div class="step-item"><div class="step-num">3</div><div class="step-body"><h3>x.com を再読み込み</h3><p>すでに開いている <code>x.com</code> タブがある場合は一度リロードすると、右上ボタンとサイドパネルが有効になります。</p></div></div>
          </div>
        </section>
        <section class="prose-card">
          <h2>2. ワンクリック保存・解像度選択・ZIP 一括保存</h2>
          <ul>
            <li><strong>右上フローティングボタン：</strong>画像や動画の右上に表示される青いボタンをクリックするだけで、<code>name=orig</code> 原画または最高画質 MP4 を即座に保存できます。</li>
            <li><strong>スマートサイドパネル：</strong>すべて / 動画 / 画像のリアルタイム集計とフィルター、動画ごとの解像度ドロップダウン選択、タブごとのセッション分離に対応。</li>
            <li><strong>ローカル ZIP 作成：</strong><strong>ZIP</strong> トグルをオンにして一括保存すると、選択した数十〜数百枚の原画をブラウザ内で1つの <code>.zip</code> にまとめて保存します。</li>
          </ul>
          <p>よくある疑問は <a href="/faq.html">FAQ</a>、詳しい技術解説は <a href="/blog/">技術ガイド記事</a> をご覧ください。</p>
        </section>
        <section class="cta-banner">
          <h2>ClipPacker を今すぐ体験</h2>
          <p>100% 無料・ローカル処理の X メディア保存拡張機能を数秒で導入できます。</p>
          <div class="cta-row">
            <a class="btn btn-primary" href="https://microsoftedge.microsoft.com/addons/detail/bddhpoopemhemmnclgbkjjaeondfncnc" target="_blank" rel="noopener noreferrer" data-i18n="btnEdge">Microsoft Edge に追加</a>
            <a class="btn btn-secondary" href="https://chromewebstore.google.com/detail/pkiepbgbjkfogilhhbjdehcaipmefpkb" target="_blank" rel="noopener noreferrer" data-i18n="btnChrome">Google Chrome に追加</a>
          </div>
        </section>`
  };
  window.PAGE_I18N = window.PAGE_I18N || {};
  Object.keys(body).forEach((l) => {
    window.PAGE_I18N[l] = Object.assign({}, window.PAGE_I18N[l] || {}, { pageBody: body[l] });
  });
})();
