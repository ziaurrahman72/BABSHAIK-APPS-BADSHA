# ব্যবসা ম্যানেজমেন্ট সফটওয়্যার

**Owner:** Ziaur Rahman
**সংস্করণ:** ১.০.০ (Project Structure + Login Module সম্পন্ন)

সম্পূর্ণ বাংলা ভাষার Business Management Software — Website, PWA এবং Android APK হিসেবে ব্যবহারযোগ্য। অনলাইন/অফলাইন উভয় অবস্থায় কাজ করে এবং ইন্টারনেট ফিরে এলে স্বয়ংক্রিয়ভাবে Sync হয়।

---

## ১. প্রজেক্ট স্ট্রাকচার

```
bms-app/
├── index.html              # এন্ট্রি পয়েন্ট — Splash + Auth চেক করে Login/Dashboard এ পাঠায়
├── login.html              # লগইন পেজ (✅ তৈরি সম্পন্ন)
├── dashboard.html          # অস্থায়ী স্টাব — পরবর্তী মডিউলে সম্পূর্ণ তৈরি হবে
├── manifest.json           # PWA Manifest (Fullscreen, Icons, Shortcuts)
├── service-worker.js       # অফলাইন ক্যাশিং + Background Sync
├── firestore.rules         # Firestore Security Rules (Role ভিত্তিক)
├── assets/
│   ├── css/
│   │   ├── style.css       # মূল ডিজাইন সিস্টেম (রঙ, ফন্ট, Dark/Light Mode)
│   │   └── login.css       # লগইন পেজের নিজস্ব স্টাইল
│   ├── js/
│   │   ├── firebase-config.js  # Firebase কনফিগ (⚠️ আপনার তথ্য বসাতে হবে)
│   │   ├── db.js               # IndexedDB Wrapper (অফলাইন সেটিংস/সেশন/Sync Queue)
│   │   ├── app.js              # কমন ইউটিলিটি: থিম, টোস্ট, অনলাইন/অফলাইন স্ট্যাটাস
│   │   └── auth.js             # লগইন লজিক (Firebase Auth + অফলাইন ফলব্যাক)
│   └── images/
│       └── owner-placeholder.png   # ওনার ছবির Placeholder
└── icons/                  # PWA/APK আইকন (একাধিক সাইজ)
```

---

## ২. এখন পর্যন্ত যা তৈরি হয়েছে

- ✅ সম্পূর্ণ Project Structure
- ✅ Design System (Light/Dark Mode, প্রিমিয়াম বাংলা টাইপোগ্রাফি — Tiro Bangla + Hind Siliguri)
- ✅ PWA Manifest (Fullscreen, কোনো Address Bar দেখাবে না ইনস্টল করার পর)
- ✅ Service Worker (অফলাইন ক্যাশিং + Background Sync হুক)
- ✅ IndexedDB ভিত্তিক অফলাইন সেটিংস ও সেশন ম্যানেজমেন্ট
- ✅ Login System — Firebase Authentication দিয়ে, সাথে অফলাইন লগইন ফলব্যাক
- ✅ Firestore Security Rules (Admin/Manager/Staff Role অনুযায়ী)
- ✅ Owner ছবি ও নাম Sidebar/Login এ দেখানোর সিস্টেম (Settings থেকে পরিবর্তনযোগ্য — পরের ধাপে Settings Module এ UI তৈরি হবে)
- ✅ **Dashboard Module** — Sidebar (Owner ছবি/নাম + সব Module এর মেনু), Topbar (থিম টগল, নোটিফিকেশন, ইউজার মেনু), ৭টি Stat Card (আজকের বিক্রয়/ক্রয়, মোট পণ্য/কাস্টমার/সাপ্লায়ার/লাভ/বাকি), Chart.js দিয়ে বিক্রয়ের ধারা ও খরচ বিভাজন চার্ট, Low Stock তালিকা — সবই Firestore থেকে রিয়েল-টাইমে আপডেট হয়
- ✅ পুনঃব্যবহারযোগ্য Layout System (`layout.js` + `layout.css`) — পরের প্রতিটি Module পেজ এই একই Sidebar/Topbar ব্যবহার করবে

## পরবর্তী ধাপ (Roadmap)

এই নির্দেশনা অনুযায়ী একে একে তৈরি হবে:

1. ~~Dashboard Module~~ ✅ সম্পন্ন
2. **Product Management** — পণ্য যোগ, Barcode, Category, Brand, Stock, Low Stock Alert
3. **Sales (POS)** — Billing, Invoice, Discount, VAT, PDF Invoice
4. **Customer & Supplier** — তথ্য, বাকি হিসাব, Payment/Purchase History
5. **Expense** — খরচ ব্যবস্থাপনা ও রিপোর্ট
6. **Inventory** — Stock In/Out/Adjustment/History
7. **Reports & Export** — Daily/Weekly/Monthly/Yearly, PDF/Excel/CSV
8. **User & Role Permission** — Admin/Manager/Staff অনুযায়ী অ্যাক্সেস
9. **Backup & Restore**
10. **Notifications** — Low Stock, Due Reminder
11. **Settings** — Software Name, Owner Photo পরিবর্তন

> বর্তমানে Dashboard এর সব কার্ড ও চার্ট Firestore থেকে রিয়েল-টাইমে ডাটা শোনে (`onSnapshot`)। এখনো Sales/Product Module তৈরি না হওয়ায় সব জায়গায় ০ দেখাবে — এটা Dummy Design না, বরং আসল শূন্য ডাটা। পরবর্তী Module গুলো তৈরি হলে এই একই Dashboard স্বয়ংক্রিয়ভাবে সঠিক সংখ্যা দেখাতে শুরু করবে, কোনো কোড পরিবর্তন লাগবে না।

---

## ৩. Firebase সেটআপ (জরুরি — প্রথমে এটি করুন)

1. [Firebase Console](https://console.firebase.google.com) এ যান এবং নতুন প্রজেক্ট তৈরি করুন
2. **Build > Authentication > Sign-in method** এ গিয়ে **Email/Password** চালু করুন
3. **Build > Firestore Database** তৈরি করুন (Production mode এ)
4. **Build > Storage** চালু করুন (পণ্যের ছবি ও ওনার ছবি রাখার জন্য)
5. **Project Settings > General > Your apps** থেকে Web App (`</>`) যোগ করুন এবং যে config কোড পাবেন তা `assets/js/firebase-config.js` ফাইলে বসান
6. Firestore এ `users` কালেকশন তৈরি করুন এবং প্রথম Admin ইউজারের ডকুমেন্ট এভাবে যোগ করুন (Document ID = Firebase Auth থেকে পাওয়া uid):
   ```json
   {
     "name": "Ziaur Rahman",
     "role": "admin",
     "active": true,
     "photoURL": ""
   }
   ```
7. `firestore.rules` ফাইলের কন্টেন্ট Firebase Console এর Firestore Rules ট্যাবে বসিয়ে Publish করুন

---

## ৪. লোকাল টেস্ট করা

Service Worker সঠিকভাবে কাজ করার জন্য একটি লোকাল সার্ভার প্রয়োজন (শুধু ফাইল ডাবল-ক্লিক করে খুললে হবে না):

```bash
# Python দিয়ে
python3 -m http.server 8080

# অথবা Node.js দিয়ে
npx serve .
```

তারপর ব্রাউজারে যান: `http://localhost:8080`

---

## ৫. Deploy করা — GitHub দিয়ে (সুপারিশকৃত)

সম্পূর্ণ ধাপে ধাপে গাইড **`GITHUB_SETUP.md`** ফাইলে দেওয়া আছে — GitHub এ Push করলেই Auto-Deploy হয়ে যাবে GitHub Pages এ, কোনো টাকা লাগবে না।

## ৫ক. বিকল্প: Firebase Hosting দিয়ে Deploy করা

```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # Public directory হিসেবে এই ফোল্ডার সিলেক্ট করুন
firebase deploy
```

---

## ৬. PWA হিসেবে মোবাইলে Install করা

- Deploy করা লিংক Chrome/Safari দিয়ে খুলুন
- Android: মেনু থেকে **"Add to Home Screen"** / **"Install App"** চাপুন
- iPhone: Share বাটন থেকে **"Add to Home Screen"**
- ইনস্টল করার পর অ্যাপটি সম্পূর্ণ Full Screen এ চলবে, কোনো Address Bar দেখাবে না (`manifest.json` এর `display: standalone` এর কারণে)

---

## ৭. Android APK তৈরি করা

দুইটি সহজ উপায়:

**উপায় ১ — PWABuilder (সবচেয়ে সহজ, কোনো কোডিং লাগবে না)**
1. [https://www.pwabuilder.com](https://www.pwabuilder.com) এ যান
2. আপনার Deploy করা Website এর URL দিন
3. "Package for Stores" > **Android** সিলেক্ট করুন
4. APK/AAB ডাউনলোড করুন — সরাসরি ইনস্টল বা Play Store এ আপলোড করা যাবে

**উপায় ২ — Bubblewrap CLI (বেশি কাস্টমাইজেশনের জন্য)**
```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest=https://yourdomain.com/manifest.json
bubblewrap build
```

> ⚠️ APK/PWA ইনস্টল করার জন্য Website অবশ্যই **HTTPS** এ Deploy করা থাকতে হবে (Firebase Hosting স্বয়ংক্রিয়ভাবে HTTPS দেয়)।

---

## ৮. Owner ছবি পরিবর্তন করা (এখন)

`assets/images/owner-placeholder.png` ফাইলটি আপনার নিজের ছবি দিয়ে প্রতিস্থাপন করতে পারেন (একই নাম রাখুন), অথবা পরবর্তীতে তৈরি হতে যাওয়া **Settings Module** থেকে সরাসরি অ্যাপের ভেতর থেকে আপলোড করতে পারবেন — কোড ইতিমধ্যে সেভাবেই লেখা হয়েছে (`BMSDB.setSetting("ownerPhoto", ...)`)।

---

## পরবর্তী মেসেজে কী হবে?

আপনার নির্দেশনা অনুযায়ী পরবর্তী ধাপে সম্পূর্ণ **Dashboard Module** তৈরি করা হবে — Sidebar (Owner ছবি/নামসহ), Topbar, আজকের বিক্রয়/ক্রয় কার্ড, মোট পণ্য/কাস্টমার/সাপ্লায়ার/লাভ/বাকি, মাসিক রিপোর্ট এবং চার্ট-গ্রাফ। বলুন **"পরবর্তী মডিউল শুরু করো"** — আমি সাথে সাথে শুরু করব।
