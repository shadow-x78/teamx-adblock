<div align="center">

<a href="https://github.com/shadow-x78/teamx-adblock">
  <img src="https://raw.githubusercontent.com/shadow-x78/teamx-adblock/main/assets/logo/teamx-adblock-banner-ar.png" alt="TeamX - AdBlock banner" width="100%" />
</a>

# TeamX - AdBlock

مانع النوافذ المنبثقة فائق السرعة المخصص لموقع FareeqX (`fareeqx.com`).

[![Version](https://img.shields.io/badge/version-1.9.0-2563eb?style=for-the-badge&logo=semver)](CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
[![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Firefox%20%7C%20Brave%20%7C%20Edge%20%7C%20Titanium%20%7C%20Orion-9333ea?style=for-the-badge&logo=googlechrome)](https://github.com/shadow-x78/teamx-adblock)
[![Auto--Update](https://img.shields.io/badge/auto--update-enabled-059669?style=for-the-badge&logo=githubactions)](docs/AUTO_UPDATE.md)

</div>

---

## اللغة

<a href="README.md">🇬🇧 English</a> · <a href="README_AR.md">🇸🇦 العربية</a>

---

## جدول المحتويات

- [نظرة عامة](#نظرة-عامة)
- [المقارنة](#المقارنة)
- [نطاق العمل](#نطاق-العمل)
- [المميزات](#المميزات)
- [الإصدارات والتحميل](#الإصدارات-والتحميل)
- [طريقة التثبيت](#طريقة-التثبيت)
- [التحديث التلقائي في الخلفية](#التحديث-التلقائي-في-الخلفية)
- [البنية البرمجية](#البنية-البرمجية)
- [هيكلية المشروع](#هيكلية-المشروع)
- [التوثيق التقني](#التوثيق-التقني)
- [المساهمة](#المساهمة)
- [الترخيص](#الترخيص)

---

<a id="نظرة-عامة"></a>
## نظرة عامة

**TeamX - AdBlock** هي إضافة متصفح فائقة السرعة ومبنية بمعمارية Manifest V3 صُممت خصيصاً للقضاء التام والنهائي على كافة أشكال الإعلانات، البانرات، النوافذ المنبثقة، وإعادة التوجيه الإجباري على موقع `fareeqx.com`.

على عكس برامج الحجب العامة التي تبطئ التصفح بقوائم ضخمة وتتسبب في إطلاق تحذيرات حظر مانع الإعلانات، تدمج هذه الإضافة بين قواعد الحظر على مستوى الشبكة (`declarativeNetRequest`)، وحجب العناصر التجميلي (`rules.css`)، والتعطيل المسبق للأكواد البرمجية (`content.js`) في السياق الأصلي للصفحة (`world: "MAIN"`) عند `document_start`. تعمل الإضافة على شل حركة محركات الإعلانات مثل `aclib` وإزالة شريط `#fixedban` العائم وتخطي سكربتات كشف مانع الإعلانات دون أي وميض أو تأخير.

---

<a id="المقارنة"></a>
## المقارنة

| الخاصية | برامج الحجب العامة | سكربتات المستخدمين | **TeamX - AdBlock** |
| :--- | :---: | :---: | :---: |
| سياق التنفيذ | ⚠️ Isolated world | ⚠️ Userscript متأخر | ✅ **MAIN World** (`document_start`) |
| شل حركة محركات البانرات والأكواد المضمنة | ❌ تفلت السكربتات السريعة | ⚠️ يعتمد على التوقيت | ✅ **بروكسي مسبق واعتراض مضمون 100%** |
| تجاوز كاشف مانع الإعلانات | ❌ تظهر نافذة الحظر | ⚠️ تعطل قارئ الفصول | ✅ **تخطي صامت وتلقائي لجميع الفحوصات** |
| استهلاك الذاكرة | ~100-250 ميجابايت | ~30-60 ميجابايت | ✅ **أقل من 1 ميجابايت (معدوم)** |
| سرعة واستجابة التصفح | تباطؤ ملحوظ في القارئ | تأثير متوسط | ✅ **سرعة أصلية فورية بدون أي تأخير** |
| دعم المتصفحات | متفاوت | يتطلب إضافات إضافية | ✅ **كروم وفايرفوكس وTitanium بشكل شامل** |
| خصوصية النطاق | ❌ فلاتر عامة لكل المواقع | ⚠️ يتطلب إعداد يدوي | ✅ **موجّه ومحصور بالموقع فقط** |
| التحديث التلقائي الصامت | ⚠️ متجر الإضافات | ⚠️ تحديثات يدوية | ✅ **بروتوكول Omaha الرسمي** |

---

<a id="نطاق-العمل"></a>
## نطاق العمل

تعمل الإضافة حصرياً على الروابط التالية:
- `https://fareeqx.com/*`
- `https://*.fareeqx.com/*`

وتقوم بحظر واستئصال كافة أنواع الإعلانات:
- **النوافذ المنبثقة وإعادة التوجيه:** اعتراض دوال `window.open` ومنع مستمعي النقر الخاطف (`goodpics.net`, `/go/3343952`, الروابط الترويجية).
- **شبكات الإعلانات المنبثقة بالخلفية (Popunders):** حجب شبكات Monetag و PropellerAds (`au.teethesmitsvah.com`, `blockadsnot.com`, `cnejpkmvsjvft.com`, `odpktokz.com`).
- **بانرات الفصول والصفحات:** شل حركة دالة `aclib.runBanner` مسبقاً ومنع إنشاء أي إطارات إعلانية (iFrames).
- **الشريط العائم السفلي:** إخفاء واستئصال عنصر `#fixedban` وبانرات الفصول (`.body-top-ads`, `.body-bottom-ads`, `.c-ads`).
- **تخطي كاشف مانع الإعلانات:** إبطال مفعول سكريبتات BlockAdBlock وفحوصات الصور الوهمية في `window.eval`.

---

<a id="المميزات"></a>
## المميزات

- ⚡ **تنفيذ فوري:** تبدأ فوراً عند `document_start` وقبل اكتمال تحميل عناصر الصفحة.
- 🛡️ **حماية متعددة الطبقات:** تجمع بين قواعد الشبكة (`rules.json`) وتنسيقات CSS التجميلية (`rules.css`) واعتراض الجافاسكريبت (`content.js`).
- 🛑 **حظر كامل وشامل:** صفر إعلانات داخل الصفحات، صفر أشرطة عائمة، صفر نوافذ منبثقة، وصفر إعادة توجيه.
- 🦊 **دعم شامل للمتصفحات:** توافق كامل مع موزيلا فايرفوكس (Gecko 140+) ومتصفحات كروميوم (Chrome, Brave, Edge, Titanium Browser)، ودعم آيفون وآيباد عبر متصفح Orion من Kagi.
- 🔄 **تحديثات آلية على لينكس:** تدعم إصدارات كروم على لينكس بروتوكول Omaha لفحص المانيفست وتثبيت التحديثات الموقّعة من GitHub دون خطوات يدوية.
- 🎨 **هوية بصرية أصلية:** أيقونات وشعار فيكتور مستوحى مباشرة من درع TeamX الرسمي لموقع FareeqX.
- 🪶 **صفر اعتماديات:** كود جافاسكريبت نقي ونظيف بدون أي مكتبات خارجية.
- 🧲 **فلاتر ذاتية التحديث:** يُجلب `remote-rules.json` كل ست ساعات ويُطبَّق كقواعد حظر ديناميكية ومحددات حية. أي مضيفات سكربتات إعلانية تظهر داخل الفتحات المحذوفة تُلتقط تلقائياً وتُحظر في الدورة التالية.

---

<a id="الإصدارات-والتحميل"></a>
## الإصدارات والتحميل

| المنصة | المتصفح | الصيغة | التحميل |
| :--- | :--- | :---: | :--- |
| ويندوز / ماك / لينكس | كروم، بريف، إيدج، أوبرا، فيفالدي | `.crx` | [TeamX-AdBlock.crx](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) |
| ويندوز / ماك / لينكس | موزيلا فايرفوكس | `.xpi` | [TeamX-AdBlock.xpi](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) |
| أندرويد | Titanium Browser | `.crx` | [Titanium Browser](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) · [ملف APK](https://github.com/jqssun/android-titanium-browser/releases/latest) |
| آيفون / آيباد | Orion من Kagi | `.zip` | [Orion على App Store](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200) · [TeamX-AdBlock.zip](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) |

> [!NOTE]
> لا يدعم متصفح كروم الرسمي على أندرويد الإضافات. يوفر **Titanium Browser** نسخة كروميوم مفتوحة المصدر ومحدّثة باستمرار تقبل تثبيت ملفات `.crx` المحلية وتحميل الإضافات غير المحزومة. لا يمكن لأجهزة iOS وiPadOS تشغيل إضافات كروميوم، لذا يتم دعم الآيفون عبر متصفح **Orion من Kagi** الذي يشغّل إضافات WebExtensions على محرك WebKit.

---

<a id="طريقة-التثبيت"></a>
## طريقة التثبيت

### لمتصفحات كروم، بريف، وإيدج (الكمبيوتر)
1. حمّل ملف [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) من صفحة الإصدارات.
2. افتح `chrome://extensions/` وفعّل **وضع المطور**.
3. اسحب ملف `.crx` وأفلته داخل الصفحة لتثبيته فوراً.

### للهواتف بنظام أندرويد (متصفح Titanium)
1. ثبّت **Titanium Browser** من [متجر Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) أو حمّل ملف APK من [إصدارات GitHub](https://github.com/jqssun/android-titanium-browser/releases/latest).
2. حمّل ملف [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx).
3. من المتصفح افتح قائمة **⋮** ← **Extensions** ← **Titanium** ← **Options** ← **Extension marketplaces** ← **Install from file**.
4. اختر ملف `TeamX-AdBlock.crx` الذي حمّلته وأكد التثبيت.
5. افتح `fareeqx.com` وتأكد من تفعيل الإضافة من صفحة **Manage extensions**.

### للآيفون والآيباد (متصفح Orion من Kagi)
1. ثبّت **متصفح Orion** من [متجر التطبيقات](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200).
2. حمّل ملف [`TeamX-AdBlock.zip`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) على الجهاز.
3. من Orion اضغط **•••** ← **Settings** ← **Extensions** وفعّل خيار **Chrome extensions**.
4. اضغط **•••** ← **Extensions** ← **+** وثبّت الإضافة من ملف `.zip` الذي حمّلته.
5. افتح `fareeqx.com` وتأكد من تفعيل الإضافة.

> [!NOTE]
> لا يدعم سفاري أو كروم على iOS تثبيت الإضافات. يوفّر Orion واجهة WebExtensions فوق محرك WebKit، لذا الدعم تجريبي وقد تكون بعض واجهات سطح المكتب غير متاحة.

### لمتصفح موزيلا فايرفوكس
1. حمّل ملف [`TeamX-AdBlock.xpi`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) from Releases.
2. افتح الرابط `about:debugging#/runtime/this-firefox`.
3. اضغط على **Load Temporary Add-on...** واختر ملف `.xpi` (أو `manifest.json`).

للاطلاع على الخطوات التفصيلية، راجع [دليل التثبيت الشامل](docs/INSTALLATION_AR.md).

---

<a id="التحديث-التلقائي-في-الخلفية"></a>
## التحديث التلقائي في الخلفية

تدعم هذه الإضافة بروتوكول التحديث التلقائي الرسمي من Google (Autoupdate Protocol):
- **التصريح في المانيفست:** يشير إلى ملف [`updates.xml`](updates.xml) في المستودع.
- **فحص صامت في الخلفية:** يفحص كروم على لينكس، حيث تُدعم الإضافات ذاتية الاستضافة، الملف كل بضع ساعات.
- **ترقية موقّعة:** يحمّل كروم ملف `.crx` الأحدث الموقّع، ويتحقق من توقيعه مقابل المفتاح المثبّت، ويثبّته دون تدخل المستخدم. لا يتحدّث ملف CRX المثبّت يدوياً تلقائياً على ويندوز أو ماك.

للاطلاع على التفاصيل البرمجية، راجع [دليل التحديث التلقائي](docs/AUTO_UPDATE_AR.md).

---

<a id="البنية-البرمجية"></a>
## البنية البرمجية

```mermaid
flowchart TD
    A[المتصفح يتوجه لموقع fareeqx.com] --> B[كروم يحقن content.js عند document_start]
    B --> C[سياق التنفيذ: MAIN world]
    C --> D[تغليف واعتراض window.open]
    D --> E{السكربت يطلب فتح نافذة}
    E -->|الرابط يحتوي goodpics.net أو /go/3343952| F[حجب النافذة وإرجاع null]
    E -->|رابط طبيعي ومشروع| G[تمرير للنافذة الأصلية window.open]
```

---

<a id="هيكلية-المشروع"></a>
## هيكلية المشروع

```text
teamx-adblock/
├── .github/
│   └── workflows/
│       └── release.yml          # سير عمل GitHub Actions لحزم وتجهيز الإصدارات
├── assets/
│   ├── logo/
│   │   ├── teamx-adblock-banner.png     # بانر التوثيق باللغة الإنجليزية
│   │   ├── teamx-adblock-banner-ar.png  # بانر التوثيق باللغة العربية
│   │   └── teamx-adblock-logo.png       # الشعار الأساسي فائق الدقة
├── docs/
│   ├── ARCHITECTURE.md          # المعمارية التقنية ودورة حياة الاعتراض
│   ├── ARCHITECTURE_AR.md       # المعمارية التقنية باللغة العربية
│   ├── AUTO_UPDATE.md           # بروتوكول Omaha والتحديث الصامت
│   ├── AUTO_UPDATE_AR.md        # دليل التحديث التلقائي بالعربية
│   ├── INSTALLATION.md          # خطوات التثبيت المفصلة لمختلف المتصفحات
│   └── INSTALLATION_AR.md       # دليل التثبيت باللغة العربية
├── icons/
│   ├── icon16.png               # حجم شريط المتصفح والـ Favicon
│   ├── icon32.png               # شاشات العرض عالية الدقة Retina
│   ├── icon48.png               # شاشة إدارة الإضافات
│   ├── icon128.png              # شاشة متجر كروم والتثبيت
│   └── icon512.png              # الأيقونة الأصلية
├── shared.js                    # العقد المشترك: السمات ومفاتيح التخزين والأنماط
├── bridge.js                    # جسر العالم المعزول: مزامنة الحالة وعدّاد الحجب
├── content.js                   # كود الاعتراض والحظر بسياق MAIN world
├── background.js                # عامل الخدمة: يفعّل الأيقونة على الموقع فقط
├── popup.html                   # واجهة قائمة شريط الأدوات
├── popup.css                    # تنسيق قائمة شريط الأدوات
├── popup.js                     # منطق القائمة: المفتاح والعداد واللغة
├── rules.css                    # قواعد إخفاء الإعلانات التجميلية
├── rules.json                   # قواعد حظر الشبكة Declarative Net Request
├── remote-rules.json            # تغذية الفلاتر المتزامنة تلقائياً (نطاقات، محددات، أنماط)
├── tests/
│   └── contract.test.js         # اختبارات العقد بدون اعتماديات (node:test)
├── manifest.json                # إعدادات الإضافة بمعمارية Manifest V3
├── updates.xml                  # ملف بروتوكول التحديث التلقائي لكروم
├── CHANGELOG.md                 # سجل التغييرات الدلالي
├── CODE_OF_CONDUCT.md           # ميثاق السلوك للمساهمين
├── CONTRIBUTING.md              # إرشادات المساهمة والتطوير
├── LICENSE                      # رخصة MIT المفتوحة
├── README.md                    # التوثيق بالإنجليزية
├── README_AR.md                 # التوثيق بالعربية
└── SECURITY.md                  # سياسة الأمان والإبلاغ عن الثغرات
```

---

<a id="التوثيق-التقني"></a>
## التوثيق التقني

| المستند | الوصف |
| :--- | :--- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) ([العربية](docs/ARCHITECTURE_AR.md)) | شرح بنية الكود وسياق MAIN world واعتراض دوال window.open |
| [AUTO_UPDATE.md](docs/AUTO_UPDATE.md) ([العربية](docs/AUTO_UPDATE_AR.md)) | شرح بروتوكول التحديث لكروم ومفاتيح التوقيع الرقمي وإطلاق الإصدارات |
| [INSTALLATION.md](docs/INSTALLATION.md) ([العربية](docs/INSTALLATION_AR.md)) | خطوات التثبيت المفصلة لمختلف متصفحات Chromium |

---

<a id="المساهمة"></a>
## المساهمة

1. أنشئ تفريعاً (Fork) للمستودع وأنشئ فرعك الخاص (`feature/xyz`).
2. التزم بنمط الكوميت الموحد: `teamx-adblock | <type>: <description>`.
3. حافظ على كود جافاسكريبت أصلي نقي بدون اعتماديات.
4. اختبر التوافق مباشرة مع موقع `fareeqx.com`.
5. افتح Pull Request.

يرجى مراجعة [إرشادات المساهمة](CONTRIBUTING.md) و [ميثاق السلوك](CODE_OF_CONDUCT.md).

---

<a id="الترخيص"></a>
## الترخيص

مرخصة بموجب ترخيص [MIT License](LICENSE).

---

<div align="center">

صُنعت بواسطة <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[سجل التغييرات](CHANGELOG.md) ·
[الأمان](SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
