import { Info, CheckCircle2 } from 'lucide-react';
import { TARGET_FIREBASE_PROJECT_ID } from '../lib/firebase';

export function FirebaseSetupNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-5 md:p-6 text-[#0B1E3D]">
      <div className="flex items-start gap-3">
        <Info className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
        <div className="space-y-2.5 text-sm leading-relaxed">
          <h3 className="font-display font-bold text-base text-[#0B1E3D]">
            إعداد الربط السحابي مع مشروع Firebase مطلوب
          </h3>
          <p className="text-[#334155]">
            تم ربط بنية التطبيق بمشروع Firebase المحدد{' '}
            <span dir="ltr" className="font-semibold text-[#0B1E3D] tabular-nums">
              {TARGET_FIREBASE_PROJECT_ID}
            </span>
            ، لكن مفاتيح تطبيق الويب غير مفعّلة بعد في متغيرات البيئة، لذا لن يتم عرض حسابات أو مقدمي خدمات وهميين.
          </p>
          {!compact && (
            <ul className="space-y-1.5 pt-1 text-[#334155]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>
                  أضف قيم تطبيق الويب في متغيرات البيئة:{' '}
                  <span dir="ltr" className="text-xs font-semibold text-[#0B1E3D]">
                    VITE_FIREBASE_API_KEY
                  </span>{' '}
                  و{' '}
                  <span dir="ltr" className="text-xs font-semibold text-[#0B1E3D]">
                    VITE_FIREBASE_APP_ID
                  </span>{' '}
                  و{' '}
                  <span dir="ltr" className="text-xs font-semibold text-[#0B1E3D]">
                    VITE_FIREBASE_MESSAGING_SENDER_ID
                  </span>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>
                  فعّل مزود تسجيل الدخول عبر Google في قسم المصادقة وأضف نطاق الموقع ضمن النطاقات المصرح بها.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>
                  أنشئ قاعدة بيانات Cloud Firestore وانشر قواعد الأمان المرفقة في المشروع.
                </span>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
