# DesiGram

**Apna App, Apni Bhasha, Apna Paisa.**

An Indian social media app built with Flutter and Appwrite. Owner credit:
Tinku Rathour, Agra. Package name: `com.desigram.app`.

The app talks to a real Appwrite backend: real accounts, real uploads, real
messages, real calls. Nothing is mocked. Where something is not configured yet,
the screen says so instead of pretending.

---

## What works today

| Area | What is there |
| --- | --- |
| Accounts | Sign up in four steps (name, phone, email, password), sign in, password reset, change password, two-factor toggle, account switching, email verification screen |
| Feed | For you, Following, Latest and Desi AI tabs; pagination; likes, saves and counters; caption with hashtags; report; repost; delete |
| Posts | Gallery or camera, up to ten photos, photo filters (Warm, Cool, Mono, Vivid, Fade) baked into the file, caption, location, audience, drafts, scheduled time |
| Stories | Upload, 24 hour expiry, viewer with progress bars, video stories, replies, viewer count, archive and highlights, close friends |
| Reels | Upload, vertical player, likes, saves, view counts, audio name |
| Profile | Instagram-style header, avatar and cover upload, bio, website, stats, followers and following lists, follow requests, private accounts, QR code, block, report, saved collections |
| Chat | One-to-one and group threads, text, photo and video, voice notes, replies, reactions, delete, read receipts, message search, message requests, realtime with polling fallback |
| Calls | Voice and video calls through Agora; mute, speaker, camera switch, end. Needs the token function (below) |
| Search | People, posts, hashtags and places, recent searches |
| Notifications | In-app list, unread badge, per-type preferences |
| Communities | Create and join, posts, polls with voting, events, members |
| Business | Product catalog, promotion campaigns |
| Money | Wallet view, earnings, payout request (server ledger), referrals |
| Creator | Studio, analytics screen, data export |
| Admin | Admin panel and platform admin, maintenance switch, verification |
| AI | Desi AI centre: chat, captions, hashtags, bio, translate, summarise, image (through the `ai-proxy` function) |
| Languages | English and Hindi across the core UI; other Indian languages fall back to English until translated |

## What is not built yet

- Live streaming (needs an RTMP provider)
- Real money movement (needs Razorpay or Cashfree with KYC)
- Push notifications delivery (needs FCM credentials)
- Video transcoding and thumbnails (needs a media service)
- Web version and a public profile page at `desigram.app`

These need an outside account, not more code. Until then the screens state that
the service is not configured.

---

## Setup

### 1. Appwrite database

```bash
APPWRITE_API_KEY=your_key node scripts/setup-appwrite.mjs
```

Creates 39 collections, their attributes and indexes, and 6 storage buckets in
the database id you pass. Re-running is safe: existing items are skipped.

No computer? Add `APPWRITE_API_KEY` as a repository secret and run
**Actions -> Setup Appwrite backend**.

The API key needs these scopes: `databases.read`, `databases.write`,
`storage.read`, `storage.write`.

### 2. Functions

| Function | Folder | Purpose |
| --- | --- | --- |
| `ai-proxy` | `functions/ai-proxy` | AI calls; holds the provider key |
| `wallet` | `functions/wallet` | Ledger, payouts, account deletion |
| `notifications` | `functions/notifications` | Fan-out and scheduled cleanup |
| `moderation` | `functions/moderation` | Reports, verification, suspension |
| `agora-token` | `functions/agora-token` | Short-lived call tokens |

Each function is deployed from its own zip. Environment variables are listed in
`functions/README.md`.

For AI, set `AI_PROVIDER=sarvam` with a Sarvam key, or `AI_PROVIDER=openai`
with any OpenAI-compatible endpoint (Gemini works).

### 3. Build the APK

On a computer:

```bash
cp dart_defines.example.json dart_defines.json
./build.sh
```

On GitHub: upload `Desigram-Flutter-App.zip`, keep `.github/workflows/build.yml`,
add the secrets and variables, then run **Actions -> Build**.

Build-time values (all optional, defaults are in `lib/core/config/app_config.dart`):

| Define | Meaning |
| --- | --- |
| `APPWRITE_ENDPOINT` | Appwrite endpoint |
| `APPWRITE_PROJECT_ID` | Project id |
| `APPWRITE_DATABASE_ID` | Database id |
| `AI_PROXY_FUNCTION_ID` | AI function id, default `ai-proxy` |
| `AGORA_APP_ID` | Agora App ID for calls |

The Agora **App Certificate** never goes into the app. It lives in the
`agora-token` function environment only.

---

## Project layout

```
lib/
  core/        config, theme, colours, translations, helpers
  models/      profile, post, comment, story, reel, chat, wallet, community
  services/    Appwrite client, auth, database, storage, content, AI, calls
  providers/   auth, feed, profile, stories, chat, notifications, wallet, search
  navigation/  router and guards
  screens/     auth, feed, explore, reels, stories, profile, chat, calls,
               notifications, ai, wallet, creator, communities, business,
               settings, admin, about
  widgets/     shared UI
assets/        128 original images (logo, icons, illustrations, placeholders)
functions/     five Appwrite Functions
scripts/       schema and setup
test/          23 unit and widget tests
```

## Checks

```bash
flutter analyze   # no errors
flutter test      # 23 tests
./build.sh        # release APK
```

## License

Private project. All artwork in `assets/` was generated for this project; no
third-party or copyrighted material is included.
