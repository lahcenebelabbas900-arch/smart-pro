/**
 * سكربت Google Apps Script لاستقبال الطلبات في Google Sheets
 * ───────────────────────────────────────────────────────────
 * الخطوات (مرة واحدة):
 * 1) افتح Google Sheets وأنشئ جدولاً جديداً (Blank).
 * 2) من القائمة: Extensions ← Apps Script.
 * 3) احذف الكود الموجود والصق هذا الكود كاملاً، ثم احفظ (💾).
 * 4) Deploy ← New deployment ← Type: Web app.
 * 5) Who has access: Anyone ← Deploy ← ووافق على الأذونات.
 * 6) انسخ "Web app URL" (ينتهي بـ /exec) وضعه في assets/config.js داخل SHEET_URL.
 *
 * ⚠️ مهم: اجعل SECRET هنا مطابقاً لـ SHEET_SECRET في config.js
 * ⚠️ عند تعديل الكود لاحقاً: Deploy ← Manage deployments ← Edit ← New version.
 */

var SECRET = "CHANGE_ME_123"; // ← نفس قيمة SHEET_SECRET في config.js

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) {
      return out({ ok: false, error: "bad secret" });
    }
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "رقم الطلب","التاريخ","المنتج","الاسم","الهاتف","الولاية","البلدية","المكتب",
        "العنوان","الكمية","العرض","المتغيّرات","سعر الوحدة","نوع التوصيل","سعر التوصيل",
        "الإجمالي","المصدر","الحالة"
      ]);
      sheet.getRange("E:E").setNumberFormat("@"); // الهاتف كنص (حفاظاً على الصفر الأول)
    }
    sheet.appendRow([
      data.id, data.created_at, data.product, data.name, data.phone, data.wilaya,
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
