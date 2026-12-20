# Subnet Calculator

أداة ويب خفيفة تحسب تفاصيل الشبكة الفرعية (IPv4) انطلاقا من عنوان IP و CIDR.

## المميزات
- عنوان الشبكة وعنوان البث وSubnet Mask وWildcard
- أول وآخر جهاز وعدد الأجهزة المتاحة (مع حالتي /31 و /32)
- نوع العنوان (Private / Public / Loopback ...) والفئة (Class)
- تمثيل ثنائي يميّز بتات الشبكة عن بتات الأجهزة
- يشتغل كليا في المتصفح، بدون خادم وبدون إرسال أي بيانات

## كيف تشتغل
1. نقرأ العنوان والـ prefix ونحوّلهما لعدد 32 بت.
2. Mask = أول `prefix` بتات = 1.
3. Network = IP AND Mask، و Broadcast = Network OR (NOT Mask).
4. عدد الأجهزة = 2^(32 - prefix) - 2.

## التقنيات
HTML, CSS, JavaScript (Vanilla)
