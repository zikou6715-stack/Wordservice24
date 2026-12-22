import { ArrowLeft, ArrowRight, Home, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BottomNav() {
  const { view, navigate, goBack, canGoBack, lang, t } = useApp();
  const homeActive = view === 'home';
  const settingsActive = view === 'settings';
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <nav
      aria-label={t.navHome}
      className="md:hidden fixed bottom-0 right-0 left-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6EAF0] pb-safe"
    >
      <div className="grid grid-cols-3 h-16 items-center px-2">
        {/* Start side (Right in RTL): Back arrow */}
        <div className="flex items-center justify-start">
          {canGoBack && (
            <button
              type="button"
              onClick={goBack}
              aria-label={t.navBack}
              className="min-h-[48px] min-w-[64px] flex flex-col items-center justify-center gap-1 text-[#475569] hover:text-[#0B1E3D] active:scale-95 transition-all cursor-pointer"
            >
              <BackIcon className="w-5 h-5" strokeWidth={2.2} />
              <span className="text-[11px] font-medium whitespace-nowrap">
                {t.navBack}
              </span>
            </button>
          )}
        </div>

        {/* Center: Home icon */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`min-h-[48px] min-w-[80px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              homeActive ? 'text-[#6D28D9]' : 'text-[#64748B] hover:text-[#0B1E3D]'
            }`}
            aria-current={homeActive ? 'page' : undefined}
          >
            <Home className="w-5 h-5" strokeWidth={homeActive ? 2.4 : 1.9} />
            <span className={`text-[11px] whitespace-nowrap ${homeActive ? 'font-bold text-[#0B1E3D]' : 'font-medium'}`}>
              {t.navHome}
            </span>
          </button>
        </div>

        {/* End side (Left in RTL): Settings icon */}
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label={t.navSettings}
            className={`min-h-[48px] min-w-[64px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              settingsActive ? 'text-[#6D28D9]' : 'text-[#475569] hover:text-[#0B1E3D]'
            }`}
            aria-current={settingsActive ? 'page' : undefined}
          >
            <Settings className="w-5 h-5" strokeWidth={settingsActive ? 2.4 : 1.9} />
            <span className={`text-[11px] whitespace-nowrap ${settingsActive ? 'font-bold text-[#0B1E3D]' : 'font-medium'}`}>
              {t.navSettings}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
