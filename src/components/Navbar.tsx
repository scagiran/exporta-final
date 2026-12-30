import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (hash: string) => void;
}

const NAV_LINKS = [
  { href: '#sistem', label: 'Sistem' },
  { href: '#neler', label: 'İşlevler' },
  { href: '#vaka', label: 'Örnekler' },
  { href: '#analiz', label: 'Satış analizi' },
  { href: '#ucret', label: 'Ücret' },
];

export function BrandWordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="relative inline-flex flex-col items-start leading-none select-none pt-2">
      <svg
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[11px] overflow-visible pointer-events-none"
        viewBox="0 0 84 14"
        fill="none"
      >
        <path
          d="M 4 11 Q 42 -1 79 9"
          stroke={dark ? '#0A7368' : '#2DD4BF'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="79" cy="9" r="2.2" fill={dark ? '#0A7368' : '#2DD4BF'} />
      </svg>
      <span
        className={`font-display text-[1.4rem] font-extrabold tracking-[-0.03em] whitespace-nowrap ${
          dark ? 'text-[#0A1A2B]' : 'text-white'
        }`}
      >
        Ex<span className={dark ? 'text-[#0A7368]' : 'text-[#2DD4BF]'}>Porta</span>
      </span>
    </span>
  );
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('hero-stage');
      if (heroEl) {
        setSolid(heroEl.getBoundingClientRect().bottom <= 72);
      } else {
        setSolid(window.scrollY > 40);
      }

      const ids = NAV_LINKS.map((l) => l.href.slice(1));
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        solid || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#DCE4EB] text-[#0A1A2B] shadow-[0_1px_12px_rgba(10,26,43,0.06)]'
          : 'bg-[#0F2438]/40 backdrop-blur-[2px] border-b border-white/10 text-white'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
          aria-label="ExPorta ana sayfa"
        >
          <BrandWordmark dark={solid || mobileOpen} />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[0.9375rem] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  solid
                    ? isActive
                      ? 'text-[#0A7368]'
                      : 'text-[#3C5064] hover:text-[#0A1A2B]'
                    : isActive
                      ? 'text-[#2DD4BF]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full transition-opacity duration-150 ${
                    solid ? 'bg-[#0A7368]' : 'bg-[#2DD4BF]'
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#iletisim"
            onClick={(e) => handleLink(e, '#iletisim')}
            className={`hidden sm:inline-flex items-center justify-center rounded-md px-5 py-2.5 text-[0.875rem] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
              solid || mobileOpen
                ? 'bg-[#0A7368] text-white hover:bg-[#085A51]'
                : 'bg-[#0D8A7C] text-white hover:bg-[#0A7368] shadow-[0_1px_2px_rgba(0,0,0,0.2)]'
            }`}
          >
            Ön görüşme isteyin
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md transition-colors ${
              solid || mobileOpen
                ? 'text-[#0A1A2B] hover:bg-[#F1F5F9]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE4EB] bg-white px-5 pb-6 pt-3 shadow-lg">
          <nav className="flex flex-col divide-y divide-[#E7ECF1]" aria-label="Mobil menü">
            {[
              { href: '#hakkimizda', label: 'Hakkımızda' },
              ...NAV_LINKS,
              { href: '#sss', label: 'Sık sorulan sorular' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="flex min-h-[48px] items-center justify-between text-[1rem] font-semibold text-[#0A1A2B] hover:text-[#0A7368]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <a
            href="#iletisim"
            onClick={(e) => handleLink(e, '#iletisim')}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0A7368] px-5 text-[0.95rem] font-semibold text-white hover:bg-[#085A51]"
          >
            Ön görüşme isteyin
          </a>
        </div>
      )}
    </header>
  );
}
