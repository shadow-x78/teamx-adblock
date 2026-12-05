<div align="center">

# دليل التثبيت - TeamX - AdBlock

[![Version](https://img.shields.io/badge/version-1.7.1-2563eb?style=for-the-badge&logo=semver)](../CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](../LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Firefox%20%7C%20Brave%20%7C%20Edge%20%7C%20Titanium%20%7C%20Orion-9333ea?style=for-the-badge&logo=googlechrome)

</div>

---

## اللغة

<a href="INSTALLATION.md">🇬🇧 English</a> · <a href="INSTALLATION_AR.md">🇸🇦 العربية</a>

---

## جدول المحتويات

- [نظرة عامة](#نظرة-عامة)
- [متصفحات كروميوم (كروم، بريف، إيدج، أوبرا)](#متصفحات-كروميوم)
- [هواتف أندرويد (متصفح Titanium)](#هواتف-أندرويد)
- [الآيفون والآيباد (متصفح Orion من Kagi)](#آيفون-آيباد)
- [متصفح موزيلا فايرفوكس (Mozilla Firefox)](#موزيلا-فايرفوكس)
- [تحميل الكود المصدري](#تحميل-المصدر)
- [مصفوفة توافق المتصفحات](#توافق-المتصفحات)

---

<a id="نظرة-عامة"></a>
## نظرة عامة

يمكنك تثبيت **TeamX - AdBlock** بسهولة على كافة المتصفحات الحديثة المبنية على محرك كروميوم أو محرك جيكو (فايرفوكس) سواء عبر ملفات التثبيت الجاهزة أو عبر الكود المصدري.

---

<a id="متصفحات-كروميوم"></a>
## متصفحات كروميوم (كروم، بريف، إيدج، أوبرا)

1. حمّل ملف [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) من صفحة [الإصدارات](https://github.com/shadow-x78/teamx-adblock/releases).
2. افتح صفحة الإضافات في متصفحك:
   ```text
   chrome://extensions/
   ```
3. فعّل **وضع المطور (Developer mode)** في أعلى الصفحة.
4. اسحب ملف `TeamX-AdBlock.crx` وأفلته داخل الصفحة، ثم اضغط على **Add extension**.

> [!NOTE]
> النسخ المثبتة عبر ملف `.crx` تتلقى التحديثات الصامتة تلقائياً في الخلفية.

---

<a id="هواتف-أندرويد"></a>
## هواتف أندرويد (متصفح Titanium)

لا يدعم متصفح كروم الرسمي على أندرويد تثبيت الإضافات. يوفر **Titanium Browser** نسخة كروميوم مفتوحة المصدر على محرك محدّث تقبل ملفات `.crx` المحلية والإضافات غير المحزومة:

1. ثبّت **Titanium Browser** من [متجر Google Play](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) أو حمّل ملف APK من [إصدارات GitHub](https://github.com/jqssun/android-titanium-browser/releases/latest).
2. حمّل ملف [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) إلى هاتفك.
3. من المتصفح افتح قائمة **⋮** ← **Extensions** ← **Titanium** ← **Options** ← **Extension marketplaces** ← **Install from file**.
4. اختر ملف `TeamX-AdBlock.crx` من مجلد التنزيلات وأكد التثبيت.
5. افتح `fareeqx.com` وتأكد من تفعيل الإضافة من صفحة **Manage extensions**.

إذا لم يتوفر خيار التثبيت من ملف في نسختك، فك ضغط ملف `.crx` إلى مجلد، ثم افتح `chrome://extensions` وفعّل **وضع المطور** واضغط **Load unpacked** واختر المجلد.

> [!NOTE]
> تتحدّث نسخ Google Play وGitHub تلقائياً وتقبل الترقية بينهما. ما زال متجر Play يستخدم معرّف الحزمة القديم `io.github.jqssun.helium`.

---

<a id="آيفون-آيباد"></a>
## الآيفون والآيباد (متصفح Orion من Kagi)

لا يمكن لأجهزة iOS وiPadOS تشغيل إضافات كروميوم. يوفّر متصفح **Orion من Kagi** واجهة WebExtensions فوق محرك WebKit، لذلك تُثبّت الإضافة من ملف `.zip`:

1. ثبّت **متصفح Orion** من [متجر التطبيقات](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200).
2. حمّل ملف [`TeamX-AdBlock.zip`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) على الجهاز.
3. من Orion اضغط **•••** ← **Settings** ← **Extensions** وفعّل خيار **Chrome extensions**.
4. اضغط **•••** ← **Extensions** ← **+** وثبّت الإضافة من ملف `.zip` الذي حمّلته.
5. افتح `fareeqx.com` وتأكد من تفعيل الإضافة.

> [!NOTE]
> دعم الإضافات في Orion ما زال تجريبياً. لا تتيح Apple لمحركات الإضافات الخاصة بكروميوم لمتصفحات الطرف الثالث، لذا قد تكون بعض الواجهات خارج نطاق WebExtensions غير متاحة.

---

<a id="موزيلا-فايرفوكس"></a>
## متصفح موزيلا فايرفوكس (Mozilla Firefox)

### الخيار الأول: التثبيت السريع كإضافة مؤقتة (لأي إصدار فايرفوكس)
1. حمّل ملف [`TeamX-AdBlock.xpi`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) أو انسخ المستودع.
2. في شريط عنوان فايرفوكس، اكتب الرابط التالي:
   ```text
   about:debugging#/runtime/this-firefox
   ```
3. اضغط على زر **Load Temporary Add-on...** (تحميل إضافة مؤقتة).
4. حدد ملف `manifest.json` من مجلد الإضافة (أو حدد ملف `.xpi` المحمّل).
5. ستعمل الإضافة فوراً وتبدأ بحجب الإعلانات على الموقع.

### الخيار الثاني: التثبيت الدائم (Firefox Developer Edition / Nightly)
1. افتح صفحة `about:config` وعطّل قيد التوقيع بجعل `xpinstall.signatures.required` بقيمة `false`.
2. اسحب ملف `TeamX-AdBlock.xpi` وأفلته داخل المتصفح واضغط **Add**.

---

<a id="تحميل-المصدر"></a>
## تحميل الكود المصدري (للمطورين)

```bash
git clone https://github.com/shadow-x78/teamx-adblock.git
```
- **على كروم / بريف / إيدج:** من صفحة `chrome://extensions/` اضغط **Load unpacked** واختر مجلد `teamx-adblock`.
- **على فايرفوكس:** من صفحة `about:debugging#/runtime/this-firefox` اضغط **Load Temporary Add-on** واختر `teamx-adblock/manifest.json`.

---

<a id="توافق-المتصفحات"></a>
## مصفوفة توافق المتصفحات

| المتصفح | المحرك المدعوم | التحديث التلقائي | صيغة الحزمة |
| :--- | :---: | :---: | :---: |
| **Google Chrome** | Chromium 111+ | ✅ بروتوكول Omaha | `.crx` |
| **Mozilla Firefox** | Gecko 140+ | ✅ مدعوم | `.xpi` |
| **Brave Browser** | Chromium 111+ | ✅ مدعوم | `.crx` |
| **Microsoft Edge** | Chromium 111+ | ✅ مدعوم | `.crx` |
| **Opera / Vivaldi** | Chromium 111+ | ✅ مدعوم | `.crx` |
| **Titanium Browser (أندرويد)** | Chromium (محدّث) | ✅ مدعوم | `.crx` / `.zip` |
| **Orion من Kagi (iOS/iPadOS)** | WebKit / WebExtensions | ⚠️ يدوي (تجريبي) | `.zip` |

---

<div align="center">

صُنعت بواسطة <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[سجل التغييرات](../CHANGELOG.md) ·
[الأمان](../SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
