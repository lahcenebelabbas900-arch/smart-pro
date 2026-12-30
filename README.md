# صفحة هبوط خفيفة (الدفع عند الاستلام) + ربط Google Sheets

صفحة هبوط ثابتة (HTML/CSS/JS فقط، بدون PHP وبدون قاعدة بيانات) جاهزة للرفع على
**GitHub** والنشر على **Vercel**. تحتوي على: استمارة الطلب، العروض، المتغيّرات،
اختيار التوصيل بأسعار الولايات، ملخّص الطلب، وإرسال الطلبات مباشرة إلى **Google Sheets**.

---

## 📁 المحتويات

```
landing-page/
├─ index.html              ← الصفحة
├─ assets/
│  ├─ config.js            ← ⚙️ تعدّل كل شيء من هنا (المنتج/العروض/المتغيّرات/رابط الشيت)
│  ├─ wilayas.js           ← بيانات الولايات الـ58 وبلدياتها (وأسعار التوصيل)
│  ├─ styles.css           ← التنسيق
│  └─ app.js               ← المنطق (لا تحتاج لتعديله)
├─ images/                 ← صور المنتج (.webp)
├─ google-apps-script.gs   ← كود Google Sheets (انسخه داخل Apps Script)
├─ vercel.json             ← إعداد Vercel
└─ README.md
```

> **ملاحظة:** كل تعديلاتك تكون في `assets/config.js` فقط.

---

## ⚙️ 1) ربط Google Sheets (مرة واحدة)

1. افتح [Google Sheets](https://sheets.google.com) وأنشئ جدولاً جديداً (Blank).
2. من القائمة: **Extensions ← Apps Script**.
3. احذف الكود الموجود، والصق محتوى ملف **`google-apps-script.gs`** كاملاً، ثم احفظ (💾).
4. غيّر قيمة `SECRET` في أعلى السكربت لمفتاح خاص بك (أي نص).
5. **Deploy ← New deployment ← Type: Web app**.
6. في **Who has access** اختر **Anyone**، ثم **Deploy** ووافق على الأذونات.
7. انسخ **Web app URL** (ينتهي بـ `/exec`).
8. افتح `assets/config.js` وضع:
   - الرابط في `SHEET_URL`
   - نفس المفتاح السري في `SHEET_SECRET` (يطابق `SECRET` في السكربت).

> عند تعديل كود السكربت لاحقاً: **Deploy ← Manage deployments ← Edit ← Version: New version**.

---

## ✏️ 2) تعديل المنتج والعروض والمتغيّرات

افتح `assets/config.js` وعدّل:

- **المنتج:** `product_name` / `price` / `old_price` / `currency` / `short_desc` / `long_desc` / `images`.
- **الحقول:** `fields` (إظهار/إجبار الاسم، الهاتف، الولاية، البلدية، العنوان).
- **العروض:** `offers_enabled` + قائمة `offers` (الاسم، السعر، شارة). اتركها `[]` لاستخدام الكمية.
- **المتغيّرات:** `variants_enabled` + قائمة `variants` (مثلاً المقاس أو اللون).
  - خيار بسعر إضافي: اكتبه هكذا `"XL|200"`.
- **التوصيل:** `free_delivery` / `hide_baladia_for_office`.
- **أسعار الولايات:** في `assets/wilayas.js` غيّر `office` و `home` لكل ولاية (0 = مجاني/غير محدّد).

لتغيير الصور: ضع صورك في مجلد `images/` وحدّث قائمة `images` في `config.js`.

---

## 🚀 3) الرفع على GitHub ثم النشر على Vercel

### أ) GitHub
```bash
cd landing-page
git init
git add .
git commit -m "صفحة هبوط"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```
(أو ارفع المجلد عبر زر **Add file ← Upload files** على موقع GitHub.)

### ب) Vercel
1. ادخل [vercel.com](https://vercel.com) وسجّل عبر GitHub.
2. **Add New ← Project ← Import** واختر المستودع.
3. Framework Preset: **Other** — اتركه كما هو (موقع ثابت، لا حاجة لأي Build).
4. اضغط **Deploy**. ستحصل على رابط مثل `https://your-site.vercel.app`.

أي تعديل تدفعه (`git push`) إلى GitHub يُنشر تلقائياً على Vercel.

---

## ✅ ملاحظات

- خفيفة جداً: بدون أي مكتبات خارجية أو إطار عمل.
- الطلبات تُرسل مباشرة من المتصفح إلى Google Sheets (لا يوجد خادم وسيط).
- للتجربة محلياً: افتح الصفحة عبر خادم بسيط
  (`python3 -m http.server`) ثم زر `http://localhost:8000`.
  إذا كان `SHEET_URL` فارغاً، تظهر رسالة النجاح وتُطبع بيانات الطلب في Console فقط.
