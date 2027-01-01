/**
 * سكربت Google Apps Script لاستقبال الطلبات في Google Sheets
 * ───────────────────────────────────────────────────────────
 * الخطوات (مرة واحدة):
 * 1) افتح Google Sheets وأنشئ جدولاً جديداً (Blank).
 * 2) Extensions ← Apps Script. احذف الكود الموجود والصق هذا كاملاً، ثم احفظ (💾).
 * 3) Deploy ← New deployment ← Type: Web app.
 * 4) Execute as: Me   |   Who has access: Anyone  ← مهم جداً
 * 5) Deploy ← ووافق على الأذونات.
 * 6) انسخ "Web app URL" (ينتهي بـ /exec) وضعه في index.html داخل SHEET_URL.
 *
 * ⚠️ إذا عدّلت الكود لاحقاً: Deploy ← Manage deployments ← ✏️ Edit ← Version: New version ← Deploy.
 *    (بدون هذه الخطوة يبقى الكود القديم يعمل!)
 *
 * 🔐 المفتاح السري اختياري: اتركه فارغاً "" (أبسط). إن استعملته، اجعله مطابقاً لـ SHEET_SECRET في index.html.
 */

var SECRET = "";  // اتركه فارغاً، أو ضع نفس قيمة SHEET_SECRET في index.html

function doPost(e) {
  try {
    var data = {};
    // يقرأ البيانات سواء جاءت كـ JSON (من fetch) أو كحقول (fallback)
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (x) { data = e.parameter || {}; }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    if (SECRET && String(data.secret || "") !== SECRET) {
      return out({ ok: false, error: "bad secret" });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "رقم الطلب","التاريخ","المنتج","الاسم","الهاتف","الولاية","البلدية","المكتب",
        "العنوان","الكمية","العرض","المتغيّرات","سعر الوحدة","نوع التوصيل","سعر التوصيل",
        "الإجمالي","المصدر","الحالة"
      ]);
    }
    sheet.getRange("E:E").setNumberFormat("@"); // عمود الهاتف كنص دائماً (حتى لا يسقط الصفر الأول)

    // فرض الهاتف كنص: نحافظ على الصفر الأول
    var phone = (data.phone == null) ? "" : String(data.phone);
    if (phone && phone.charAt(0) !== "'") phone = "'" + phone;

    sheet.appendRow([
      data.id, data.created_at, data.product, data.name, phone, data.wilaya,
      data.baladia, data.office, data.address, data.qty, data.offer_name, data.variants,
      data.unit_price, data.delivery_type, data.delivery_cost, data.total, data.source, data.status
    ]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function doGet() { return out({ ok: true, msg: "alive" }); }

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}
