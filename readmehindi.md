# DesiGram — हिंदी गाइड

**अपना ऐप, अपनी भाषा, अपना पैसा।**

DesiGram एक भारतीय सोशल मीडिया ऐप है — Flutter (ऐप) + Appwrite (बैकएंड)।

- पैकेज: `com.desigram.app`
- मालिक: टिंकू राठौर, आगरा

---

## 1. ऐप में क्या बना है

| हिस्सा | क्या है |
| --- | --- |
| अकाउंट | एक पेज का साइनअप (नंबर/ईमेल, पासवर्ड, नाम, यूज़रनेम), लॉगिन, पासवर्ड भूल गए, पासवर्ड बदलें, 2FA, अकाउंट बदलना |
| होम फीड | आपके लिए / फ़ॉलोइंग / नवीनतम / Desi AI — चार टैब, स्टोरी रो, सुझाए गए यूज़र, अनंत स्क्रॉल, नीचे खींचकर रिफ्रेश |
| पोस्ट | गैलरी या कैमरा, 10 फोटो तक, 5 फिल्टर, कैप्शन, लोकेशन, ऑडियंस, ड्राफ्ट, शेड्यूल |
| स्टोरी | अपलोड, 24 घंटे, व्यूअर, वीडियो स्टोरी, रिप्लाई, आर्काइव, हाइलाइट, क्लोज़ फ्रेंड |
| रील्स | अपलोड, प्लेयर, लाइक, कमेंट, सेव, शेयर |
| प्रोफाइल | अवतार, कवर, बायो, स्टैट्स, फ़ॉलोअर सूची, प्राइवेट अकाउंट, QR, ब्लॉक, रिपोर्ट, सेव |
| चैट | 1:1 और ग्रुप, टेक्स्ट, फोटो, वीडियो, वॉइस नोट, रिप्लाई, रिएक्शन, रीड रिसीट, सर्च |
| कॉल / लाइव | Agora से आवाज़, वीडियो और लाइव (टोकन सर्वर से) |
| और भी | सर्च, नोटिफिकेशन, कम्युनिटी (पोल/इवेंट), बिज़नेस कैटलॉग, वॉलेट, कमाई, रेफरल, क्रिएटर स्टूडियो, एडमिन पैनल, डेटा एक्सपोर्ट |
| AI | चैट, कैप्शन, हैशटेग, बायो, अनुवाद, सारांश, इमेज, म्यूजिक स्टूडियो, वीडियो स्टूडियो |

## 2. बैकएंड

- **42 कलेक्शन**, 280 से ज्यादा फील्ड, 73 इंडेक्स
- **1 स्टोरेज बकट** — `6b0dd6d500130633e845` (200 MB, 13 तरह की फाइलें)
- **फंक्शन**: `desigram-ai` (चैट + इमेज + म्यूजिक + वीडियो), `wallet`, `notifications`, `moderation`, `agora-token`

## 3. ज़रूरी IDs

| चीज़ | वैल्यू |
| --- | --- |
| एंडपॉइंट | `https://fra.cloud.appwrite.io/v1` |
| प्रोजेक्ट ID | `6b0d56180010c4b7ac87` |
| डेटाबेस ID | `6b0d61420016465acf07` |
| बकट ID | `6b0dd6d500130633e845` |
| AI फंक्शन ID | `6b1faece00226a6affbc` |

ऐप के अंदर कोई की नहीं है। सारी चाबियाँ सर्वर (फंक्शन के Environment Variables) और GitHub Secrets में रहती हैं।

## 4. सेटअप

### डेटाबेस

```bash
APPWRITE_API_KEY=आपकी_की node scripts/setup-appwrite.mjs
```

जो कलेक्शन नहीं हैं बन जाते हैं, बकट की सेटिंग भी अपडेट हो जाती है। बार-बार चलाना सुरक्षित है।

### फंक्शन के Environment Variables

| फंक्शन | वेरिएबल |
| --- | --- |
| `desigram-ai` | `GROQ_API_KEY`, `GEMINI_API_KEY`, `AI_PROVIDER_KEY`+`AI_PROVIDER_URL`, `AI_IMAGE_MODEL`, `MUSIC_API_KEY`, `MUSIC_API_BASE_URL`, `RUNWAYML_API_SECRET`, `APPWRITE_DATABASE_ID` |
| `wallet` | `PLATFORM_COMMISSION` (डिफ़ॉल्ट 0.30), `APPWRITE_DATABASE_ID` |
| `agora-token` | `AGORA_APP_ID`, `AGORA_APP_CERTIFICATE` |
| `notifications`, `moderation` | `APPWRITE_DATABASE_ID` |

हर फंक्शन की permission **Users** रखें और deployment **Activate** करें।

### APK बनाना

GitHub में:
1. `Desigram-Flutter-App*.zip` अपलोड करें
2. `.github/workflows/build-apk.yml` मौजूद हो
3. Secrets: `APPWRITE_API_KEY` · Variables: `AGORA_APP_ID`
4. **Actions → Build APK → Run workflow**

कंप्यूटर पर:

```bash
cp dart_defines.example.json dart_defines.json
./build.sh
```

## 5. कमाई का नियम

क्रिएटर की कमाई **70% क्रिएटर, 30% DesiGram**। यह कट सिर्फ़ क्रिएटर कमाई पर है — प्रीमियम खरीद और AI मार्कअप इससे अलग हैं। कमीशन एडमिन पैनल से बदला जा सकता है (`platform_config` → `commission`)।

## 6. जो अभी नहीं है

- **पुश नोटिफिकेशन** — Firebase की `google-services.json` चाहिए
- **Razorpay** — असली पैसा लेने/भेजने के लिए की चाहिए (कोड तैयार है)
- **Music और Video** — `MUSIC_API_KEY` और `RUNWAYML_API_SECRET` के बिना "pending" रहते हैं
- **Live और कॉल** — `AGORA_APP_ID` के बिना नहीं चलेंगे

## 7. जाँच

```bash
flutter analyze   # 0 error
flutter test      # 23 में से 23 पास
```

## 8. फोल्डर

```
lib/
  core/        कॉन्फ़िग, थीम, रंग, अनुवाद
  models/      प्रोफाइल, पोस्ट, स्टोरी, रील, चैट, वॉलेट
  services/    Appwrite क्लाइंट, ऑथ, डेटाबेस, स्टोरेज, AI, कॉल
  providers/   स्टेट मैनेजमेंट
  screens/     20 फीचर फोल्डर
  widgets/     साझा UI
assets/        129 तस्वीरें
functions/     Appwrite फंक्शन
scripts/       स्कीमा और सेटअप
test/          23 टेस्ट
```
