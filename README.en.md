<div align="center">

<img src="assets/banner.jpg" alt="Twisty — Boosty & Twitch for Android TV" width="760" />

<h1>Twisty</h1>

<p><strong>Boosty &amp; Twitch on the big screen for Android TV.</strong><br/>
Subscriptions, live streams, live chat, and smart search — built for TV remotes.</p>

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
  <a href="https://github.com/Haradreamer/twisty-releases/releases/latest"><strong>📥 Download APK</strong></a>
  &nbsp;·&nbsp;
  <a href="#-features">Features</a>
  &nbsp;·&nbsp;
  <a href="#-installation">Installation</a>
  &nbsp;·&nbsp;
  <a href="#-remote-controls">Controls</a>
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
- **Unified feed & Live row** — "Continue Watching", new subscription uploads, full creator pages with tag filters, plus live Twitch & Boosty streams right at the top.
- **Built-in & External players** — Media3/ExoPlayer with quality selection (`Auto`, `360p`–`1440p`, or `Ask`), playback speed, audio tracks, and subtitles; plus external player support (e.g. **Vimu Media Player**) with progress sync.
- **3-mode Twitch live chat** — toggle between **Off**, **Overlay** (translucent gradient), and **Split screen** right inside the player, alongside Twitch stream ad filtering.
- **Glass & Capsule UI + 3 themes** — *Dark Minimal*, *Light Minimal*, and *Twisty Signature* (`#9146FF → #F15F2C`), UI scaling (`86% / 100% / 114%`), and instant `RU / EN` language switch.
- **Smart & Voice Search** — progressive cross-channel search by title and tags plus Android TV voice input.
- **In-app Auto-Updater** — checks GitHub Releases automatically or manually from Settings, with `SHA-256` verification.

## 📥 Installation

**Requirements:** Android TV / Google TV / Android TV box running **Android 6.0 (API 23)** or higher (~3.6 MB APK).

1. Download **`twisty-v*.apk`** from the [Latest Release](https://github.com/Haradreamer/twisty-releases/releases/latest).
2. Install it via a TV file manager, **Downloader**, **Send Files to TV**, or ADB:
   ```bash
   adb install -r twisty-v0.9.26.apk
   ```
3. Sign in to **Boosty** (email/password/Google via on-screen virtual cursor or phone SMS) and/or **Twitch** (QR Device Code or login/password). One service is enough to get started.

## 🎮 Remote Controls

| Key | In App | In Player |
|---|---|---|
| **↑ ↓ ← →** | Navigate cards & menus | `← / →` seek ±10s (hold to accelerate), `↑ / ↓` open controls |
| **OK / Enter** | Select / Open | Play / Pause |
| **Menu** | — | Open player controls (Quality, Speed, Audio, Subtitles, Twitch Chat) |
| **Back** | Return (preserves focus) | Hide overlay / Exit player |

## 💬 Feedback

- 🐛 [Report a bug](https://github.com/Haradreamer/twisty-releases/issues/new?template=bug_report.yml)
- 💡 [Request a feature](https://github.com/Haradreamer/twisty-releases/issues/new?template=feature_request.yml)
- 📋 [Changelog](CHANGELOG.md)
