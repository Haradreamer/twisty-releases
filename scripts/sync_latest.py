#!/usr/bin/env python3
"""
Synchronize Haradreamer/twisty-releases latest APK & GitHub Pages landing.

1. Finds the latest published non-prerelease GitHub Release (waiting up to 90s
   for the versioned twisty-v*.apk asset to finish uploading if triggered right
   as a release is created).
2. Ensures a stable-named alias asset `twisty-latest.apk` exists on that release
   with identical bytes, so:
     https://github.com/Haradreamer/twisty-releases/releases/latest/download/twisty-latest.apk
   always serves the newest signed APK via direct HTTP 302.
3. Regenerates `docs/latest.json`, `docs/download.html`, `docs/sitemap.xml`,
   and updates the static fallback markers inside `docs/index.html`.
"""

import datetime
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "Haradreamer/twisty-releases")
TOKEN = os.environ.get("GITHUB_TOKEN", "")
API_BASE = f"https://api.github.com/repos/{REPO}"
LATEST_ALIAS_NAME = "twisty-latest.apk"
LATEST_ALIAS_URL = f"https://github.com/{REPO}/releases/latest/download/{LATEST_ALIAS_NAME}"
PREFERRED_APK_RE = re.compile(r"^twisty-v(\d+(?:\.\d+)*)\.apk$")
FALLBACK_APK_RE = re.compile(r"^(?:twisty|boosty-tv)-v(\d+(?:\.\d+)*)\.apk$")

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"


def gh_request(url, method="GET", data=None, content_type="application/json"):
    headers = {
        "User-Agent": "Twisty-Release-Sync",
        "Accept": "application/vnd.github+json",
    }
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    if data is not None and content_type:
        headers["Content-Type"] = content_type
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=60) as resp:
        raw = resp.read()
        if not raw:
            return None
        ctype = resp.headers.get("Content-Type", "")
        if "json" in ctype:
            return json.loads(raw.decode("utf-8"))
        return raw


def pick_apk(assets):
    uploaded = [a for a in (assets or []) if a.get("state", "uploaded") == "uploaded" and a.get("size", 0) > 0]
    for a in uploaded:
        if PREFERRED_APK_RE.match(a.get("name", "")):
            return a
    for a in uploaded:
        if FALLBACK_APK_RE.match(a.get("name", "")):
            return a
    return None


def parse_version_tuple(tag_or_name):
    m = re.search(r"(\d+(?:\.\d+)*)", tag_or_name or "")
    if not m:
        return (0,)
    return tuple(int(p) for p in m.group(1).split("."))


def extract_bullets(body, limit=4):
    if not body:
        return []
    out = []
    for raw_line in body.replace("\r", "").splitlines():
        line = raw_line.strip()
        if line.startswith("- ") or line.startswith("* "):
            clean = line[2:].replace("**", "").replace("`", "").strip()
            if clean:
                out.append(clean)
        if len(out) >= limit:
            break
    return out


def format_ru_date(iso_str):
    try:
        dt = datetime.datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        return dt.strftime("%d.%m.%Y")
    except Exception:
        return datetime.date.today().strftime("%d.%m.%Y")


def fetch_valid_releases():
    rels = gh_request(f"{API_BASE}/releases?per_page=15") or []
    valid = [r for r in rels if not r.get("draft") and not r.get("prerelease")]
    valid.sort(key=lambda r: parse_version_tuple(r.get("tag_name", "")), reverse=True)
    return valid


def ensure_latest_alias(release, apk_asset):
    if not TOKEN:
        print("No GITHUB_TOKEN set; skipping twisty-latest.apk asset sync.")
        return apk_asset.get("digest", "")

    expected_size = apk_asset["size"]
    expected_digest = (apk_asset.get("digest") or "").lower()
    existing_alias = next(
        (a for a in release.get("assets", []) if a.get("name") == LATEST_ALIAS_NAME),
        None,
    )
    if existing_alias and existing_alias.get("size") == expected_size:
        alias_digest = (existing_alias.get("digest") or "").lower()
        if not expected_digest or not alias_digest or alias_digest == expected_digest:
            print(f"{LATEST_ALIAS_NAME} already up to date on {release['tag_name']}.")
            return expected_digest

    print(f"Downloading {apk_asset['name']} ({expected_size} bytes) to mirror as {LATEST_ALIAS_NAME}...")
    apk_bytes = gh_request(apk_asset["browser_download_url"], content_type=None)
    sha256_hex = hashlib.sha256(apk_bytes).hexdigest()

    if existing_alias:
        print(f"Deleting stale {LATEST_ALIAS_NAME} (id={existing_alias['id']})...")
        gh_request(f"{API_BASE}/releases/assets/{existing_alias['id']}", method="DELETE")

    upload_base = release["upload_url"].split("{")[0]
    upload_url = f"{upload_base}?name={urllib.parse.quote(LATEST_ALIAS_NAME)}"
    print(f"Uploading {LATEST_ALIAS_NAME} to release {release['tag_name']}...")
    gh_request(
        upload_url,
        method="POST",
        data=apk_bytes,
        content_type="application/vnd.android.package-archive",
    )
    print(f"Uploaded {LATEST_ALIAS_NAME} (sha256:{sha256_hex}).")
    return f"sha256:{sha256_hex}"


def render_releases_html(top_releases):
    cards = []
    for rel in top_releases:
        tag = html.escape(rel["tag"])
        date = html.escape(rel["date_ru"])
        bullets = rel["bullets"] or [rel["name"] or rel["tag"]]
        items_html = "\n".join(f"              <li>{html.escape(b)}</li>" for b in bullets)
        dl_url = html.escape(rel["apk_url"] or rel["html_url"])
        dl_label = html.escape(rel["apk_name"] or rel["tag"])
        cards.append(
            f"""          <article class="card release-card">
            <div class="release-top">
              <span class="release-tag">{tag}</span>
              <span class="release-date">{date}</span>
            </div>
            <ul>
{items_html}
            </ul>
            <a class="release-dl" href="{dl_url}" target="_blank" rel="noopener">{dl_label} →</a>
          </article>"""
        )
    return "\n\n".join(cards)


def replace_marker(text, marker, replacement):
    pattern = re.compile(
        rf"(<!-- AUTO-SYNC:{re.escape(marker)}:START -->).*?(<!-- AUTO-SYNC:{re.escape(marker)}:END -->)",
        re.DOTALL,
    )
    if not pattern.search(text):
        return text
    return pattern.sub(rf"\1{replacement}\2", text, count=1)


def main():
    valid = []
    latest = None
    apk = None

    # Wait up to 90s for APK asset upload right after release creation
    for attempt in range(18):
        valid = fetch_valid_releases()
        if valid:
            latest = valid[0]
            apk = pick_apk(latest.get("assets", []))
            if apk:
                break
        print(f"Waiting for APK asset on latest release (attempt {attempt + 1}/18)...")
        time.sleep(5)

    if not latest or not apk:
        print("ERROR: Could not find a published release with a matching twisty-v*.apk asset.", file=sys.stderr)
        sys.exit(1)

    tag = latest["tag_name"]
    version = tag.lstrip("v")
    digest = ensure_latest_alias(latest, apk)
    sha256_clean = digest.replace("sha256:", "") if digest else ""
    size_bytes = apk["size"]
    size_mb = f"{size_bytes / (1024 * 1024):.2f}"
    published_at = latest.get("published_at", "")

    top_three = []
    for rel in valid[:3]:
        rel_apk = pick_apk(rel.get("assets", []))
        top_three.append(
            {
                "tag": rel["tag_name"],
                "name": rel.get("name") or rel["tag_name"],
                "published_at": rel.get("published_at", ""),
                "date_ru": format_ru_date(rel.get("published_at", "")),
                "html_url": rel.get("html_url", ""),
                "apk_name": rel_apk["name"] if rel_apk else "",
                "apk_url": rel_apk["browser_download_url"] if rel_apk else rel.get("html_url", ""),
                "size_bytes": rel_apk["size"] if rel_apk else 0,
                "bullets": extract_bullets(rel.get("body", "")),
            }
        )

    latest_payload = {
        "tag": tag,
        "version": version,
        "name": latest.get("name") or f"Twisty {tag}",
        "published_at": published_at,
        "date_ru": format_ru_date(published_at),
        "apk_name": apk["name"],
        "apk_url": apk["browser_download_url"],
        "latest_url": LATEST_ALIAS_URL,
        "size_bytes": size_bytes,
        "size_mb": size_mb,
        "sha256": sha256_clean,
        "html_url": latest.get("html_url", ""),
        "releases": top_three,
    }

    DOCS.mkdir(parents=True, exist_ok=True)
    (DOCS / "latest.json").write_text(
        json.dumps(latest_payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    # Write instant direct-download redirect page for TV Downloader / 4PDA / Telegram
    direct_url_esc = html.escape(apk["browser_download_url"])
    apk_name_esc = html.escape(apk["name"])
    tag_esc = html.escape(tag)
    download_html = f"""<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="refresh" content="0; url={direct_url_esc}" />
  <title>Скачивание Twisty {tag_esc}…</title>
  <link rel="icon" href="favicon.svg" type="image/svg+xml" />
  <style>
    body {{
      margin: 0; min-height: 100vh; display: grid; place-items: center;
      background: #0d0c14; color: #f7f6fb; padding: 24px; text-align: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }}
    .box {{
      max-width: 520px; padding: 32px 28px; border-radius: 24px;
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14);
    }}
    a.btn {{
      display: inline-block; margin-top: 18px; padding: 14px 28px; border-radius: 999px;
      background: linear-gradient(135deg, #9146ff, #c45295, #f15f2c);
      color: #fff; font-weight: 700; text-decoration: none;
    }}
    p.sub {{ color: #b8b4cc; font-size: 0.95rem; }}
    a.back {{ color: #c084fc; text-decoration: none; display: inline-block; margin-top: 16px; }}
  </style>
  <script>window.location.replace({json.dumps(apk["browser_download_url"])});</script>
</head>
<body>
  <div class="box">
    <h1>Twisty {tag_esc}</h1>
    <p class="sub">Загрузка <strong>{apk_name_esc}</strong> ({size_mb} МБ) начнётся автоматически…</p>
    <a class="btn" href="{direct_url_esc}">Скачать {apk_name_esc}</a><br />
    <a class="back" href="./">← Вернуться на сайт Twisty</a>
  </div>
</body>
</html>
"""
    (DOCS / "download.html").write_text(download_html, encoding="utf-8")

    # Update static fallback markers inside docs/index.html
    index_path = DOCS / "index.html"
    if index_path.exists():
        idx = index_path.read_text(encoding="utf-8")
        idx = replace_marker(idx, "HERO-PILL", f"{tag_esc} · {size_mb} МБ · Android TV 6.0+")
        idx = replace_marker(idx, "ADB", f"adb connect 192.168.1.XXX:5555\nadb install -r {apk_name_esc}")
        idx = replace_marker(idx, "RELEASES", "\n" + render_releases_html(top_three) + "\n        ")
        idx = re.sub(
            r'(<span class="btn-meta js-apk-meta">)[^<]*(</span>)',
            rf"\g<1>{tag_esc}\2",
            idx,
        )
        index_path.write_text(idx, encoding="utf-8")

    # Update sitemap lastmod
    today = datetime.date.today().isoformat()
    sitemap_path = DOCS / "sitemap.xml"
    if sitemap_path.exists():
        sm = sitemap_path.read_text(encoding="utf-8")
        sm = re.sub(r"<lastmod>[^<]+</lastmod>", f"<lastmod>{today}</lastmod>", sm)
        sitemap_path.write_text(sm, encoding="utf-8")

    print(f"Synced docs/ to {tag} ({apk['name']}, {size_mb} MB).")


if __name__ == "__main__":
    main()
