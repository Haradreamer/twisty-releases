<div align="center">

<img src="assets/banner.jpg" alt="Twisty — Boosty & Twitch for Android TV" width="760" />

<h1>Twisty</h1>

<p><strong>Boosty &amp; Twitch on the big screen for Android TV &amp; projectors.</strong><br/>
Subscriptions, live streams, Twitch &amp; Boosty live chat with 7TV/BTTV/FFZ, AFR, sleep timer, and hybrid global search — built for TV remotes.</p>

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
> This repository is the official public release channel for signed APKs, documentation, the [project landing page](https://haradreamer.github.io/twisty-releases/), and issue tracking.

## ✨ Features

- **Boosty + Twitch in one TV app** — switch between `Twisty` (combined), `Boosty`-only, or `Twitch`-only modes at any time.
- **Unified feed, server timecode sync & 24/7 live monitoring** — Boosty watch progress syncs back to Boosty servers, live Twitch & Boosty streams stay on top with HD `1280×720` previews auto-refreshed every 5 min, plus 30-second live monitoring with compact corner alerts even over active playback.
- **Live chat for BOTH Twitch & Boosty (3 modes)** — toggle **Off**, **Overlay**, or **Split screen** with configurable font size (**S / M / L**) and Creator/Mod badges:
  - **Twitch**: last 35 messages history via Robotty on join + native, **7TV, BTTV, and FFZ** emotes.
  - **Boosty**: real-time Centrifuge WebSocket + HTTP history/polling fallback.
- **Twitch 1080p RU proxy + Low-Latency AdBlock** — manifest-only ReYohoho M3U8 proxy (no video/token proxying, fast fallback), ad-segment filtering, and ~6s low-latency HLS.
- **Media3 Player, AFR, Sleep Timer & External Players** — instant quality switching (`Auto`, `360p`–`1440p`, `Ask`) with active quality indicator, **Auto Frame Rate (AFR)** HDMI refresh matching, **Sleep Timer** (`15 / 30 / 60 / 90 min`), triple sleep/screensaver protection, A/V resync after long pauses, plus external players (**Vimu**, **MX Player**, **VLC**) with progress sync.
- **Hybrid Global Search, Voice & Favorites (`★`)** — instant Boosty server search (~300 ms) paired with full local channel indexing, active live streams in search, voice input, and long-press **OK** context menu (Creator · Favorites · Similar by tags).
- **Glass & Capsule UI + 3 themes + Legacy TV SSL** — *Dark Minimal*, *Light Minimal*, and *Twisty Signature*, jitter-free scaling (`86% / 100% / 115%`), bundled **HARICA 2021 / ISRG Root X1** SSL certificates for Android 6.0+, double-Back exit, `RU / EN` toggle, and `SHA-256` auto-updater.

## 📥 Installation

**Requirements:** Android TV / Google TV / Android TV box or projector running **Android 6.0 (API 23)** or higher (~3.7 MB universal APK).

1. Download **`twisty-latest.apk`** directly from [GitHub Releases](https://github.com/Haradreamer/twisty-releases/releases/latest/download/twisty-latest.apk) or open `haradreamer.github.io/twisty-releases/download.html` in TV **Downloader**.
2. Or install via ADB:
   ```bash
   adb install -r twisty-v1.3.0.apk
   ```
3. Sign in to **Boosty** (email/password/Google via 60 fps virtual cursor or phone SMS) and/or **Twitch** (QR Device Code or login/password). One service is enough to start.

## 🎮 Remote Controls

| Key | In App | In Player |
|---|---|---|
| **↑ ↓ ← →** | Navigate cards & menus | `← / →` seek ±10s (hold to accelerate), `↑ / ↓` open controls |
| **OK / Enter / Play** | Select / Launch video | Play / Pause |
| **Long-press OK / Menu** | Context menu (Author, Favorites, Similar) | Player controls (Quality, Speed, Audio, Subtitles, Chat, Sleep Timer) |
| **Back** | Return (double-press on Home to exit) | Hide overlay / Exit player |

## 💬 Feedback

- 🌐 [Project Website](https://haradreamer.github.io/twisty-releases/)
- 💬 [4PDA Thread](https://4pda.to/forum/index.php?showtopic=1132767)
- 🐛 [Report a bug](https://github.com/Haradreamer/twisty-releases/issues/new?template=bug_report.yml)
- 💡 [Request a feature](https://github.com/Haradreamer/twisty-releases/issues/new?template=feature_request.yml)
- 📋 [Changelog](CHANGELOG.md)
