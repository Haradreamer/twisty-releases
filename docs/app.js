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
      heroSubtitle: 'Подписки, комментарии и реакции Boosty прямо в плеере, прямые эфиры и Мультистрим Twitch до 1440p/4K, живые чаты со смайлами и быстрый поиск — всё под обычный пульт ТВ и проектора.',
      ctaDownload: 'Скачать APK',
      ctaDownloadDirect: 'Скачать актуальный APK',
      ctaDownloadPhone: 'Скачать APK на телефон',
      ctaDownloadPc: 'Скачать APK для ADB',
      trustFree: 'Бесплатно',
      trustUpdate: 'Обновление прямо с ТВ',
      trustPackage: 'Android TV 6.0+ · один APK',
      zoomBtn: 'Во весь экран',
      screenHome: 'Главный экран',
      screenSettings: 'Настройки',
      screenSearch: 'Поиск и голос',
      featEyebrow: 'Всё для экрана и пульта',
      featTitle: 'Сделано специально для ТВ и проекторов',
      f1Title: 'Boosty и Twitch — вместе или по отдельности',
      f1Text: 'Оставьте оба сервиса сразу, только Boosty или только Twitch, а лишние каналы можно скрыть без отписки. Просмотр синхронизируется с Boosty, есть «Продолжить / История / Очередь» в верхней панели, Мультистрим (2 эфира одновременно), обзор Twitch с записями (VOD) и клипами, а также таймеры анонсов.',
      modeBoostyHint: 'Режим Boosty: подписки, комментарии и реакции прямо в плеере, главы (таймкоды), прямые эфиры и чат Boosty.',
      modeTwitchHint: 'Режим Twitch: стримы до 1440p/4K, Мультистрим из 2 эфиров, записи (VOD) с повтором чата, клипы и живой чат 7TV/BTTV/FFZ.',
      modeTwistyHint: 'Объединённый режим: подписки и комментарии Boosty + прямые эфиры, VOD и Мультистрим Twitch на одном экране.',
      f2Title: 'Комментарии в плеере, живые чаты и Мультистрим',
      f2Text: 'Читайте и пишите комментарии Boosty, ставьте 6 реакций и перематывайте по живым таймкодам прямо в плеере. Twitch до 1440p/4K в РФ, Мультистрим из 2 эфиров, живые чаты со смайлами, главы видео, быстрое переключение (▼), авточастота экрана и внешние плееры (Vimu, MX, VLC, Nova).',
      f3Title: 'Поиск по всем видео, голос и Избранное',
      f3Text: 'Находит любые ролики из подписок, активные стримы и каналы Twitch (включая записи VOD и клипы) за доли секунды, поддерживает голосовой ввод с пульта. Удерживайте OK на карточке, чтобы открыть канал, перейти к комментариям, добавить в Очередь, Избранное или найти похожие.',
      f4Title: '3 темы оформления, масштаб под любой экран и автообновление',
      f4Text: 'Попробуйте переключить тему прямо здесь: Фирменная Twisty, строгая Тёмная для OLED и проекторов или Светлая. Честный масштаб сетки (5, 4 или 3 крупные колонки), безопасная ТВ-рамка, полный перевод RU / EN, работа на Android 6.0+ и обновление прямо с телевизора.',
      instEyebrow: 'Быстрый старт · Android 6.0+',
      instTitle: 'Установка с любого устройства',
      tabTv: '📺 ТВ / Проектор',
      tabPhone: '📱 Телефон → ТВ',
      tabAdb: '💻 ПК через ADB',
      tabAuth: '🔑 Вход в аккаунты',
      tvStep1: 'Откройте эту страницу в браузере приставки/проектора (TV Bro, BrowseHere, Downloader) или нажмите большую кнопку скачивания ниже.',
      tvStep2: 'Запустите скачанный файл twisty-v*.apk и разрешите установку из этого источника, если Android TV запросит разрешение.',
      tvStep3: 'Дальше скачивать вручную не нужно — Twisty сам проверит новые версии на GitHub и обновится прямо с экрана ТВ.',
      urlForDownloader: 'Прямая ссылка для Downloader:',
      phoneStep1: 'Скачайте единый APK (~3.7 МБ) прямо на смартфон кнопкой ниже.',
      phoneStep2: 'Передайте файл на приставку или проектор через Send Files to TV, LocalSend или флешку.',
      phoneStep3: 'Откройте APK в файловом менеджере на ТВ и подтвердите установку.',
      adbNote: 'Скачайте APK на компьютер и установите по локальной сети (IP-адрес смотрите в настройках сети приставки):',
      copyBtn: 'Скопировать',
      copiedBtn: 'Скопировано ✓',
      verifyNote: 'Подлинность файла проверяется автоматически',
      authIntro: 'Для старта достаточно подключить любой один сервис — второй всегда можно добавить позже в Настройках → Аккаунты.',
      authB1: '<strong>Логин / Email / Google на ТВ</strong> — вход прямо на экране телевизора с удобным курсором для пульта.',
      authB2: '<strong>По номеру телефона (SMS)</strong> — для аккаунтов с привязанным номером.',
      authT1: '<strong>QR-код (рекомендуется)</strong> — отсканируйте с телефона и подтвердите вход за пару секунд.',
      authT2: '<strong>Логин и пароль</strong> — альтернативный вход прямо на устройстве.',
      remEyebrow: 'Без мышки и костылей',
      remTitle: 'Управление с обычного пульта',
      remUiTitle: 'Навигация и лента',
      remPlayerTitle: 'Во время видео',
      kArrows: 'Перемещение по карточкам, рядам и шторке настроек',
      kOk: 'Открыть видео, прямой эфир или страницу автора (Play запускает с карточки)',
      kHoldOkKey: 'Удержание OK',
      kHoldOk: 'Контекстное меню: Автор · Комментарии · Очередь · Избранное ★ · Похожие',
      kBackKey: 'Назад ×2',
      kBack: 'Возврат с сохранением фокуса; двойное нажатие на Главной — выход',
      kpPlay: 'Пауза и возобновление воспроизведения',
      kpSeek: 'Перемотка ±10 секунд (удержание ускоряет шаг)',
      kMenuKey: 'Меню',
      kpMenu: '↑ / Меню — панель плеера (качество, комментарии и реакции Boosty, чат, скорость); ↓ — быстрое переключение эфиров и очереди',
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
      a2: 'Да — подходит любой телевизор, приставка или проектор на Android TV / Google TV / Android 6.0 и выше. Файл один на все устройства (~3.7 МБ), а в настройках можно подобрать удобный размер интерфейса (S / M / L).',
      q3: 'Безопасны ли сборки и как проверяются обновления?',
      a3: 'Все сборки подписаны одним ключом автора и выкладываются только на GitHub и в теме на 4PDA. Перед установкой обновления приложение само проверяет, что файл скачался целиком и без подмены.',
      q4: 'Можно ли смотреть через Vimu Media Player или другой внешний плеер?',
      a4: 'Да. В Настройках → Воспроизведение → Плеер выберите любой установленный плеер (Vimu, MX Player, VLC и др.). Twisty передаст подходящее качество и запомнит место остановки.',
      q5: 'Куда писать о багах и идеях?',
      a5: 'На GitHub Issues (есть готовые формы баг-репорта и предложений) или в профильную тему на 4PDA — ссылки есть в шапке и подвале страницы.',
      q6: 'Как работает режим «1080p+ РФ» для Twitch?',
      a6: 'При включении этой опции в настройках открывается максимальное доступное качество Twitch (вплоть до 1440p и 4K на совместимых экранах). Через вспомогательный сервер запрашивается только список качеств — само видео идёт напрямую, а данные аккаунта никуда не передаются.',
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
      heroSubtitle: 'Boosty subscriptions, in-player comments & reactions, Twitch live streams & Multistream up to 1440p/4K, live chats with emotes, and fast search — built for a regular TV remote.',
      ctaDownload: 'Download APK',
      ctaDownloadDirect: 'Download latest APK',
      ctaDownloadPhone: 'Download APK to phone',
      ctaDownloadPc: 'Download APK for ADB',
      trustFree: 'Free',
      trustUpdate: 'In-app TV updates',
      trustPackage: 'Android TV 6.0+ · Single APK',
      zoomBtn: 'Fullscreen',
      screenHome: 'Home Screen',
      screenSettings: 'Settings',
      screenSearch: 'Search & Voice',
      featEyebrow: 'Built for TV remotes',
      featTitle: 'Designed for TVs and projectors',
      f1Title: 'Boosty & Twitch — combined or standalone',
      f1Text: 'Use both services together, Boosty only, or Twitch only, and hide unwanted channels without unsubscribing. Watch progress syncs with Boosty, Continue / History / Queue lives in the top bar, plus Multistream (2 live streams side-by-side) and Twitch VODs & clips.',
      modeBoostyHint: 'Boosty mode: subscriptions, in-player comments & reactions, video chapters, live streams, and Boosty live chat.',
      modeTwitchHint: 'Twitch mode: streams up to 1440p/4K, 2-stream Multistream, VODs with Chat Replay, clips, and live chat with 7TV/BTTV/FFZ emotes.',
      modeTwistyHint: 'Combined mode: Boosty subscriptions & comments + Twitch live streams, VODs, and Multistream on one screen.',
      f2Title: 'In-Player Comments, Live Chats & Multistream',
      f2Text: 'Read & post Boosty comments, react with 6 emojis, and jump via clickable timestamps right inside the player. Twitch up to 1440p/4K, 2-stream Multistream, live chats, video chapters, quick-switch rail (▼), Auto Frame Rate, and Vimu / MX / VLC / Nova support.',
      f3Title: 'Fast Search, Voice & Favorites',
      f3Text: 'Find any subscription video, live stream, or Twitch channel (with VODs & clips) in a split second, plus voice search from your remote. Hold OK on any card to open the creator, jump to comments, add to Queue/Favorites, or find similar videos.',
      f4Title: '3 Themes, Honest Grid Scaling & Full RU/EN UI',
      f4Text: 'Try switching themes right here: Twisty Signature, pure Dark for OLEDs and projectors, or Light. Honest 5 / 4 / 3-column grid scaling, TV overscan safety, instant RU/EN switch, Android 6.0+ support, and one-click TV updates.',
      instEyebrow: 'Quick start · Android 6.0+',
      instTitle: 'Install from any device',
      tabTv: '📺 TV / Projector',
      tabPhone: '📱 Phone → TV',
      tabAdb: '💻 PC via ADB',
      tabAuth: '🔑 Sign In',
      tvStep1: 'Open this page in your TV/projector browser (TV Bro, BrowseHere, Downloader) or click the big download button below.',
      tvStep2: 'Open the downloaded twisty-v*.apk file and allow installation from this source if Android TV prompts.',
      tvStep3: 'No manual updates needed afterwards — Twisty checks GitHub Releases and updates directly on your TV.',
      urlForDownloader: 'Direct link for Downloader:',
      phoneStep1: 'Download the single APK (~3.7 MB) directly to your phone below.',
      phoneStep2: 'Send the file to your TV box or projector via Send Files to TV, LocalSend, or USB drive.',
      phoneStep3: 'Open the APK in a TV file manager and confirm installation.',
      adbNote: 'Download the APK to your computer and install over your local network (check your TV box IP in network settings):',
      copyBtn: 'Copy',
      copiedBtn: 'Copied ✓',
      verifyNote: 'File integrity is verified automatically',
      authIntro: 'Connecting just one service is enough to start — you can add the second anytime in Settings → Accounts.',
      authB1: '<strong>Login / Email / Google on TV</strong> — sign in right on your TV screen with a smooth on-screen cursor for your remote.',
      authB2: '<strong>Phone number (SMS)</strong> — for Boosty accounts with a linked phone number.',
      authT1: '<strong>QR Code (Recommended)</strong> — scan with your phone and confirm sign-in in a couple of seconds.',
      authT2: '<strong>Username & password</strong> — alternative sign-in directly on your TV.',
      remEyebrow: 'Zero mouse required',
      remTitle: 'Native TV remote controls',
      remUiTitle: 'Browsing & Feed',
      remPlayerTitle: 'During Playback',
      kArrows: 'Move focus across cards, rows, and settings drawer',
      kOk: 'Open video, live stream, or creator (Play launches directly from any card)',
      kHoldOkKey: 'Hold OK',
      kHoldOk: 'Context menu: Creator · Comments · Queue · Favorites ★ · Similar',
      kBackKey: 'Back ×2',
      kBack: 'Go back keeping focus; double-press on Home to exit',
      kpPlay: 'Play / Pause video',
      kpSeek: 'Seek ±10 seconds (hold to accelerate)',
      kMenuKey: 'Menu',
      kpMenu: '↑ / Menu — player overlay (quality, Boosty comments & reactions, chat, speed); ↓ — quick-switch streams & queue',
      kBackSingle: 'Back',
      kpBack: 'Hide controls or exit player',
      clEyebrow: 'Live from GitHub Releases',
      clTitle: 'Latest updates',
      clAll: 'All releases →',
      faqEyebrow: 'FAQ',
      faqTitle: 'Good to know before installing',
      q1: 'Is this an official Boosty or Twitch app?',
      a1: 'No. Twisty is an independent unofficial Android TV client. Viewing paid Boosty posts requires an active subscription on your account.',
      q2: 'Will it run on my TV box or projector?',
      a2: 'Yes — any Android TV / Google TV / Android 6.0+ device or projector. One APK (~3.7 MB) works across devices, and you can adjust the interface size (S / M / L) in Settings.',
      q3: 'Are builds safe and how are updates checked?',
      a3: 'Every release is signed with the same developer key and published only on GitHub and 4PDA. Before installing an update, the app checks that the file downloaded completely and has not been altered.',
      q4: 'Can I use Vimu Media Player or another external player?',
      a4: 'Yes. Go to Settings → Playback → Player and pick any installed external player (Vimu, MX Player, VLC, Nova, etc.). Twisty picks a compatible resolution and remembers where you stopped.',
      q5: 'Where can I report bugs or suggest features?',
      a5: 'Open an issue on GitHub (ready-made templates available) or post in the official 4PDA thread linked in the header and footer.',
      q6: 'How does "1080p+ RU" mode for Twitch work?',
      a6: 'When turned on in Settings, Twitch streams unlock up to 1440p and 4K on compatible displays. Only the list of stream qualities is fetched through a helper server — video plays directly and your account details are never shared.',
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
    updateModeHint();
    if (activeReleaseState) renderReleaseState(activeReleaseState);
  }

  // --- Interactive Mode Pills in Feature Card 1 ---
  var activeMode = 'twisty';
  var modeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-mode]'));

  function updateModeHint() {
    var hintEl = document.getElementById('modeHint');
    if (!hintEl) return;
    var map = {
      boosty: 'modeBoostyHint',
      twitch: 'modeTwitchHint',
      twisty: 'modeTwistyHint'
    };
    var key = map[activeMode] || 'modeTwistyHint';
    hintEl.setAttribute('data-i18n', key);
    if (I18N[currentLang] && I18N[currentLang][key]) {
      hintEl.textContent = I18N[currentLang][key];
    }
  }

  function selectMode(mode) {
    activeMode = mode;
    modeButtons.forEach(function (b) {
      var act = b.getAttribute('data-mode') === mode;
      b.classList.toggle('mini-pill-active', act);
      b.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
    updateModeHint();
  }

  modeButtons.forEach(function (b, i) {
    b.addEventListener('click', function () {
      selectMode(b.getAttribute('data-mode'));
    });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        var next = modeButtons[(i + 1) % modeButtons.length];
        selectMode(next.getAttribute('data-mode'));
        next.focus();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        var prev = modeButtons[(i - 1 + modeButtons.length) % modeButtons.length];
        selectMode(prev.getAttribute('data-mode'));
        prev.focus();
      }
    });
  });

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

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
    if (cap && stageTabs && stageTabs[activeScreenIdx]) {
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

  // --- Copy Buttons (ADB Command & Downloader URL) ---
  function bindCopyButton(btn, getText) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      var text = getText();
      if (!text) return;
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
        btn.textContent = I18N[currentLang].copiedBtn;
        setTimeout(function () {
          btn.textContent = I18N[currentLang].copyBtn;
        }, 1800);
      }
    });
  }

  var copyAdbBtn = document.getElementById('copyAdbBtn');
  var adbCode = document.getElementById('adbCode');
  bindCopyButton(copyAdbBtn, function () { return adbCode ? adbCode.textContent : ''; });

  var copyUrlBtn = document.getElementById('copyUrlBtn');
  var downloaderUrl = document.getElementById('downloaderUrl');
  bindCopyButton(copyUrlBtn, function () { return downloaderUrl ? 'https://' + downloaderUrl.textContent.trim() : ''; });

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

  applyLang(currentLang);
  hydrateReleases();
})();
