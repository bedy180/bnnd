# جمعية شباب ابنينعدي

تطبيق Next.js عربي باتجاه RTL، بصفحات مستقلة للجمعية:

- `/` الرئيسية
- `/about` من نحن
- `/initiatives` المبادرات
- `/events` الفعاليات
- `/contact` تواصل معنا
- `/join` انضم إلينا

## التشغيل

```bash
cd bnnd-web
npm install
npm run dev
```

## Firebase

إعداد Firebase وFirestore موجود في `bnnd-web/lib/firebase.ts`. تقرأ صفحة المبادرات حتى ٥٠ مستندًا منشورًا (`published: true`) من `initiatives`، وتستخدم `activities` إذا كانت المجموعة الأولى فارغة. الحقول المتوقعة: `title`، `description`، `category`، `status`، `place`، `people`، و`externalUrl`. تتيح الفلاتر التعليم والتنمية والبيئة وحالتي جاري ومنجز.

يحفظ نموذجا التواصل والانضمام الطلبات النصية في مجموعة `requests`، مع نوع الطلب ووقت الإنشاء. يجب ضبط قواعد Firestore في مشروع Firebase للسماح بقراءة المبادرات وإرسال الطلبات. لا تُرفع الملفات إلى Firestore؛ استخدم روابط خارجية للصور والمرفقات.

## لوحة الإدارة

تستخدم `/admin` ثلاثة رموز دخول محفوظة في `bnnd-web/.env.local` (`ADMIN_1_CODE` إلى `ADMIN_3_CODE`) مع سر توقيع `ADMIN_SESSION_SECRET`. تُحفظ الجلسة الموقعة في `sessionStorage` لمدة ثماني ساعات؛ لا تُكتب حسابات أو أحداث دخول إلى Firestore. يستخدم API الخادم `firebase-admin` لقراءة وإدارة مجموعات `activities` و`events` و`lessons` و`directory`، ويضيف `createdBy` إلى المحتوى عند إنشائه. يلزم لعمليات الإدارة إعداد بيانات اعتماد Firebase Admin عبر `FIREBASE_SERVICE_ACCOUNT_JSON` أو Google Application Default Credentials. نموذج المتغيرات موجود في `bnnd-web/.env.example`.
