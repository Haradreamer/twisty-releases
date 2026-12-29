(function () {
  'use strict';

  var REPO = 'Haradreamer/twisty-releases';
  var API_URL = 'https://api.github.com/repos/' + REPO + '/releases?per_page=6';
  var APK_RE = /^(?:twisty|boosty-tv)-v(\d+(?:\.\d+)*)\.apk$/;

  var I18N = {
    ru: {
      skip: 'Перейти к содержимому',
      navFeatures: 'Возможности',
      navInstall: 'Установка',
      navRemote: 'Пульт',
      navChangelog: 'Обновления',
      navFaq: 'FAQ',
      themeTwisty: 'Twisty',
      themeDark: 'Тёмная',
      themeLight: 'Светлая',
      themeTwistyFull: 'Фирменный Twisty',
      themeDarkFull: 'Тёмная (OLED / проектор)',
      themeLightFull: 'Светлая',
      heroTitle: 'Boosty и Twitch<br />на большом экране',
      heroSubtitle: 'Подписки Boosty с синхронизацией прогресса, Twitch 1080p в РФ, живые чаты с 7TV/BTTV/FFZ, AFR, таймер сна и гибридный поиск — в единой оболочке Glass & Capsule для Android TV и проекторов.',
      ctaDownload: 'Скачать APK',
      ctaDownloadDirect: 'Скачать актуальный APK',
      ctaDownloadPhone: 'Скачать APK на телефон',
      ctaDownloadPc: 'Скачать APK для ADB',
      trustFree: 'Бесплатно',
      trustUpdate: 'Автообновление SHA-256',
      trustPackage: 'ru.twisty.tv · Universal APK',
      zoomBtn: 'Во весь экран',
      screenHome: 'Главный экран',
      screenSettings: 'Настройки',
      screenSearch: 'Поиск и голос',
      featEyebrow: 'Всё для экрана и пульта',
      featTitle: 'Сделано специально для ТВ и проекторов',
      f1Title: 'Boosty и Twitch — вместе или по отдельности',
      f1Text: 'Три режима в один клик: объединённый Twisty, только Boosty или только Twitch. Прогресс просмотра синхронизируется с сервером Boosty, превью стримов (1280×720) обновляются каждые 5 минут, а фоновый монитор каждые 30 секунд покажет угловое уведомление о старте эфира — даже поверх видео.',
      f2Title: 'Плеер Media3, живые чаты и внешние плееры',
      f2Text: 'Twitch 1080p в РФ (прокси только M3U8), Low-Latency AdBlock (~6 с), живой чат для Twitch (история Robotty, 7TV/BTTV/FFZ, шрифт S/M/L) и Boosty в 3 режимах. Auto Frame Rate под частоту HDMI, таймер сна 15–90 мин, защита от сна, ресинк после паузы и внешние плееры (Vimu / MX / VLC).',
      f3Title: 'Гибридный поиск, голос и меню по удержанию OK',
      f3Text: 'Мгновенный серверный поиск Boosty (~300 мс) вместе с полным локальным индексом подписок, показ активных стримов в выдаче и голосовой ввод с пульта. Удерживайте OK на ролике, чтобы открыть автора, добавить в Избранное или найти похожие видео по тегам.',
      f4Title: '3 темы, масштаб без дрожания и автообновление',
      f4Text: 'Переключите тему прямо на этом сайте: Фирменный Twisty, строгий OLED-монохром для проектора или Светлая. Масштабы 86% / 100% / 115%, вшитые SSL-сертификаты HARICA/ISRG для старых Android TV, выход по двойному «Назад» и автообновление с GitHub.',
      instEyebrow: 'Быстрый старт · Android 6.0+',
      instTitle: 'Установка с любого устройства',
      tabTv: '📺 ТВ / Проектор',
      tabPhone: '📱 Телефон → ТВ',
      tabAdb: '💻 ПК через ADB',
      tabAuth: '🔑 Вход в аккаунты',
      tvStep1: 'Откройте эту страницу в браузере приставки/проектора (TV Bro, BrowseHere, Downloader) или нажмите большую кнопку скачивания ниже.',
      tvStep2: 'Запустите скачанный файл twisty-v*.apk и разрешите установку из этого источника, если Android TV запросит разрешение.',
      tvStep3: 'Дальше скачивать вручную не нужно — Twisty сам проверит новые версии на GitHub и обновится прямо с экрана ТВ.',
      urlForDownloader: 'Адрес для Downloader:',
      phoneStep1: 'Скачайте единый универсальный APK (~3.6 МБ) прямо на смартфон кнопкой ниже.',
      phoneStep2: 'Передайте файл на приставку или проектор через Send Files to TV, LocalSend или флешку.',
      phoneStep3: 'Откройте APK в файловом менеджере на ТВ и подтвердите установку.',
      adbNote: 'Скачайте APK на компьютер и установите по локальной сети (IP-адрес смотрите в настройках сети приставки):',
      copyBtn: 'Скопировать',
      copiedBtn: 'Скопировано ✓',
      authIntro: 'Для старта достаточно подключить любой один сервис — второй всегда можно добавить позже в Настройках → Аккаунты.',
      authB1: '<strong>Логин / Email / Google на ТВ</strong> — встроенный WebView с плавным виртуальным курсором 60 fps для пульта и автопаузой при вводе текста.',
      authB2: '<strong>По номеру телефона (SMS)</strong> — для аккаунтов с привязанным номером.',
      authT1: '<strong>QR-код (рекомендуется)</strong> — отсканируйте с телефона и подтвердите вход за 5 секунд (Device Code Flow).',
      authT2: '<strong>Логин и пароль</strong> — альтернативный вход прямо на устройстве.',
      remEyebrow: 'Без мышки и костылей',
      remTitle: 'Управление с обычного пульта',
      remUiTitle: 'Навигация и лента',
      remPlayerTitle: 'Во время видео',
      kArrows: 'Перемещение по карточкам, рядам и шторке настроек',
      kOk: 'Открыть видео, прямой эфир или страницу автора (Play запускает с карточки)',
      kHoldOkKey: 'Удержание OK',
      kHoldOk: 'Контекстное меню: Автор · Избранное ★ · Похожие по тегам',
      kBackKey: 'Назад ×2',
      kBack: 'Возврат с сохранением фокуса; двойное нажатие на Главной — выход',
      kpPlay: 'Пауза и возобновление воспроизведения',
      kpSeek: 'Перемотка ±10 секунд (удержание ускоряет шаг)',
      kMenuKey: 'Меню',
      kpMenu: 'Панель плеера: качество, скорость, аудио, субтитры, чат (Twitch/Boosty), таймер сна',
      kBackSingle: 'Назад',
      kpBack: 'Скрыть панель управления или выйти из плеера',
      clEyebrow: 'Живые релизы с GitHub',
      clTitle: 'Последние обновления',
      clAll: 'Все релизы →',
      faqEyebrow: 'Частые вопросы',
      faqTitle: 'Ответы перед установкой',
      q1: 'Это официальное приложение Boosty или Twitch?',
      a1: 'Нет. Twisty — независимый неофициальный клиент для Android TV. Для просмотра платных публикаций Boosty требуется активная подписка в вашем аккаунте.',
      q2: 'Подойдёт ли для моей ТВ-приставки или проектора?',
      a2: 'Да — подходит любое устройство на Android TV / Google TV / AOSP с Android 6.0 (API 23) и выше. APK единый (universal, ~3.6 МБ), интерфейс адаптируется под 720p, 1080p, 4K и разные DPI (масштаб S / M / L в настройках).',
      q3: 'Безопасны ли сборки и как проверяются обновления?',
      a3: 'Все релизные сборки подписаны единым ключом разработчика (пакет ru.twisty.tv) и публикуются только в официальном репозитории Haradreamer/twisty-releases и теме на 4PDA. Встроенный загрузчик сверяет размер файла и контрольную сумму SHA-256 перед установкой.',
      q4: 'Можно ли смотреть через Vimu Media Player или другой внешний плеер?',
      a4: 'Да. В Настройках → Воспроизведение → Плеер выберите установленный внешний плеер (Vimu, MX Player, VLC и др.). Twisty передаст выбранное качество потока и сохранит позицию просмотра после возврата.',
      q5: 'Куда писать о багах и идеях?',
      a5: 'На GitHub Issues (есть готовые формы баг-репорта и предложений) или в профильную тему на 4PDA — ссылки есть в шапке и подвале страницы.',
      q6: 'Как работает Twitch 1080p в РФ?',
      a6: 'При включении опции «1080p РФ» в Настройках проксируется только текстовый M3U8 master-плейлист через ReYohoho — видео-трафик и токены аккаунта не проксируются. Если прокси не отвечает за 3–5 секунд, плеер сам переключается на прямой Twitch.',
      footerNote: 'Неофициальный клиент Boosty и Twitch для Android TV'
    },
    en: {
      skip: 'Skip to content',
      navFeatures: 'Features',
      navInstall: 'Install',
      navRemote: 'Remote',
      navChangelog: 'Releases',
      navFaq: 'FAQ',
      themeTwisty: 'Twisty',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeTwistyFull: 'Twisty Signature',
      themeDarkFull: 'Dark (OLED / Projector)',
      themeLightFull: 'Light Minimal',
      heroTitle: 'Boosty &amp; Twitch<br />on the big screen',
      heroSubtitle: 'Boosty subscriptions with server timecode sync, Twitch 1080p RU proxy, live chats with 7TV/BTTV/FFZ, AFR, sleep timer, and hybrid search — wrapped in Glass & Capsule UI for Android TV and projectors.',
      ctaDownload: 'Download APK',
      ctaDownloadDirect: 'Download latest APK',
      ctaDownloadPhone: 'Download APK to phone',
      ctaDownloadPc: 'Download APK for ADB',
      trustFree: 'Free',
      trustUpdate: 'SHA-256 Auto-Update',
      trustPackage: 'ru.twisty.tv · Universal APK',
      zoomBtn: 'Fullscreen',
      screenHome: 'Home Screen',
      screenSettings: 'Settings',
      screenSearch: 'Search & Voice',
      featEyebrow: 'Built for TV remotes',
      featTitle: 'Designed for TVs and projectors',
      f1Title: 'Boosty & Twitch — combined or standalone',
      f1Text: 'Three modes in one tap: unified Twisty, Boosty-only, or Twitch-only. Watch progress syncs back to Boosty servers, live HD 1280×720 previews auto-refresh every 5 minutes, and a 30-second monitor pops compact corner live alerts — even over video playback.',
      f2Title: 'Media3 Player, Live Chats & External Players',
      f2Text: 'Twitch 1080p RU proxy (M3U8 manifest only), Low-Latency AdBlock (~6s), 3-mode live chat for BOTH Twitch (Robotty history, 7TV/BTTV/FFZ, S/M/L font) and Boosty. Auto Frame Rate (AFR), 15–90 min sleep timer, A/V resync after pauses, and external players (Vimu / MX / VLC).',
      f3Title: 'Hybrid Global Search, Voice & Long-Press Menu',
      f3Text: 'Instant Boosty server search (~300 ms) paired with full local channel indexing, live streams right in search results, and TV voice input. Hold OK on any video to open the creator, save to Favorites, or find similar videos by tags.',
      f4Title: '3 Themes, Jitter-Free Scaling & Legacy TV SSL',
      f4Text: 'Try switching themes right on this page: Twisty Signature, pure OLED monochrome for projectors, or Light Minimal. 86% / 100% / 115% scale, bundled HARICA/ISRG SSL certs for older Android TV 6.0+, double-Back exit, and SHA-256 GitHub updates.',
      instEyebrow: 'Quick start · Android 6.0+',
      instTitle: 'Install from any device',
      tabTv: '📺 TV / Projector',
      tabPhone: '📱 Phone → TV',
      tabAdb: '💻 PC via ADB',
      tabAuth: '🔑 Sign In',
      tvStep1: 'Open this page in your TV/projector browser (TV Bro, BrowseHere, Downloader) or click the big download button below.',
      tvStep2: 'Open the downloaded twisty-v*.apk file and allow installation from this source if Android TV prompts.',
      tvStep3: 'No manual updates needed afterwards — Twisty checks GitHub Releases and updates directly on your TV.',
      urlForDownloader: 'URL for Downloader:',
      phoneStep1: 'Download the single universal APK (~3.6 MB) directly to your phone below.',
      phoneStep2: 'Send the file to your TV box or projector via Send Files to TV, LocalSend, or USB drive.',
      phoneStep3: 'Open the APK in a TV file manager and confirm installation.',
      adbNote: 'Download the APK to your computer and install over your local network (check your TV box IP in network settings):',
      copyBtn: 'Copy',
      copiedBtn: 'Copied ✓',
      authIntro: 'Connecting just one service is enough to start — you can add the second anytime in Settings → Accounts.',
      authB1: '<strong>Login / Email / Google on TV</strong> — built-in WebView with a smooth 60 fps virtual remote cursor and auto-pause while typing.',
      authB2: '<strong>Phone number (SMS)</strong> — for Boosty accounts with a linked phone number.',
      authT1: '<strong>QR Code (Recommended)</strong> — scan with your phone and confirm in 5 seconds (Device Code Flow).',
      authT2: '<strong>Username & password</strong> — alternative sign-in directly on the TV.',
      remEyebrow: 'Zero mouse required',
      remTitle: 'Native TV remote controls',
      remUiTitle: 'Browsing & Feed',
      remPlayerTitle: 'During Playback',
      kArrows: 'Move focus across cards, rows, and settings drawer',
      kOk: 'Open video, live stream, or creator (Play launches directly from any card)',
      kHoldOkKey: 'Hold OK',
      kHoldOk: 'Context menu: Creator · Favorites ★ · Similar by tags',
      kBackKey: 'Back ×2',
      kBack: 'Go back keeping focus; double-press on Home to exit',
      kpPlay: 'Play / Pause video',
      kpSeek: 'Seek ±10 seconds (hold to accelerate)',
      kMenuKey: 'Menu',
      kpMenu: 'Player overlay: quality, speed, audio, subtitles, Twitch/Boosty chat, sleep timer',
      kBackSingle: 'Back',
      kpBack: 'Hide controls or exit player',
      clEyebrow: 'Live from GitHub Releases',
      clTitle: 'Latest updates',
      clAll: 'All releases →',
      faqEyebrow: 'FAQ',
      faqTitle: 'Good to know before installing',
      q1: 'Is this an official Boosty or Twitch app?',
      a1: 'No. Twisty is an independent unofficial Android TV client. Viewing paid Boosty posts requires an active subscription on your account.',
      q2: 'Will it run on my Android TV box or projector?',
      a2: 'Yes — any Android TV / Google TV / AOSP device running Android 6.0 (API 23) or higher. One universal APK (~3.6 MB) with 720p/1080p/4K and S/M/L UI scaling.',
      q3: 'Are builds signed and how are updates verified?',
      a3: 'Every release is signed with the same developer release key (ru.twisty.tv) and published exclusively on Haradreamer/twisty-releases and 4PDA. The in-app updater checks file size and SHA-256 checksum before installing.',
      q4: 'Can I use Vimu Media Player or another external player?',
      a4: 'Yes. Go to Settings → Playback → Player and pick any installed external player (Vimu, MX Player, VLC, etc.). Twisty passes the chosen quality and syncs watch progress on return.',
      q5: 'Where can I report bugs or suggest features?',
      a5: 'Open an issue on GitHub (structured templates available) or post in the official 4PDA thread linked in the header and footer.',
      q6: 'How does Twitch 1080p RU proxy work?',
      a6: 'When enabled in Settings, only the text M3U8 master playlist is fetched via ReYohoho — video traffic and account tokens are never proxied. If the proxy times out in 3–5s, playback falls back to direct Twitch automatically.',
      footerNote: 'Unofficial Boosty & Twitch client for Android TV'
    }
  };

  var THEME_COLORS = {
    twisty: '#0D0C14',
    dark: '#0A0B0E',
    light: '#F4F5F7'
  };

  // --- Theme switcher ---
  function applyTheme(theme) {
    if (!THEME_COLORS[theme]) theme = 'twisty';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
    try { localStorage.setItem('twisty-theme', theme); } catch (e) {}

    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      if (btn.hasAttribute('aria-pressed')) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-set-theme') === theme ? 'true' : 'false');
      }
    });
  }

  document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-set-theme'));
    });
  });
  applyTheme(document.documentElement.getAttribute('data-theme') || 'twisty');

  // --- Language switcher ---
  var currentLang = document.documentElement.lang === 'en' ? 'en' : 'ru';

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ru';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('twisty-lang', currentLang); } catch (e) {}

    var dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].indexOf('<') !== -1) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    var toggle = document.getElementById('langToggle');
    if (toggle) toggle.textContent = currentLang === 'ru' ? 'EN' : 'RU';
    updateLightboxCaption();
  }

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(currentLang === 'ru' ? 'en' : 'ru');
    });
  }
  applyLang(currentLang);

  // --- Screenshot Stage & Lightbox ---
  var stageTabs = Array.prototype.slice.call(document.querySelectorAll('.stage-tab'));
  var stageImg = document.getElementById('stageImage');
  var activeScreenIdx = 0;

  function selectScreen(idx) {
    if (!stageTabs.length) return;
    activeScreenIdx = (idx + stageTabs.length) % stageTabs.length;
    stageTabs.forEach(function (tab, i) {
      var isAct = i === activeScreenIdx;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    var activeTab = stageTabs[activeScreenIdx];
    var src = activeTab.getAttribute('data-src');
    if (stageImg && src) {
      stageImg.src = src;
      stageImg.alt = activeTab.textContent.trim();
    }
    var lbImg = document.getElementById('lightboxImg');
    if (lbImg && src) lbImg.src = src;
    updateLightboxCaption();
  }

  function updateLightboxCaption() {
    var cap = document.getElementById('lightboxCaption');
    if (cap && stageTabs[activeScreenIdx]) {
      cap.textContent = stageTabs[activeScreenIdx].textContent.trim();
    }
  }

  stageTabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectScreen(i); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); selectScreen(i + 1); stageTabs[activeScreenIdx].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); selectScreen(i - 1); stageTabs[activeScreenIdx].focus(); }
    });
  });

  var lightbox = document.getElementById('lightbox');
  var openLbBtn = document.getElementById('openLightbox');
  var closeLbBtn = document.getElementById('lbClose');
  var prevLbBtn = document.getElementById('lbPrev');
  var nextLbBtn = document.getElementById('lbNext');

  function openLightbox() {
    if (!lightbox) return;
    selectScreen(activeScreenIdx);
    lightbox.hidden = false;
    if (closeLbBtn) closeLbBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (openLbBtn) openLbBtn.focus();
  }

  if (openLbBtn) openLbBtn.addEventListener('click', openLightbox);
  if (stageImg) stageImg.addEventListener('click', openLightbox);
  if (closeLbBtn) closeLbBtn.addEventListener('click', closeLightbox);
  if (prevLbBtn) prevLbBtn.addEventListener('click', function () { selectScreen(activeScreenIdx - 1); });
  if (nextLbBtn) nextLbBtn.addEventListener('click', function () { selectScreen(activeScreenIdx + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-body')) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); closeLightbox(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); selectScreen(activeScreenIdx - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); selectScreen(activeScreenIdx + 1); }
  });

  // --- Install Hub Tabs ---
  var installTabs = Array.prototype.slice.call(document.querySelectorAll('[data-install-tab]'));
  var installPanels = Array.prototype.slice.call(document.querySelectorAll('[data-install-panel]'));

  function selectInstallTab(key) {
    installTabs.forEach(function (t) {
      var act = t.getAttribute('data-install-tab') === key;
      t.classList.toggle('active', act);
      t.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    installPanels.forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-install-panel') === key);
    });
  }

  installTabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      selectInstallTab(t.getAttribute('data-install-tab'));
    });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        var next = installTabs[(i + 1) % installTabs.length];
        selectInstallTab(next.getAttribute('data-install-tab'));
        next.focus();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        var prev = installTabs[(i - 1 + installTabs.length) % installTabs.length];
        selectInstallTab(prev.getAttribute('data-install-tab'));
        prev.focus();
      }
    });
  });

  // --- Copy ADB Command ---
  var copyAdbBtn = document.getElementById('copyAdbBtn');
  var adbCode = document.getElementById('adbCode');
  if (copyAdbBtn && adbCode) {
    copyAdbBtn.addEventListener('click', function () {
      var text = adbCode.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied, fallbackCopy);
      } else {
        fallbackCopy();
      }
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showCopied(); } catch (e) {}
        document.body.removeChild(ta);
      }
      function showCopied() {
        copyAdbBtn.textContent = I18N[currentLang].copiedBtn;
        setTimeout(function () {
          copyAdbBtn.textContent = I18N[currentLang].copyBtn;
        }, 1800);
      }
    });
  }

  // --- Mobile Sticky Dock Visibility ---
  var mobileDock = document.getElementById('mobileDock');
  var heroSection = document.getElementById('top');
  if (mobileDock && heroSection && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      var hiddenHero = !entries[0].isIntersecting;
      mobileDock.classList.toggle('visible', hiddenHero);
      mobileDock.setAttribute('aria-hidden', hiddenHero ? 'false' : 'true');
    }, { threshold: 0.15 });
    obs.observe(heroSection);
  }

  // --- Live Release Hydration (latest.json first = zero rate-limit, then live GitHub API if newer) ---
  var activeReleaseState = null;

  function cmpVer(a, b) {
    var pa = String(a || '').replace(/^v/, '').split('.').map(function (n) { return parseInt(n, 10) || 0; });
    var pb = String(b || '').replace(/^v/, '').split('.').map(function (n) { return parseInt(n, 10) || 0; });
    var len = Math.max(pa.length, pb.length);
    for (var i = 0; i < len; i++) {
      var da = pa[i] || 0;
      var db = pb[i] || 0;
      if (da !== db) return da > db ? 1 : -1;
    }
    return 0;
  }

  function pickApk(assets) {
    if (!Array.isArray(assets)) return null;
    var preferred = assets.find(function (a) { return /^twisty-v\d+(?:\.\d+)*\.apk$/.test(a.name); });
    if (preferred) return preferred;
    return assets.find(function (a) { return APK_RE.test(a.name); }) || null;
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (e) {
      return '';
    }
  }

  function extractBullets(body) {
    if (!body) return [];
    var lines = body.replace(/\r/g, '').split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line.indexOf('- ') === 0 || line.indexOf('* ') === 0) {
        var clean = line.slice(2).replace(/\*\*/g, '').replace(/`/g, '').trim();
        if (clean) out.push(clean);
      }
      if (out.length >= 4) break;
    }
    return out;
  }

  function renderReleaseState(state) {
    if (!state || !state.tag) return;
    if (activeReleaseState && cmpVer(state.tag, activeReleaseState.tag) < 0) return;
    activeReleaseState = state;

    var pillText = document.getElementById('heroVersionText');
    if (pillText) {
      pillText.textContent = state.tag + ' · ' + state.sizeMb + (currentLang === 'en' ? ' MB' : ' МБ') + ' · Android TV 6.0+';
    }

    document.querySelectorAll('.js-apk-meta').forEach(function (el) {
      el.textContent = state.tag;
    });

    if (state.apkUrl) {
      document.querySelectorAll('.js-apk-link').forEach(function (a) {
        a.setAttribute('href', state.apkUrl);
      });
      if (adbCode && state.apkName) {
        adbCode.textContent = 'adb connect 192.168.1.XXX:5555\nadb install -r ' + state.apkName;
      }
      var shaEl = document.getElementById('shaDisplay');
      if (shaEl && state.sha256) {
        shaEl.textContent = 'SHA-256: ' + state.sha256.slice(0, 16) + '…';
        shaEl.title = 'sha256:' + state.sha256;
      }
    }

    var grid = document.getElementById('releasesGrid');
    if (!grid || !Array.isArray(state.releases) || !state.releases.length) return;
    grid.innerHTML = '';
    state.releases.slice(0, 3).forEach(function (rel) {
      var card = document.createElement('article');
      card.className = 'card release-card';

      var top = document.createElement('div');
      top.className = 'release-top';
      var badge = document.createElement('span');
      badge.className = 'release-tag';
      badge.textContent = rel.tag;
      var dt = document.createElement('span');
      dt.className = 'release-date';
      dt.textContent = rel.publishedAt ? formatDate(rel.publishedAt) : (rel.dateRu || '');
      top.appendChild(badge);
      top.appendChild(dt);
      card.appendChild(top);

      var ul = document.createElement('ul');
      var bullets = Array.isArray(rel.bullets) && rel.bullets.length ? rel.bullets : [rel.name || rel.tag];
      bullets.forEach(function (b) {
        var li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      });
      card.appendChild(ul);

      var dl = document.createElement('a');
      dl.className = 'release-dl';
      dl.target = '_blank';
      dl.rel = 'noopener';
      dl.href = rel.apkUrl || rel.htmlUrl;
      dl.textContent = (rel.apkName || rel.tag) + ' →';
      card.appendChild(dl);

      grid.appendChild(card);
    });
  }

  function hydrateReleases() {
    if (!window.fetch) return;

    // 1. Same-origin latest.json (auto-synced by GitHub Actions on every release, zero API limits)
    fetch('latest.json?t=' + Math.floor(Date.now() / 60000), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.tag) return;
        renderReleaseState({
          tag: data.tag,
          sizeMb: data.size_mb || '3.63',
          apkName: data.apk_name,
          apkUrl: data.apk_url || data.latest_url,
          sha256: data.sha256 || '',
          releases: (data.releases || []).map(function (rel) {
            return {
              tag: rel.tag,
              name: rel.name,
              publishedAt: rel.published_at,
              dateRu: rel.date_ru,
              apkName: rel.apk_name,
              apkUrl: rel.apk_url,
              htmlUrl: rel.html_url,
              bullets: rel.bullets
            };
          })
        });
      })
      .catch(function () {});

    // 2. Live GitHub Releases API check (catches a brand-new release even before Pages finishes rebuilding)
    fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (releases) {
        if (!Array.isArray(releases) || !releases.length) return;
        var valid = releases.filter(function (r) { return !r.draft && !r.prerelease; });
        if (!valid.length) return;
        valid.sort(function (a, b) { return cmpVer(b.tag_name, a.tag_name); });

        var latest = valid[0];
        var apk = pickApk(latest.assets);
        if (!apk) return;

        renderReleaseState({
          tag: latest.tag_name,
          sizeMb: apk.size ? (apk.size / (1024 * 1024)).toFixed(2) : '3.63',
          apkName: apk.name,
          apkUrl: apk.browser_download_url,
          sha256: apk.digest ? String(apk.digest).replace(/^sha256:/, '') : '',
          releases: valid.slice(0, 3).map(function (rel) {
            var ra = pickApk(rel.assets);
            return {
              tag: rel.tag_name,
              name: rel.name,
              publishedAt: rel.published_at,
              apkName: ra ? ra.name : '',
              apkUrl: ra ? ra.browser_download_url : rel.html_url,
              htmlUrl: rel.html_url,
              bullets: extractBullets(rel.body)
            };
          })
        });
      })
      .catch(function () {});
  }

  hydrateReleases();
})();
