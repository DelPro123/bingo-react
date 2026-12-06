import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { AFFILIATE_APK_URL } from '../data/slots';

const NAV_LINKS = [
  { href: '#games', label: 'Games' },
  { href: '#uono-play', label: 'Uono Play' },
  { href: '#types', label: 'Types' },
  { href: '#terms', label: 'Terms' },
  { href: '#free-spins', label: 'Free spins' },
  { href: '#get-app', label: 'Get the app' },
  { href: '#faq', label: 'FAQ' },
  { href: '#editorial', label: 'Editorial' },
  { href: '#responsible', label: 'Responsible gaming' },
];

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto flex min-h-[60px] max-w-[1120px] items-center justify-between gap-2.5 px-4 py-2 sm:px-5">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 font-serif text-[1.05rem] font-bold text-[var(--ink)] no-underline sm:text-[1.15rem]"
          >
            <img
              src="/images/logo.png"
              alt=""
              width={32}
              height={32}
              className="block h-7.5 w-7.5 rounded-lg sm:h-8 sm:w-8"
            />
            <span>Bingo 101 Slot</span>
          </a>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href="#games"
              className="hidden items-center gap-2 rounded-lg bg-[#0E6B38] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0B4F2B] md:inline-flex"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Browse all slots</span>
            </a>
            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--gold)] px-3 py-2 text-xs font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Download Bingo 101</span>
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="hidden h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors hover:border-[var(--green)] md:inline-flex"
            >
              {isDark ? (
                <Sun className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Moon className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors hover:border-[var(--green)] hover:text-[var(--green)] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Jump to section"
          className="hidden border-t border-[var(--line)] md:block"
        >
          <div className="mx-auto flex h-11 max-w-[1120px] items-center justify-between gap-4 px-5 whitespace-nowrap">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-[13.5px] font-medium text-[var(--body)] no-underline transition-colors hover:text-[var(--green)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-[#073A1F]/65 backdrop-blur-[2px]"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 flex w-[min(320px,85vw)] flex-col border-l border-[var(--line)] bg-[var(--bg)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4.5 py-3.5">
                <span className="font-serif text-base font-bold text-[var(--ink)]">
                  Menu
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={
                      isDark ? 'Switch to light mode' : 'Switch to dark mode'
                    }
                    className="inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--card)] px-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sage)]"
                  >
                    {isDark ? (
                      <>
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink)] transition-colors hover:bg-[var(--sage)]"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-3 py-3"
              >
                <ul className="m-0 grid list-none gap-1 p-0">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg px-3.5 py-2.5 text-[15px] font-medium text-[var(--ink)] no-underline transition-colors hover:bg-[var(--sage)] hover:text-[var(--green)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="grid gap-2.5 border-t border-[var(--line)] p-4">
                <a
                  href="#games"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E6B38] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0B4F2B]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Browse all slots</span>
                </a>
                <a
                  href={AFFILIATE_APK_URL}
                  rel="nofollow sponsored noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-4 py-2.5 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Bingo 101</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
