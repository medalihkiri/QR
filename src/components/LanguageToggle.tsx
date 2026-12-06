import { useTranslation } from 'react-i18next';

/**
 * LanguageToggle — sets html[dir] + html[lang] + body.lang-ar
 * so CSS logical properties (start/end, inline) auto-mirror for RTL.
 */
export const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  const toggle = () => {
    const next = ar ? 'en' : 'ar';
    i18n.changeLanguage(next);
    // Eagerly update attributes — App.tsx useEffect also does this,
    // but we do it here too for zero perceptible lag.
    document.documentElement.dir  = next === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = next;
    document.body.classList.toggle('lang-ar', next === 'ar');
  };

  return (
    <button
      onClick={toggle}
      aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}
      className="relative h-9 rounded-full bg-menu-bg border border-menu-border shadow-xs flex items-center transition-all active:scale-95"
      style={{
        minWidth: 72,
        fontFamily: ar ? 'var(--font-arabic-body)' : 'var(--font-body)',
        padding: '0 14px',
      }}
    >
      <span className="font-body font-black text-xs text-menu-dark uppercase tracking-wider leading-none">
        {ar ? 'EN' : 'ع'}
      </span>
      <span className="mx-1.5 h-3 w-[1px] bg-menu-border" />
      <span className="font-black text-xs text-menu-red leading-none"
        style={{ fontFamily: ar ? 'var(--font-body)' : 'var(--font-arabic-body)' }}>
        {ar ? 'English' : 'عربي'}
      </span>
    </button>
  );
};
