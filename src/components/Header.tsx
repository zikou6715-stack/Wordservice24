import { UserCircle2, Shield, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import { AppView } from '../types';

export function Header() {
  const { view, navigate, isAdmin, t } = useApp();

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'providers', label: t.navProviders },
    { id: 'governorates', label: t.navGovernorates },
  ];

  const isNavActive = (id: AppView) => {
    if (id === 'services' && view === 'service-detail') return true;
    if (id === 'providers' && view === 'provider-detail') return true;
    return view === id;
  };

  return (
    <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/95 backdrop-blur-md border-b border-[#E6EAF0]">
      <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg shrink-0"
          aria-label={t.ariaHome}
        >
          <BrandLogo size="md" />
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium"
          aria-label={t.ariaMainNav}
        >
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative h-16 inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-[#0B1E3D] font-bold'
                    : 'text-[#475569] hover:text-[#0B1E3D]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 left-0 bottom-0 h-[2px] bg-[#6D28D9]" />
                )}
              </button>
            );
          })}
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className={`relative h-16 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                view === 'admin'
                  ? 'text-[#6D28D9] font-bold'
                  : 'text-[#475569] hover:text-[#6D28D9]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{t.navAdmin}</span>
              {view === 'admin' && (
                <span className="absolute right-0 left-0 bottom-0 h-[2px] bg-[#6D28D9]" />
              )}
            </button>
          )}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label={t.navSettings}
            className={`hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer ${
              view === 'settings'
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
                : 'bg-white border-[#E6EAF0] text-[#475569] hover:text-[#0B1E3D]'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('account')}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0B1E3D] text-white text-xs md:text-sm font-medium hover:bg-[#132B52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserCircle2 className="w-4 h-4" />
            <span>{t.navAccount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
