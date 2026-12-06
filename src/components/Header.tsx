import { Download, Search } from 'lucide-react';
import { AFFILIATE_APK_URL } from '../data/slots';

const NAV_LINKS = [
  { href: '#games', label: 'Games' },
  { href: '#types', label: 'Types' },
  { href: '#terms', label: 'Terms' },
  { href: '#free-spins', label: 'Free spins' },
  { href: '#get-app', label: 'Get the app' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex h-15 max-w-[1120px] items-center justify-between gap-3 px-5">
        <a
          href="#top"
          className="flex items-center gap-2 font-serif text-[1.15rem] font-bold text-[var(--ink)] no-underline"
        >
          <img
            src="/images/logo.png"
            alt=""
            width={32}
            height={32}
            className="block h-8 w-8 rounded-lg"
          />
          <span>Bingo 101 Slot</span>
        </a>

        <div className="flex items-center gap-2.5">
          <a
            href="#games"
            className="hidden items-center gap-2 rounded-lg bg-[#0E6B38] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0B4F2B] sm:inline-flex"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Browse all slots</span>
          </a>
          <a
            href={AFFILIATE_APK_URL}
            rel="nofollow sponsored noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--gold)] px-4 py-2.5 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Bingo 101</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Jump to section"
        className="border-t border-[var(--line)]"
      >
        <div className="mx-auto flex h-11 max-w-[1120px] items-center gap-5.5 overflow-x-auto px-5 whitespace-nowrap">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[var(--body)] no-underline transition-colors hover:text-[var(--green)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
