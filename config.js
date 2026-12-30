/* ============================================================
   🔑 مفاتيح Supabase — المكان الوحيد الذي تضعهما فيه لكل الصفحات
   من: Supabase ← Project Settings ← API
   ============================================================ */
window.SUPABASE_URL      = "";   // ضع رابط مشروعك
window.SUPABASE_ANON_KEY = "";   // ضع مفتاح Publishable

/* احتياطي: إن تُركا فارغين أعلاه، تُقرأ من إعداد لوحة التحكم (هذا الجهاز فقط) */
try { if (!window.SUPABASE_URL)      window.SUPABASE_URL      = localStorage.getItem('SB_URL') || ""; } catch (e) {}
try { if (!window.SUPABASE_ANON_KEY) window.SUPABASE_ANON_KEY = localStorage.getItem('SB_KEY') || ""; } catch (e) {}
