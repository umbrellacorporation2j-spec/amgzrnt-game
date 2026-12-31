// api/upload.js — وسيط رفع الصور إلى imagg.cc (المفتاح يبقى سرًّا على الخادم)
// متغيرات Vercel: IMAGG_API_KEY (إجباري) ، FIREBASE_API_KEY (اختياري)
const FB_KEY = process.env.FIREBASE_API_KEY || "AIzaSyAsGDDTyGDP8mMhaDrDIjjwKO9w76JyRmY";
const MAX = 4 * 1024 * 1024;

async function readBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX + 1024) throw Object.assign(new Error("big"), { status: 413 }); chunks.push(c); }
  return Buffer.concat(chunks);
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const fail = (code, msg) => res.status(code).json({ error: msg });
  if (req.method !== "POST") return fail(405, "method not allowed");
  const key = process.env.IMAGG_API_KEY;
  if (!key) return fail(500, "IMAGG_API_KEY غير مضبوط في Vercel");
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return fail(401, "سجّل الدخول أولًا");
  try {
    const v = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + FB_KEY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken: token }) });
    const vj = await v.json().catch(() => ({}));
    if (!v.ok || !vj.users || !vj.users.length) return fail(401, "جلسة غير صالحة");
    const buf = await readBody(req);
    if (!buf || !buf.length) return fail(400, "لا توجد صورة");
    if (buf.length > MAX) return fail(413, "الصورة أكبر من 4 ميجابايت");
    const type = String(req.headers["content-type"] || "").split(";")[0];
    if (!/^image\/(jpeg|png|webp|gif)$/.test(type)) return fail(415, "الصيغ المسموحة: JPG وPNG وWebP وGIF");
    const fd = new FormData();
    fd.append("image", new Blob([buf], { type }), "upload");
    const r = await fetch("https://api.imagg.cc/v1/images", { method: "POST", headers: { Authorization: "Bearer " + key, "Idempotency-Key": globalThis.crypto.randomUUID() }, body: fd });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return fail(r.status === 401 || r.status === 403 ? 502 : r.status, (j.error && j.error.message) || "فشل الرفع");
    return res.status(200).json({ url: j.data.url, expires_at: j.data.expires_at });
  } catch (e) {
    return fail(e.status || 500, e.status === 413 ? "الصورة كبيرة" : "خطأ في خدمة الرفع");
  }
};
