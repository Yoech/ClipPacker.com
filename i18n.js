(function () {
  const STORAGE_KEY = "clippacker_lang";

  const COMMON_DICT = {
    en: {
      navFeatures: "Features",
      navScreens: "Screenshots",
      navGuide: "Guide",
      navBlog: "Blog",
      navFaq: "FAQ",
      navChangelog: "Changelog",
      navAbout: "About",
      navPrivacy: "Privacy Policy",
      navTerms: "Terms of Use",
      navContact: "Contact",
      navDisclaimer: "Disclaimer",
      crumbHome: "Home",
      btnEdge: "Add to Microsoft Edge",
      btnChrome: "Add to Google Chrome",
      footerDesc: "100% free, local-first Chrome and Edge extension for saving HD videos and bundling original images on X (Twitter) into a single ZIP archive.",
      footerProduct: "Product",
      footerResources: "Resources",
      footerCompany: "Company & Legal",
      footerAllArticles: "All Articles",
      footerArtOrig: "Original Images Guide",
      footerArtMp4: "Video MP4 Guide",
      footerArtPrivacy: "Extension vs. Web Tools",
      footerEdgeStore: "Microsoft Edge Store",
      footerChromeStore: "Chrome Web Store",
      footerAbout: "About ClipPacker",
      footerContact: "Contact & Support",
      footerCopy: "© 2026 ClipPacker. Independent third-party tool, not affiliated with X Corp.",
      zoomHint: "Click to zoom",
      shotLabel: "English UI",
      viewFullGallery: "Open full 1280×800 Screenshots Gallery →",
      viewAllFeatures: "Explore full feature details & technical specs →",
      readGuideLink: "Read the complete step-by-step User Guide →",
      browseAllArticles: "Browse all articles & guides →",
      viewAllFaq: "View all Frequently Asked Questions →"
    },
    zh: {
      navFeatures: "核心功能",
      navScreens: "实拍截图",
      navGuide: "使用指南",
      navBlog: "专题文章",
      navFaq: "常见问题",
      navChangelog: "更新日志",
      navAbout: "关于",
      navPrivacy: "隐私政策",
      navTerms: "服务条款",
      navContact: "联系支持",
      navDisclaimer: "免责声明",
      crumbHome: "首页",
      btnEdge: "添加到 Microsoft Edge",
      btnChrome: "添加到 Google Chrome",
      footerDesc: "100% 免费、全程本地运行的 Chrome 与 Edge 扩展，支持一键保存 X（Twitter）高清视频并将无损原图打包为单个 ZIP。",
      footerProduct: "产品",
      footerResources: "资源与文章",
      footerCompany: "关于与条款",
      footerAllArticles: "全部文章",
      footerArtOrig: "原图画质指南",
      footerArtMp4: "视频 MP4 指南",
      footerArtPrivacy: "扩展与在线站对比",
      footerEdgeStore: "Microsoft Edge 商店",
      footerChromeStore: "Chrome 应用商店",
      footerAbout: "关于 ClipPacker",
      footerContact: "联系与支持",
      footerCopy: "© 2026 ClipPacker. 独立第三方工具，与 X Corp. 无任何关联。",
      zoomHint: "点击放大查看",
      shotLabel: "简体中文界面",
      viewFullGallery: "查看完整 1280×800 实拍截图画廊 →",
      viewAllFeatures: "查看全部功能详情与技术规格 →",
      readGuideLink: "阅读完整分步使用指南 →",
      browseAllArticles: "浏览全部专题文章 →",
      viewAllFaq: "查看全部常见问题 →"
    },
    es: {
      navFeatures: "Funciones",
      navScreens: "Capturas",
      navGuide: "Guía",
      navBlog: "Blog",
      navFaq: "FAQ",
      navChangelog: "Cambios",
      navAbout: "Acerca de",
      navPrivacy: "Privacidad",
      navTerms: "Términos",
      navContact: "Contacto",
      navDisclaimer: "Aviso legal",
      crumbHome: "Inicio",
      btnEdge: "Añadir a Microsoft Edge",
      btnChrome: "Añadir a Google Chrome",
      footerDesc: "Extensión 100% gratuita y local para Chrome y Edge para guardar videos HD y empaquetar imágenes originales de X en un solo ZIP.",
      footerProduct: "Producto",
      footerResources: "Recursos",
      footerCompany: "Empresa y Legal",
      footerAllArticles: "Todos los artículos",
      footerArtOrig: "Guía de imágenes originales",
      footerArtMp4: "Guía de video MP4",
      footerArtPrivacy: "Extensión vs. web",
      footerEdgeStore: "Tienda Microsoft Edge",
      footerChromeStore: "Chrome Web Store",
      footerAbout: "Acerca de ClipPacker",
      footerContact: "Contacto y soporte",
      footerCopy: "© 2026 ClipPacker. Herramienta independiente de terceros, no afiliada a X Corp.",
      zoomHint: "Clic para ampliar",
      shotLabel: "Interfaz en Español",
      viewFullGallery: "Ver galería completa de capturas 1280×800 →",
      viewAllFeatures: "Ver todas las funciones y especificaciones →",
      readGuideLink: "Leer la guía completa paso a paso →",
      browseAllArticles: "Ver todos los artículos y guías →",
      viewAllFaq: "Ver todas las preguntas frecuentes →"
    },
    fr: {
      navFeatures: "Fonctions",
      navScreens: "Captures",
      navGuide: "Guide",
      navBlog: "Blog",
      navFaq: "FAQ",
      navChangelog: "Journal",
      navAbout: "À propos",
      navPrivacy: "Confidentialité",
      navTerms: "Conditions",
      navContact: "Contact",
      navDisclaimer: "Mentions",
      crumbHome: "Accueil",
      btnEdge: "Ajouter à Microsoft Edge",
      btnChrome: "Ajouter à Google Chrome",
      footerDesc: "Extension Chrome et Edge 100% gratuite et locale pour enregistrer des vidéos HD et archiver les images originales de X en un seul ZIP.",
      footerProduct: "Produit",
      footerResources: "Ressources",
      footerCompany: "À propos & Légal",
      footerAllArticles: "Tous les articles",
      footerArtOrig: "Guide images originales",
      footerArtMp4: "Guide vidéo MP4",
      footerArtPrivacy: "Extension vs web",
      footerEdgeStore: "Boutique Microsoft Edge",
      footerChromeStore: "Chrome Web Store",
      footerAbout: "À propos de ClipPacker",
      footerContact: "Contact & Support",
      footerCopy: "© 2026 ClipPacker. Outil tiers indépendant, non affilié à X Corp.",
      zoomHint: "Cliquer pour agrandir",
      shotLabel: "Interface en Français",
      viewFullGallery: "Voir la galerie complète 1280×800 →",
      viewAllFeatures: "Voir toutes les fonctionnalités en détail →",
      readGuideLink: "Lire le guide complet étape par étape →",
      browseAllArticles: "Parcourir tous les articles →",
      viewAllFaq: "Voir toute la FAQ →"
    },
    de: {
      navFeatures: "Funktionen",
      navScreens: "Screenshots",
      navGuide: "Anleitung",
      navBlog: "Blog",
      navFaq: "FAQ",
      navChangelog: "Changelog",
      navAbout: "Über uns",
      navPrivacy: "Datenschutz",
      navTerms: "Nutzungsbedingungen",
      navContact: "Kontakt",
      navDisclaimer: "Hinweis",
      crumbHome: "Startseite",
      btnEdge: "Zu Microsoft Edge hinzufügen",
      btnChrome: "Zu Google Chrome hinzufügen",
      footerDesc: "100% kostenlose, lokale Chrome- und Edge-Erweiterung zum Speichern von HD-Videos und Bündeln von Originalbildern auf X in einer ZIP-Datei.",
      footerProduct: "Produkt",
      footerResources: "Ressourcen",
      footerCompany: "Unternehmen & Rechtliches",
      footerAllArticles: "Alle Artikel",
      footerArtOrig: "Originalbilder-Guide",
      footerArtMp4: "Video-MP4-Guide",
      footerArtPrivacy: "Erweiterung vs. Web",
      footerEdgeStore: "Microsoft Edge Store",
      footerChromeStore: "Chrome Web Store",
      footerAbout: "Über ClipPacker",
      footerContact: "Kontakt & Support",
      footerCopy: "© 2026 ClipPacker. Unabhängiges Drittanbieter-Tool, nicht verbunden mit X Corp.",
      zoomHint: "Zum Vergrößern klicken",
      shotLabel: "Deutsche Oberfläche",
      viewFullGallery: "Komplette 1280×800 Screenshot-Galerie öffnen →",
      viewAllFeatures: "Alle Funktionen & technischen Details ansehen →",
      readGuideLink: "Vollständige Schritt-für-Schritt-Anleitung lesen →",
      browseAllArticles: "Alle Artikel & Anleitungen durchsuchen →",
      viewAllFaq: "Alle häufig gestellten Fragen ansehen →"
    },
    ar: {
      navFeatures: "الميزات",
      navScreens: "لقطات الشاشة",
      navGuide: "الدليل",
      navBlog: "المدونة",
      navFaq: "الأسئلة",
      navChangelog: "التحديثات",
      navAbout: "حول",
      navPrivacy: "سياسة الخصوصية",
      navTerms: "شروط الاستخدام",
      navContact: "تواصل معنا",
      navDisclaimer: "إخلاء المسؤولية",
      crumbHome: "الرئيسية",
      btnEdge: "إضافة إلى Microsoft Edge",
      btnChrome: "إضافة إلى Google Chrome",
      footerDesc: "إضافة مجانية 100% وتعمل محلياً لمتصفحي Chrome وEdge لحفظ فيديوهات HD وتجميع الصور الأصلية من X في ملف ZIP واحد.",
      footerProduct: "المنتج",
      footerResources: "الموارد",
      footerCompany: "الشركة والقانونية",
      footerAllArticles: "جميع المقالات",
      footerArtOrig: "دليل الصور الأصلية",
      footerArtMp4: "دليل فيديو MP4",
      footerArtPrivacy: "الإضافة مقابل المواقع",
      footerEdgeStore: "متجر Microsoft Edge",
      footerChromeStore: "سوق Chrome الإلكتروني",
      footerAbout: "حول ClipPacker",
      footerContact: "التواصل والدعم",
      footerCopy: "© 2026 ClipPacker. أداة مستقلة تابعة لجهة خارجية وغير مرتبطة بـ X Corp.",
      zoomHint: "اضغط للتكبير",
      shotLabel: "الواجهة العربية (RTL)",
      viewFullGallery: "فتح معرض لقطات الشاشة الكامل 1280×800 ←",
      viewAllFeatures: "استعراض جميع الميزات والمواصفات التقنية ←",
      readGuideLink: "قراءة دليل الاستخدام الكامل ←",
      browseAllArticles: "تصفح جميع المقالات والأدلة ←",
      viewAllFaq: "عرض جميع الأسئلة الشائعة ←"
    },
    ru: {
      navFeatures: "Функции",
      navScreens: "Скриншоты",
      navGuide: "Гид",
      navBlog: "Блог",
      navFaq: "FAQ",
      navChangelog: "Обновления",
      navAbout: "О нас",
      navPrivacy: "Конфиденциальность",
      navTerms: "Условия",
      navContact: "Контакты",
      navDisclaimer: "Отказ от ответственности",
      crumbHome: "Главная",
      btnEdge: "Добавить в Microsoft Edge",
      btnChrome: "Добавить в Google Chrome",
      footerDesc: "100% бесплатное локальное расширение для Chrome и Edge для сохранения HD-видео и архивирования оригинальных фото с X в один ZIP.",
      footerProduct: "Продукт",
      footerResources: "Ресурсы",
      footerCompany: "О проекте и право",
      footerAllArticles: "Все статьи",
      footerArtOrig: "Гид по оригиналам фото",
      footerArtMp4: "Гид по видео MP4",
      footerArtPrivacy: "Расширение vs сайты",
      footerEdgeStore: "Магазин Microsoft Edge",
      footerChromeStore: "Интернет-магазин Chrome",
      footerAbout: "О ClipPacker",
      footerContact: "Поддержка и контакты",
      footerCopy: "© 2026 ClipPacker. Независимый сторонний инструмент, не связан с X Corp.",
      zoomHint: "Нажмите для увеличения",
      shotLabel: "Русский интерфейс",
      viewFullGallery: "Открыть полную галерею скриншотов 1280×800 →",
      viewAllFeatures: "Подробнее обо всех функциях и характеристиках →",
      readGuideLink: "Читать полное пошаговое руководство →",
      browseAllArticles: "Смотреть все статьи и руководства →",
      viewAllFaq: "Смотреть все частые вопросы →"
    },
    ja: {
      navFeatures: "主な機能",
      navScreens: "スクリーンショット",
      navGuide: "ガイド",
      navBlog: "記事",
      navFaq: "FAQ",
      navChangelog: "更新履歴",
      navAbout: "概要",
      navPrivacy: "プライバシー",
      navTerms: "利用規約",
      navContact: "お問い合わせ",
      navDisclaimer: "免責事項",
      crumbHome: "ホーム",
      btnEdge: "Microsoft Edge に追加",
      btnChrome: "Google Chrome に追加",
      footerDesc: "X（Twitter）の高画質動画やオリジナル画像を1つのZIPにまとめてローカル保存できる、完全無料のChrome・Edge拡張機能。",
      footerProduct: "製品",
      footerResources: "リソース",
      footerCompany: "運営・法的情報",
      footerAllArticles: "すべての記事",
      footerArtOrig: "原画保存ガイド",
      footerArtMp4: "動画 MP4 ガイド",
      footerArtPrivacy: "拡張機能 vs Webサイト",
      footerEdgeStore: "Microsoft Edge ストア",
      footerChromeStore: "Chrome ウェブストア",
      footerAbout: "ClipPacker について",
      footerContact: "お問い合わせ・サポート",
      footerCopy: "© 2026 ClipPacker. 独立したサードパーティ製ツールであり、X Corp. とは無関係です。",
      zoomHint: "クリックで拡大",
      shotLabel: "日本語インターフェース",
      viewFullGallery: "1280×800 スクリーンショットギャラリーを見る →",
      viewAllFeatures: "全機能の詳細・技術仕様を見る →",
      readGuideLink: "詳しい使い方ガイドを読む →",
      browseAllArticles: "すべての記事・ガイドを見る →",
      viewAllFaq: "よくある質問をすべて見る →"
    }
  };

  function normalizeLang(code) {
    if (!code) return null;
    const raw = String(code).toLowerCase().trim();
    if (raw.startsWith("zh")) return "zh";
    const prefix = raw.split("-")[0];
    return COMMON_DICT[prefix] ? prefix : null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = normalizeLang(params.get("lang"));
    if (urlLang) return urlLang;

    try {
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    const list = Array.isArray(navigator.languages) && navigator.languages.length
      ? [...navigator.languages, navigator.language]
      : [navigator.language];

    for (const item of list) {
      const match = normalizeLang(item);
      if (match) return match;
    }
    return "en";
  }

  function getDictForLang(lang) {
    const pageDict = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    const pageEn = (window.PAGE_I18N && window.PAGE_I18N.en) || {};
    return Object.assign({}, COMMON_DICT.en, pageEn, COMMON_DICT[lang] || {}, pageDict);
  }

  let manualOverride = false;
  let currentLang = detectInitialLang();

  function applyLang(lang) {
    currentLang = COMMON_DICT[lang] ? lang : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    const select = document.getElementById("langSelect");
    if (select) select.value = currentLang;

    const merged = getDictForLang(currentLang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (merged[key] !== undefined) {
        el.textContent = merged[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!el.dataset.origHtml) {
        el.dataset.origHtml = el.innerHTML;
      }
      if (currentLang === "en" && !(window.PAGE_I18N && window.PAGE_I18N.en && window.PAGE_I18N.en[key])) {
        el.innerHTML = el.dataset.origHtml;
      } else if (merged[key] !== undefined) {
        el.innerHTML = merged[key];
      }
      el.querySelectorAll("[data-i18n]").forEach((child) => {
        const ck = child.getAttribute("data-i18n");
        if (merged[ck] !== undefined) {
          child.textContent = merged[ck];
        }
      });
    });

    if (typeof window.onClipPackerLangChange === "function") {
      window.onClipPackerLangChange(currentLang, merged, COMMON_DICT);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("langSelect");
    if (select) {
      select.addEventListener("change", () => {
        manualOverride = true;
        const nextLang = normalizeLang(select.value) || "en";
        try {
          localStorage.setItem(STORAGE_KEY, nextLang);
        } catch (_) {}
        applyLang(nextLang);
      });
    }

    window.addEventListener("languagechange", () => {
      if (manualOverride) return;
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch (_) {}
      applyLang(detectInitialLang());
    });

    applyLang(currentLang);
  });

  window.ClipPackerI18N = {
    getLang: () => currentLang,
    getCommon: () => COMMON_DICT,
    applyLang: applyLang
  };
})();
