/* ============================================================
   🔑 مفاتيح Supabase — المكان الوحيد الذي تضعهما فيه لكل الصفحات
   من: Supabase ← Project Settings ← API
   ============================================================ */
window.SUPABASE_URL      = "https://cgqczxenixvemyrgahnt.supabase.co";
window.SUPABASE_ANON_KEY = "sb_publishable_L6kNkdpp-vRvb5FjtSY6YA_ZkA79i6Q";

/* نص بجانب زر واتساب — اكتب النص ليظهر، واتركه فارغاً "" ليختفي */
window.WA_LABEL = "اتصل بنا";

/* احتياطي: إن تُركا فارغين أعلاه، تُقرأ من إعداد لوحة التحكم (هذا الجهاز فقط) */
try { if (!window.SUPABASE_URL)      window.SUPABASE_URL      = localStorage.getItem('SB_URL') || ""; } catch (e) {}
try { if (!window.SUPABASE_ANON_KEY) window.SUPABASE_ANON_KEY = localStorage.getItem('SB_KEY') || ""; } catch (e) {}

/* تهيئة الاتصال مسبقاً لتسريع أول طلب */
try {
  if (window.SUPABASE_URL) {
    var l = document.createElement('link'); l.rel = 'preconnect'; l.href = window.SUPABASE_URL; l.crossOrigin = 'anonymous';
    document.head.appendChild(l);
  }
} catch (e) {}
