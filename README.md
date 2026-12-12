# ExpertVote — GitHub Pages + Firebase

O‘quvchilar ishlarini ekspertlar tomonidan baholash tizimi. HTML, CSS va JavaScript asosida. PHP, MySQL, Composer, npm build va alohida hosting talab qilinmaydi. GitHub Pages statik sahifalarni tarqatadi, Firebase Authentication hisoblarni, Cloud Firestore esa umumiy ma’lumotlarni saqlaydi.

## 1. Firebase’da loyiha yaratish

1. https://console.firebase.google.com/ sahifasiga Google hisobingiz bilan kiring.
2. **Create a project / Add project** orqali loyiha yarating (masalan, `expertvote-samdu`). Analytics shart emas. Spark bepul tarifidan boshlash mumkin; tarif kvotalari https://firebase.google.com/pricing manzilida.
3. Project Overview sahifasidagi **Web (`</>`)** belgisini bosing. App nickname kiriting va **Register app** ni bosing. Firebase Hosting ni yoqish shart emas.
4. Ko‘rsatilgan `firebaseConfig` obyektini nusxalang. ZIP ichidagi `firebase-config.js` faylida faqat obyektni o‘zingizniki bilan almashtiring; `export const firebaseConfig =` qismi qolsin. Misol:

```js
export const firebaseConfig = {
  apiKey: "...",
  authDomain: "LOYIHA_ID.firebaseapp.com",
  projectId: "LOYIHA_ID",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

Web App config qiymatlari ommaviy bo‘lishi normal. Service account private key, admin paroli, boshqa maxfiy kalitlarni GitHub’ga yuklamang. Xavfsizlik Firestore Rules orqali ishlaydi.

## 2. Authentication (Email/Password) va admin

1. Firebase Console → **Build → Authentication → Get started**.
2. **Sign-in method** → **Email/Password** → Enable → Save. Email link usuli shart emas.
3. **Users** → **Add user**. Admin emailini va kuchli parolini kiriting. Login uchun aynan shu email/parol ishlatiladi.
4. Yaratilgan admin foydalanuvchisining **User UID** qiymatini nusxalang. U email emas, masalan `wX...` ko‘rinishidagi identifikator.
5. **Authentication → Settings → Authorized domains → Add domain** orqali GitHub Pages domenini qo‘shing: `GITHUB_USERNAME.github.io`. `https://` yoki repository nomini yozmang. Lokal sinash uchun `localhost` ni ham qo‘shishingiz mumkin.

## 3. Cloud Firestore va Rules

1. Firebase Console → **Build → Firestore Database → Create database**. Standard/default database, o‘zingizga mos region va Production mode ni tanlang. (Realtime Database emas!)
2. **Rules** sahifasida mavjud matnni ZIP ichidagi `firestore.rules` fayli mazmuni bilan to‘liq almashtiring. **Publish** ni bosing. Test mode yoki umumiy yozish ruxsatini ishlatmang.
3. **Data** → **Start collection** tugmasi orqali quyidagini yarating:
   - Collection ID: `settings`
   - Document ID: `admin`
   - Field: `uid`
   - Type: `string`
   - Value: 2-bo‘limda nusxalangan admin User UID
   - Save
4. Boshqa kolleksiyalar qo‘lda yaratilishi shart emas. Birinchi o‘quvchi qo‘shilganda `settings/roster`, ekspert ro‘yxatdan o‘tganda `experts`, birinchi baho saqlanganda `ballots` yaratiladi.

Admin UID o‘zgartirilishi faqat Firebase Console orqali mumkin; brauzerdagi sayt adminlik huquqini o‘zi tayinlay olmaydi.

## 4. GitHub Pages’ga joylashtirish

1. ZIP faylni oching. GitHub’da yangi repository yarating (masalan, `expertvote`). GitHub Free ishlatilsa, public repository tanlang.
2. Arxiv ichidagi fayllarni repository **ildiziga** yuklang. `index.html`, `app.js`, `logic.js`, `style.css`, `firebase-config.js` shu darajada yonma-yon bo‘lishi kerak. `.nojekyll` ham qo‘shilishi mumkin. `README.md`, `firestore.rules`, `firebase.json`, `package.json`, `tests/` ixtiyoriy, ammo saqlab qo‘yish tavsiya qilinadi. ZIP faylning o‘zini yuklash yetarli emas.
3. Repository → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → / (root) → Save**.
4. Pages sahifasida GitHub ko‘rsatgan manzilni oching. Odatda `https://GITHUB_USERNAME.github.io/expertvote/` shaklida bo‘ladi.
5. Havolalar:
   - Umumiy reyting: `.../expertvote/#reyting`
   - Ekspert paneli: `.../expertvote/#ekspert`
   - Admin paneli: `.../expertvote/#admin`

Admin sahifasi manzilini yashirish xavfsizlik emas; huquq Firebase tomonidan tekshiriladi. Ekspertlarga `#ekspert` havolasini yuboring. Saytga har qanday o‘zgartirishdan keyin GitHub Pages yangi versiyani joylashtiradi, Firebase ma’lumotlari o‘z joyida qoladi.

## 5. Foydalanish tartibi

- Admin o‘z email/paroli bilan kiradi va o‘quvchilar ism-familiyasini kiritadi. Ismni keyin tahrirlash mumkin; tarixiy baholar bilan bog‘lanishni saqlash uchun o‘quvchi o‘chirish funksiyasi kiritilmagan.
- Ekspert ro‘yxatdan o‘tadi, ism-familiya/email/parol kiritadi. Admin ekspertni tanib, tasdiqlagach, ekspert sahifasi avtomatik yangilanadi. Begona hisoblar tasdiqlanmasa baho bera olmaydi. Ekspertlar email/parolini ulashmasin. Admin tasdiqlashda haqiqiy shaxsni alohida tekshirsin.
- Ekspert har bir o‘quvchi uchun 0.0–5.0 oralig‘ida 0.1 qadam bilan ball tanlaydi, **Baholarni saqlash** tugmasini bosadi. Tanlangan ball boshqa o‘quvchilar ro‘yxatida o‘chiriladi (tanlab bo‘lmaydi). Firestore Rules ham takroriy ballarni rad etadi. Ball almashtirishda avval eski qiymatlardan birini `Tanlanmagan` holatiga qaytaring.
- Baholar qisman ham saqlanadi. Ball berilmagan o‘quvchi uchun o‘rtachaga hech narsa qo‘shilmaydi; 0 ball esa haqiqiy baho.
- Ekspert baholarini keyin tahrirlashi mumkin. Admin ruxsatni bekor qilishi va, zarur bo‘lsa, ekspertning avvalgi baholarini alohida o‘chirishi mumkin. Ruxsat bekor qilinishi oldingi baholarni avtomatik o‘chirmaydi.
- Umumiy reyting saqlangan ballardan hisoblanadi, real vaqt rejimida yangilanadi. O‘rinlar aniq (yaxlitlanmagan) o‘rtacha bo‘yicha belgilanadi. Teng o‘rtachalar uchun bir xil o‘rin (1, 1, 3). Uch kasrgacha ko‘rsatiladi.
- Reyting CSV sifatida yuklanadi. Admin JSON eksport orqali ro‘yxat, ekspert profillari va baholarni bitta faylga zaxiralashi mumkin. Bu avtomatik import/restore vositasi emas; JSON’ni maxfiy joyda saqlang.

## 6. Ma’lumotlar tuzilishi va maxfiylik

| Manzil | Mazmuni | Ruxsat |
|---|---|---|
| `settings/admin` | Admin UID | Tizimga kirganlar o‘qiydi; faqat Console orqali sozlanadi |
| `settings/roster` | O‘quvchi identifikatorlari va ism-familiyalari | Ochiq o‘qish, faqat admin yozadi |
| `experts/{uid}` | Ekspert ism-familiyasi va tasdiq holati | Faqat ekspertning o‘zi va admin o‘qiydi; tasdiqni faqat admin o‘zgartiradi |
| `ballots/{uid}` | O‘quvchi ID → ball (0–50 butun son) | Ochiq o‘qish, faqat tegishli tasdiqlangan ekspert yozadi; admin o‘chira oladi |

4.2 ball `42`, 5.0 ball `50` sifatida saqlanadi. `scores.values().toSet().size() == scores.size()` takrorlanishni Firestore serverida bloklaydi. Ruxsat etilgan 51 ta qiymatning ro‘yxati ham Rules’da tekshiriladi. Shu sababli maksimum 51 o‘quvchi qo‘shiladi.

Ommaviy reyting brauzerda hisoblanadi. Shu sababli o‘quvchilarning to‘liq ism-familiyasi va ekspertlarning UID bo‘yicha individual baholari Firestore’dan ochiq o‘qilishi mumkin. Ekspert ism-familiyasi va emaili ommaviy ballots kolleksiyasiga yozilmaydi. Bu anonim ovoz berish kafolati emas: UID boshqa manbalardan ma’lum bo‘lsa, baholar bog‘lanishi mumkin. O‘quvchilarning shaxsiy ma’lumotlarini e’lon qilishga rozilik/tegishli asos borligini tekshiring. Zarurat bo‘lsa, o‘quvchilar uchun ism o‘rniga ishtirokchi kodlaridan foydalaning. Faqat agregatlarni ommaviy chiqarish va individual baholarni yashirish uchun ishonchli backend (masalan Cloud Functions) kerak bo‘ladi.

Ekspertlarning parollari Firebase Authentication’da boshqariladi; sayt, JSON eksport yoki GitHub’ga parollar yozilmaydi. Ochiq ro‘yxatdan o‘tish mavjud; admin tasdig‘i ruxsatsiz baholashni cheklaydi, ammo ommaviy saytda botlar yoki kvota sarfini to‘liq to‘xtatmaydi. Spark tarif kvotalarini kuzatib boring.

## 7. Lokal sinash va avtomatik testlar (ixtiyoriy)

Firebase konfiguratsiyasi kiritilgandan so‘ng lokal statik server orqali ochish mumkin:

```bash
python -m http.server 8000
```

Brauzer: `http://localhost:8000/`. Python server faqat fayllarni uzatadi, PHP kabi server tomoni mantiq ishlatmaydi. `file://` orqali ochmang (JS modullar cheklanishi mumkin).

JS mantiq testlari (Node.js 20+):

```bash
npm test
```

Firebase Rules emulator testlari (Node.js, Java, internet va npm paketlari zarur):

```bash
npm install
npm run test:rules
```

Bu paketlar saytni GitHub Pages’ga joylashtirish uchun shart emas. Emulator test fayli real Firebase loyihangizga yozmaydi (`demo-expertvote` demo project). Ushbu distributivda JS unit testlari bajarilgan; Firestore emulator testlari alohida bajarilishi kerak, agar bu muhitda emulator mavjud bo‘lmasa. Birinchi ommaviy ishlatishdan oldin ikki ekspert bilan sinang: har biri boshqa o‘quvchiga 4.2 bera olishi, bitta ekspert esa ikkita o‘quvchiga 4.2 bera olmasligi; 0 ball o‘rtachada hisoblanishi; ruxsatsiz foydalanuvchi baho yoza olmasligi.

Rasmiy manbalar: https://firebase.google.com/docs/web/setup , https://firebase.google.com/docs/auth/web/password-auth , https://firebase.google.com/docs/firestore/security/get-started , https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site .
