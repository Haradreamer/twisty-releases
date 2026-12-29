<div align="center">

<img src="assets/banner.jpg" alt="Twisty — Boosty & Twitch for Android TV" width="760" />

<h1>Twisty</h1>

<p><strong>Boosty &amp; Twitch on the big screen for Android TV.</strong><br/>
Subscriptions, live streams, live chat, favorites, and full global search — built for TV remotes.</p>

<p>
  <a href="https://github.com/Haradreamer/twisty-releases/releases/latest">
    <img src="https://img.shields.io/github/v/release/Haradreamer/twisty-releases?label=Release&color=9146FF&style=for-the-badge" alt="Latest Release" />
  </a>
  <a href="https://github.com/Haradreamer/twisty-releases/releases">
    <img src="https://img.shields.io/github/downloads/Haradreamer/twisty-releases/total?label=Downloads&color=F15F2C&style=for-the-badge" alt="Downloads" />
  </a>
  <img src="https://img.shields.io/badge/Android%20TV-6.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android TV 6.0+" />
  <img src="https://img.shields.io/badge/UI-RU%20%2F%20EN-1F2937?style=for-the-badge" alt="RU / EN" />
</p>

<p>
  <a href="https://haradreamer.github.io/twisty-releases/"><strong>🌐 Project Website</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Haradreamer/twisty-releases/releases/latest/download/twisty-latest.apk"><strong>📥 Download APK</strong></a>
  &nbsp;·&nbsp;
  <a href="https://4pda.to/forum/index.php?showtopic=1132767"><strong>4PDA</strong></a>
  &nbsp;·&nbsp;
  <a href="#-features">Features</a>
  &nbsp;·&nbsp;
  <a href="#-installation">Installation</a>
  &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Changelog</a>
  &nbsp;·&nbsp;
  <a href="README.md">🇷🇺 Русский</a>
</p>

</div>

---

> [!IMPORTANT]
> **Unofficial client.** Twisty is an independent project and is not affiliated with Boosty or Twitch. Paid Boosty posts require an active subscription on your account.
>
> This repository is the official public release channel for signed APKs, documentation, and issue tracking.

## ✨ Features

- **Boosty + Twitch in one TV app** — switch between `Twisty` (combined), `Boosty`-only, or `Twitch`-only modes at any time.
- **Unified feed & Live monitoring** — "Continue Watching", new subscription uploads, full creator pages, live Twitch & Boosty streams at the top (with HD `1280×720` Twitch previews), plus 30-second live monitoring with compact corner alerts even over active playback.
- **Favorites (`★`) & Long-press menu** — hold **OK** (or press **Menu**) on any video card to open the creator page, save to local **Favorites**, or find **similar videos** by matching tags.
- **Full global & Voice Search** — background indexing across all pages of every subscribed channel (matching titles, untitled post text, tags, and authors) plus Android TV voice input.
- **Built-in & External players** — Media3/ExoPlayer with quality selection (`Auto`, `360p`–`1440p`, or `Ask`), playback speed, audio tracks, subtitles, triple sleep/screensaver protection, A/V resync & Boosty URL auto-refresh after long pauses, plus external players (**Vimu**, **MX Player**, **VLC**) with progress sync.
- **3-mode Twitch live chat** — toggle between **Off**, **Overlay** (translucent gradient), and **Split screen** inside the player, alongside Twitch stream ad filtering.
- **Glass & Capsule UI + 3 themes** — *Dark Minimal*, *Light Minimal*, and *Twisty Signature* (`#9146FF → #F15F2C`), jitter-free UI scaling (`86% / 100% / 115%`), double-back exit confirmation, instant `RU / EN` switch, and in-app `SHA-256` auto-updater.

## 📥 Installation

**Requirements:** Android TV / Google TV / Android TV box running **Android 6.0 (API 23)** or higher (~3.6 MB APK).

1. Download **`twisty-v*.apk`** from the [Latest Release](https://github.com/Haradreamer/twisty-releases/releases/latest).
2. Install it via a TV file manager, **Downloader**, **Send Files to TV**, or ADB:
   ```bash
   adb install -r twisty-v1.1.2.apk
   ```
3. Sign in to **Boosty** (email/password/Google via on-screen virtual cursor or phone SMS) and/or **Twitch** (QR Device Code or login/password). One service is enough to get started.

## 🎮 Remote Controls

| Key | In App | In Player |
|---|---|---|
| **↑ ↓ ← →** | Navigate cards & menus | `← / →` seek ±10s (hold to accelerate), `↑ / ↓` open controls |
| **OK / Enter** | Select / Open | Play / Pause |
| **Long-press OK / Menu** | Context menu (Author, Favorites, Similar) | Open player controls (Quality, Speed, Audio, Subtitles, Twitch Chat) |
| **Back** | Return (double-press on Home to exit) | Hide overlay / Exit player |

## 💬 Feedback

- 🐛 [Report a bug](https://github.com/Haradreamer/twisty-releases/issues/new?template=bug_report.yml)
- 💡 [Request a feature](https://github.com/Haradreamer/twisty-releases/issues/new?template=feature_request.yml)
- 📋 [Changelog](CHANGELOG.md)
