

import React from "react";
const cn = (...inputs) => {
  return inputs.filter(Boolean).join(" ");
};
const ArrowRightIcon = props => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M8.22 2.72a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 8.5H3.75a.75.75 0 0 1 0-1.5h8.19L8.22 3.78a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
  </svg>;
const BentoGrid = ({
  children,
  className,
  ...props
}) => {
  return <div className={cn("grid w-full auto-rows-[22rem] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6", className)} {...props}>
      {children}
    </div>;
};
const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}) => <div key={name} className={cn("group relative flex flex-col justify-between overflow-hidden rounded-xl", "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]", "transform-gpu dark:bg-gray-800 dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]", "transition-all duration-300 hover:scale-[1.02] hover:shadow-xl", className)} {...props}>
    <div>{background}</div>
    <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-1 p-6 transition-all duration-300 group-hover:-translate-y-10">
      <Icon className="h-12 w-12 origin-left transform-gpu text-neutral-700 transition-all duration-300 ease-in-out group-hover:scale-75 dark:text-neutral-300" />

      <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        {name}
      </h3>

      <p className="max-w-lg text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
    </div>

    <div className={cn("pointer-events-none absolute bottom-0 flex w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100")}>
      <a href={href} className="pointer-events-auto text-sm font-semibold text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-500 flex items-center">
        {cta}
        <ArrowRightIcon className="ml-2 h-4 w-4" />
      </a>
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10" />
  </div>;
// أيقونة الواجبات
const AssignmentIcon = props => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>;

// أيقونة الجدول اليومي
const ScheduleIcon = props => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M8 14h.01" />
    <path d="M12 14h.01" />
    <path d="M16 14h.01" />
    <path d="M8 18h.01" />
    <path d="M12 18h.01" />
    <path d="M16 18h.01" />
  </svg>;

// أيقونة الإعلانات
const AnnouncementIcon = props => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
    <path d="M8 12h.01" />
    <path d="M12 12h.01" />
    <path d="M16 12h.01" />
  </svg>;

// أيقونة الجدول الأسبوعي
const WeeklyIcon = props => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="8" y1="14" x2="16" y2="14" />
    <line x1="8" y1="18" x2="16" y2="18" />
  </svg>;
const features = [{
  Icon: AssignmentIcon,
  name: "الواجبات القادمة",
  description: "تابع واجباتك المدرسية والجامعية القادمة مع تواريخ التسليم وحالة الإنجاز.",
  href: "#assignments",
  cta: "عرض الواجبات",
  className: "lg:col-span-1",
  background: <div className="absolute inset-0 bg-amber-50 dark:bg-amber-950/20" />
}, {
  Icon: ScheduleIcon,
  name: "جدول الغد",
  description: "اطلع على جدولك الدراسي ليوم الغد مع مواعيد المحاضرات والأنشطة.",
  href: "#tomorrow-schedule",
  cta: "عرض الجدول",
  className: "lg:col-span-2",
  background: <div className="absolute inset-0 bg-blue-50 dark:bg-blue-950/20" />
}, {
  Icon: AnnouncementIcon,
  name: "الإعلانات المهمة",
  description: "آخر الإعلانات والأخبار المهمة من المؤسسة التعليمية والأساتذة.",
  href: "#announcements",
  cta: "قراءة المزيد",
  className: "lg:col-span-2",
  background: <div className="absolute inset-0 bg-purple-50 dark:bg-purple-950/20" />
}, {
  Icon: WeeklyIcon,
  name: "الجدول الأسبوعي",
  description: "عرض شامل لجدولك الأسبوعي مع جميع المحاضرات والأنشطة المجدولة.",
  href: "#weekly-schedule",
  cta: "عرض الأسبوع",
  className: "lg:col-span-1",
  background: <div className="absolute inset-0 bg-green-50 dark:bg-green-950/20" />
}];
export default function BentoGridCom() {
  return <div className="w-full p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            لوحة التحكم الأكاديمية
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            تابع جدولك الدراسي وواجباتك والإعلانات المهمة من مكان واحد
          </p>
        </div>
        <BentoGrid>
          {features.map((feature, idx) => <BentoCard key={idx} {...feature} />)}
        </BentoGrid>
      </div>
    </div>;
}