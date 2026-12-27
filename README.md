# المتميز: دراسة السوق

تطبيق صغير بيعرض «نشرة سوق الملابس» لمصنع المتميز. المحتوى معمول بمساعدة الذكاء الاصطناعي وممكن يكون فيه أخطاء.

- **الأعداد مشفّرة** في `market/` (AES-256-GCM)، والمستودع علني. كود الفتح مش هنا وممنوع يترفع.
- **إضافة عدد:** `MARKET_KEY=... python3 market/add.py report.json`، وبعدها ارفع `market/NN.enc` و`market/index.enc` بس.
- **التشغيل:** Settings ← Pages ← Deploy from a branch ← `main` ← `/ (root)`.
- لو غيّرت `index.html` أو `reader.html` زوّد الرقم في `sw.js`.
