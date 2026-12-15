# DesiGram

**Apna App, Apni Bhasha, Apna Paisa.**

Indian social media app built with Flutter + Appwrite.
Owner: Tinku Rathour, Agra. Package: `com.desigram.app`.

The app talks to a real Appwrite backend: real accounts, uploads, messages and
tokens. Nothing is mocked. Where a service is not configured, the screen says so.

---

## Features

| Area | What is built |
| --- | --- |
| Accounts | 4-step signup (name, phone, email, password), login, password reset, change password, 2FA toggle, account switching, email verification |
| Feed | For you / Following / Latest / **Desi AI** tabs, pagination, like, save, comment, repost, report, delete, earnings chip, notification badge |
| Posts | Gallery or camera, up to 10 images, 5 filters baked into the file, caption, location, audience, drafts, scheduled time |
| Stories | Upload, 24h expiry, viewer with progress, video stories, replies, archive, highlights, close friends |
| Reels | Upload, vertical player, likes, saves, views |
| Profile | Instagram-style header, avatar/cover upload, bio, website, stats, follower lists, follow requests, private accounts, QR, block, report, saved |
| Chat | 1:1 and group, text, photo, video, voice notes, replies, reactions, delete, read receipts, message search, realtime |
| Calls / Live | Voice, video and live through Agora (token issued by a function) |
| More | Search, notifications + preferences, communities (posts, polls, events, members), business catalog, wallet + payout + referrals, creator studio, analytics, admin panel, data export |
| AI | Desi AI centre: chat, captions, hashtags, bio, translate, summarise, image (through `ai-proxy`) |

## Backend

- **39 collections**, 279 attributes, 75 indexes.
- **1 storage bucket** — `6b0dd6d500130633e845`, 200 MB, 13 extensions
  (Appwrite free plans allow one bucket; every upload uses it).
- **5 functions**: `ai-proxy`, `wallet`, `notifications`, `moderation`, `agora-token`.

## Configuration

| Item | Value |
| --- | --- |
| Endpoint | `https://fra.cloud.appwrite.io/v1` |
| Project ID | `6b0d56180010c4b7ac87` |
| Database ID | `6b0d61420016465acf07` |
| Bucket ID | `6b0dd6d500130633e845` |

No secret is inside the app. Keys live in function environment variables and in
GitHub secrets.

## Setup

### 1. Database and bucket

```bash
APPWRITE_API_KEY=your_key node scripts/setup-appwrite.mjs
```

Creates what is missing and updates an existing bucket to the current limits.
Safe to re-run.

The API key needs `databases.read`, `databases.write`, `storage.read`,
`storage.write`.

### 2. Functions

| Function | Purpose | Environment |
| --- | --- | --- |
| `ai-proxy` | All AI calls | `AI_PROVIDER`, `AI_PROVIDER_KEY`, `AI_MODEL`, `APPWRITE_DATABASE_ID` |
| `wallet` | Ledger, payouts, account deletion | `APPWRITE_DATABASE_ID` (+ `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` for top-ups) |
| `notifications` | Fan-out and cleanup | `APPWRITE_DATABASE_ID` |
| `moderation` | Reports, verification | `APPWRITE_DATABASE_ID` |
| `agora-token` | Call tokens | `AGORA_APP_ID`, `AGORA_APP_CERTIFICATE` |

Set each function's execute permission to **Users** and activate its deployment.

### 3. Build the APK

On a computer:

```bash
cp dart_defines.example.json dart_defines.json
./build.sh
```

On GitHub: keep `.github/workflows/main.yml`, add secret `APPWRITE_API_KEY` and
variable `AGORA_APP_ID`, then run **Actions -> Build**.

| Build define | Meaning |
| --- | --- |
| `APPWRITE_ENDPOINT` | Appwrite endpoint |
| `APPWRITE_PROJECT_ID` | Project id |
| `APPWRITE_DATABASE_ID` | Database id |
| `APPWRITE_BUCKET_ID` | Storage bucket id |
| `AI_PROXY_FUNCTION_ID` | default `ai-proxy` |
| `AGORA_APP_ID` | Agora App ID (public) |

The Agora **App Certificate** never goes into the app.

## Not built yet

- Push delivery (needs Firebase + `google-services.json`)
- Video transcoding (needs Cloudinary or a media server)
- Live payments (needs Razorpay keys; the code path is ready)
- Web version and the public page at `desigram.app` used by reset links

## Checks

```bash
flutter analyze   # no errors
flutter test      # 23 tests pass
./build.sh        # release APK
```

## Layout

```
lib/
  core/        config, theme, colours, translations, helpers
  models/      profile, post, comment, story, reel, chat, wallet, community
  services/    Appwrite client, auth, database, storage, content, AI, calls
  providers/   auth, feed, profile, stories, chat, notifications, wallet, search
  navigation/  router and guards
  screens/     20 feature folders
  widgets/     shared UI
assets/        129 original images
functions/     5 Appwrite Functions
scripts/       schema and setup
test/          23 unit and widget tests
```
