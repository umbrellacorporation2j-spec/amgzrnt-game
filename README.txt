متجر ألعاب أمقزرنت — الملفات
=================================
index.html           المتجر كاملًا (ملف واحد)
firestore.rules      قواعد Firestore (الصقها في Firebase > Firestore > Rules ثم Publish)
manifest.json        بيانات تثبيت المتجر كتطبيق
sw.js                عامل الخدمة (يلزم للتثبيت وللعمل دون اتصال)
store-icon-*.png / favicon-64.png / store-apple-touch-icon.png
                     أيقونات المتجر (من شعار أمقزرنت الذي أرسلته).

خطوات سريعة
1) ارفع كل الملفات في مجلد واحد على استضافة https (Netlify / Firebase Hosting / GitHub Pages).
2) في Firebase > Authentication فعّل Email/Password و Google، وأضف نطاق موقعك في Authorized domains.
3) أنشئ قاعدة Firestore والصق firestore.rules.
4) سجّل حسابك أولًا ثم غيّر حقل role في وثيقتك داخل مجموعة users إلى admin لتصبح المالك.
5) رفع الصور من الجهاز (على Vercel):
   - ارفع المجلد كاملًا (بما فيه api/upload.js و package.json) إلى Vercel.
   - من Vercel > Settings > Environment Variables أضف IMAGG_API_KEY بمفتاح imagg.cc ثم أعد النشر.
   - أضف نطاق Vercel في Firebase > Authentication > Authorized domains.
   - الصورة تُرفع من المتجر إلى api/upload ثم إلى imagg.cc، ويظهر الرابط والمعاينة تلقائيًا. المفتاح يبقى سرًّا على الخادم.
   - الروابط المجانية في imagg.cc تنتهي بعد مدة (30 يومًا للخطة المجانية)، والحد 4MB لكل صورة بسبب حد Vercel.
6) لعبة "القلعة الممطرة" تحتاج الملفات game.html و game-icon-192.png و rainy-castle-pwa.zip بجانب index.html.

ملاحظات
- لا توجد بوابة دفع: الشراء يسجّل طلبًا ويضيف اللعبة دون خصم مبلغ. اربط بوابة دفع قبل بيع ألعاب حقيقية.
- لا يُخزَّن أي ملف في Firebase Storage؛ الصور والألعاب روابط خارجية فقط.
