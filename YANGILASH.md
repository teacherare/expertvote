# ExpertVote — 2-versiya yangilanishi

Mavjud Firebase va GitHub Pages loyihasini yangilash. **firebase-config.js ni almashtirmang**. Mavjud Firebase hujjatlari, admin UID, o‘quvchilar, ekspertlar va ballar saqlanadi. Yangilashdan oldin admin panelidagi JSON eksport orqali zaxira oling.

1. GitHub repository asosiy papkasida faqat `index.html`, `app.js`, `style.css` fayllarini yangilang. `logic.js` avvalgidek qoladi. `firestore.rules` faylini ham repositorydagi nusxasi bilan almashtiring (ixtiyoriy, kodni saqlash uchun).
2. Firebase Console → Firestore → Rules. `firestore.rules` faylidagi barcha kodni joylashtirib **Publish** bosing. Bu shart; GitHub faylini almashtirishning o‘zi Firebase qoidalarini o‘zgartirmaydi. Yangilash vaqtida qisqa uzilish bo‘lishi mumkin, faol baholashdan tashqari paytda bajaring.
3. GitHub Actions dagi Pages deployment muvaffaqiyatli tugagach saytni Ctrl+F5 bilan yangilang.
4. Admin paneliga kiring. “Baholash jarayonini boshqarish” bo‘limi paydo bo‘ladi. Dastlab natijalar yashirilgan, tahrirlash faol. Sozlamalar `settings/controls` hujjatiga birinchi o‘zgarishda avtomatik yoziladi. Qo‘lda hujjat yaratish shart emas.
5. Admin bo‘lib reytingni tekshiring. Inkognito oynada natijalar yashirilganini tekshiring. Ekspert hisobida avval bir ball saqlang, tahrirlashni nofaol qiling, eski ballni o‘zgartirish mumkin emasligini va yangi o‘quvchiga ball berish mumkinligini tekshiring. Tahrirlashni qayta yoqing va natijalarni e’lon qilib ko‘ring.

Eslatma: tahrirlash nofaol bo‘lsa ham yangi ball qo‘yish mumkin. Yakuniy reytingni e’lon qilishdan avval barcha ekspertlar baholashni tugatganini tekshiring. Adminning ekspert ballarini o‘chirish funksiyasi saqlangan. Natijalar ochiq bo‘lganda anonim identifikatorlar bilan individual ballar ham Firestore orqali o‘qilishi mumkin; oldin yuklangan natijalarni keyin qaytarib olib bo‘lmaydi.

Sinov: node --test tests/logic.test.mjs tests/ui.test.mjs (9 test). Firebase Emulator uchun tests/rules.test.mjs yangilangan, lekin bu muhitda emulator ishlatilmadi. Ushbu testlar haqiqiy Firebase integratsiyasi o‘rnini bosmaydi.
