# GitHub দিয়ে সফটওয়্যার Live করা — সম্পূর্ণ গাইড

এই গাইড অনুসরণ করলে আপনার সফটওয়্যার **GitHub দিয়েই** ইন্টারনেটে Live হয়ে যাবে (Firebase Hosting লাগবে না)। Firebase শুধু ব্যাকএন্ডের জন্য (Login, Database, ছবি রাখা) লাগবে — GitHub শুধু ফাইলগুলো Host করবে।

কোড ইতিমধ্যে GitHub এর জন্য প্রস্তুত করে দেওয়া হয়েছে (`.github/workflows/deploy.yml` যোগ করা আছে যেটা push করলেই স্বয়ংক্রিয়ভাবে Deploy করে দেবে)।

---

## ধাপ ১: GitHub এ রিপোজিটরি তৈরি করা

1. [github.com](https://github.com) এ অ্যাকাউন্ট থাকলে লগইন করুন (না থাকলে ফ্রি সাইনআপ করুন)
2. উপরে ডান পাশে **+** বাটনে ক্লিক করে **New repository** সিলেক্ট করুন
3. Repository name দিন, যেমন: `bms-app`
4. **Public** সিলেক্ট করুন (GitHub Pages ফ্রি তে চালাতে হলে Public হতে হবে, অথবা GitHub Pro থাকলে Private ও চলবে)
5. **Create repository** চাপুন (README/gitignore যোগ করার দরকার নেই, ইতিমধ্যে আছে)

---

## ধাপ ২: কোড GitHub এ আপলোড করা (কোনো Terminal/Command লাগবে না)

**Git কমান্ড লাগবে না — শুধু মাউস দিয়ে Drag & Drop করলেই হবে:**

1. আমার দেওয়া ZIP ফাইলটা আপনার কম্পিউটারে **Extract/Unzip** করুন (right-click → Extract All)
2. Extract করার পর `bms-app` নামের একটা ফোল্ডার পাবেন
3. GitHub এ আপনার নতুন রিপোজিটরির পেজে যান
4. **"Add file"** বাটনে ক্লিক করে **"Upload files"** সিলেক্ট করুন
5. `bms-app` ফোল্ডারের **ভেতরের সবকিছু** (ফোল্ডারটা নিজে না, ভেতরের ফাইল/ফোল্ডারগুলো) সিলেক্ট করে GitHub পেজে **Drag করে ছেড়ে দিন** (অথবা "choose your files" এ ক্লিক করে সিলেক্ট করুন)
   - ⚠️ `.github` ফোল্ডারটাও অবশ্যই আপলোড করবেন (এটা লুকানো/hidden ফোল্ডার হতে পারে — না দেখা গেলে ফোল্ডারের ভেতরে ঢুকে আলাদাভাবে upload করুন)
6. নিচে স্ক্রল করে **"Commit changes"** বাটনে ক্লিক করুন

ব্যাস, কোড GitHub এ চলে গেছে। এখন ধাপ ৩ এ যান।

<details>
<summary><b>বিকল্প (যদি Terminal ব্যবহারে অভ্যস্ত হন)</b></summary>

```bash
cd bms-app
git init
git add .
git commit -m "Initial commit - BMS software"
git branch -M main
git remote add origin https://github.com/আপনার-ইউজারনেম/bms-app.git
git push -u origin main
```
</details>

---

## ধাপ ৩: GitHub Pages চালু করা

1. GitHub এ আপনার রিপোজিটরিতে যান
2. উপরে **Settings** ট্যাবে ক্লিক করুন
3. বাম পাশের মেনু থেকে **Pages** এ ক্লিক করুন
4. **Build and deployment** এর নিচে **Source** থেকে **GitHub Actions** সিলেক্ট করুন
5. ব্যাস! এখন থেকে যখনই আপনি `main` ব্রাঞ্চে নতুন কিছু push করবেন, সাইট নিজে থেকেই Deploy হয়ে যাবে

**Actions** ট্যাবে গিয়ে Deploy এর progress দেখতে পারবেন (২-৩ মিনিট লাগে প্রথমবার)। শেষ হলে আপনার সাইটের লিংক হবে:

```
https://আপনার-ইউজারনেম.github.io/bms-app/
```

এই লিংকটা **Settings > Pages** পেজেই দেখাবে।

---

## ধাপ ৪: Firebase প্রজেক্ট বানানো (এটা এখনো লাগবে — ব্যাকএন্ডের জন্য)

GitHub শুধু ফাইল Host করে, কিন্তু Login/Database/ছবি রাখার কাজ Firebase করে। তাই এই ধাপ বাদ দেওয়া যাবে না:

1. [console.firebase.google.com](https://console.firebase.google.com) এ প্রজেক্ট বানান
2. **Authentication > Sign-in method** এ **Email/Password** চালু করুন
3. **Firestore Database** তৈরি করুন (Production mode)
4. **Storage** চালু করুন
5. **Project Settings > General > Your apps** থেকে Web App যোগ করে config কপি করুন

**config বসানো (কোনো Terminal লাগবে না):**
1. GitHub এ আপনার রিপোজিটরিতে যান
2. `assets/js/firebase-config.js` ফাইলটা খুঁজে ক্লিক করুন
3. উপরে ডান পাশে ✏️ (পেন্সিল) আইকনে ক্লিক করুন
4. `YOUR_API_KEY` ইত্যাদির জায়গায় Firebase থেকে কপি করা মানগুলো বসান
5. নিচে **"Commit changes"** ক্লিক করুন — সাথে সাথে সাইট আবার Deploy হয়ে যাবে

### ⚠️ খুবই গুরুত্বপূর্ণ — এই ধাপটা মিস করলে Login কাজ করবে না
Firebase এ গিয়ে **Authentication > Settings > Authorized domains** এ যান এবং আপনার GitHub Pages এর ডোমেইনটা যোগ করুন:
```
আপনার-ইউজারনেম.github.io
```
এটা না করলে GitHub Pages থেকে Login করার সময় Firebase `auth/unauthorized-domain` এরর দেবে।

---

## ধাপ ৫: প্রথম Admin ইউজার বানানো

1. Firebase Console > Authentication > Users > **Add user** — নিজের ইমেইল/পাসওয়ার্ড দিয়ে একটা ইউজার বানান
2. সেই ইউজারের **UID** কপি করুন
3. Firestore Database এ গিয়ে `users` নামে একটা Collection বানান
4. Document ID হিসেবে সেই UID বসিয়ে ডকুমেন্ট বানান:
   ```json
   {
     "name": "Ziaur Rahman",
     "role": "admin",
     "active": true,
     "photoURL": ""
   }
   ```
5. `firestore.rules` ফাইলের কন্টেন্ট Firebase Console এর Firestore **Rules** ট্যাবে বসিয়ে **Publish** করুন

---

## ধাপ ৬: মোবাইলে App হিসেবে Install করা (PWA)

1. আপনার GitHub Pages লিংক (`https://আপনার-ইউজারনেম.github.io/bms-app/`) মোবাইলে Chrome/Safari দিয়ে খুলুন
2. Android: ব্রাউজার মেনু থেকে **"Install app"** বা **"Add to Home Screen"**
3. iPhone: Share বাটন থেকে **"Add to Home Screen"**
4. এখন থেকে এটা Home Screen এ একটা সম্পূর্ণ App আইকন হয়ে থাকবে, ওপেন করলে কোনো Address Bar/Browser UI দেখাবে না

---

## ধাপ ৭: Android APK বানানো

1. [pwabuilder.com](https://www.pwabuilder.com) এ যান
2. আপনার GitHub Pages লিংকটা দিন
3. **Package for Stores > Android** সিলেক্ট করুন
4. APK/AAB ফাইল ডাউনলোড করুন — এটা সরাসরি ফোনে ইনস্টল করা যাবে অথবা Google Play Store এ আপলোড করা যাবে

---

## সারসংক্ষেপ — GitHub vs Firebase Hosting

| | GitHub Pages (এই গাইড) | Firebase Hosting |
|---|---|---|
| ফাইল Host করা | ✅ GitHub করবে | Firebase করবে |
| Login/Database | Firebase (উভয় ক্ষেত্রেই লাগবে) | Firebase |
| Push করলেই Auto-Deploy | ✅ হ্যাঁ (GitHub Actions দিয়ে) | Manual কমান্ড লাগে |
| খরচ | সম্পূর্ণ ফ্রি | ফ্রি (limit পার হলে সামান্য খরচ) |
| কমান্ড লাইন লাগে? | শুধু প্রথমবার push করতে | প্রতিবার deploy করতে |
