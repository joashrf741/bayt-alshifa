# بيت الشفاء — موقع الصفحة الواحدة

الموقع ثابت بالكامل: HTML + CSS + صور وخط، بدون أي build tools أو مكتبات خارجية.
كل الملفات بتفتح زي ما هي من فولدر واحد.

## شكل الفولدر

```
bayt-alshifa/
├── index.html          الصفحة الرئيسية
├── 404.html            صفحة "الصفحة مش موجودة"
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/style.css
    ├── js/intro.js     أنيميشن دخول الهيرو (اللوجو يلف ويطلع للهيدر)
    ├── fonts/cairo-arabic.woff2
    ├── fonts/cairo-latin.woff2
    └── img/
        ├── logo.png            اللوجو (شفاف)
        ├── doctor.png/.webp    صورة د. هشام كاملة
        ├── og-cover.jpg        صورة معاينة اللينك 1200×630
        ├── favicon-32.png
        ├── favicon-16.png
        ├── favicon.png
        └── apple-touch-icon.png
```

الأنيميشن بيتوقف تلقائيًا لو الجهاز مفعّل عليه "تقليل الحركة" (`prefers-reduced-motion`).

## تجربة سريعة على جهازك

افتح `index.html` بدبل كليك في أي متصفح. مفيش سيرفر ولا تنصيب.

## النشر مجانًا على GitHub Pages — ٣ خطوات

1. **اعمل ريبو:** ادخل github.com واعمل New repository باسم `bayt-alshifa`، واختار **Public**، وبعدين Create.
2. **ارفع الملفات:** جوّه الريبو اضغط **Add file → Upload files**، واسحب `index.html` وفولدر `assets` كله، وبعدين **Commit changes**.
3. **شغّل الصفحات:** من **Settings → Pages** اختار Source: **Deploy from a branch**، والبرانش **main**، والفولدر **/ (root)**، واضغط **Save**.

بعد دقيقة أو دقيقتين الصفحة بتبقى شغالة على:

```
https://<اسم-حسابك>.github.io/bayt-alshifa/
```

### بديل أسرع (بدون GitHub)

ادخل `app.netlify.com/drop` واسحب فولدر `bayt-alshifa-site` كله في الصفحة، وهيطلعلك لينك على طول.
ملاحظة: بعض شبكات الإنترنت في مصر بتحجب `netlify.app`، فلو اللينك مش فاتح عندك استخدم GitHub Pages.

## تغيير حاجة صغيرة

كل النصوص جوّه `index.html`. الألوان والخطوط في أول `assets/css/style.css` تحت `:root`:

- `--teal-800` و `--teal-700`: التركواز
- `--yellow`: الأصفر
- `--paper`: لون خلفية الأقسام الفاتحة

## الأرقام واللينكات

- التليفون: `tel:01099639498`
- واتساب: `https://wa.me/201099639498` (كود مصر ٢٠ + الرقم بدون الصفر)
