import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { navigate, t } = useApp();
  return (
    <footer className="border-t border-[#E6EAF0] bg-[#F6F8FB] pb-20 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <BrandLogo size="sm" />
          <p className="text-xs text-[#64748B] tabular-nums">
            {t.homeTitle} · {t.homeCoverage}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs md:text-sm text-[#475569]">
          <button
            type="button"
            onClick={() => navigate('services')}
            className="hover:text-[#0B1E3D] cursor-pointer"
          >
            {t.homeSearchBtn}
          </button>
          <button
            type="button"
            onClick={() => navigate('providers')}
            className="hover:text-[#0B1E3D] cursor-pointer"
          >
            {t.navProviders}
          </button>
          <button
            type="button"
            onClick={() => navigate('governorates')}
            className="hover:text-[#0B1E3D] cursor-pointer"
          >
            {t.navGovernorates}
          </button>
          <button
            type="button"
            onClick={() => navigate('account')}
            className="hover:text-[#0B1E3D] cursor-pointer"
          >
            {t.navAccount}
          </button>
        </div>
      </div>
    </footer>
  );
}
