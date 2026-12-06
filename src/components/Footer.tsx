import { Download, Search } from 'lucide-react';
import { AFFILIATE_APK_URL } from '../data/slots';

interface FooterProps {
  showMobileBar: boolean;
}

export function Footer({ showMobileBar }: FooterProps) {
  return (
    <>
      <footer className="bg-[var(--forest)] pt-12 text-sm text-[#b9d3c3]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-5.5 px-5 pb-9 md:grid-cols-2 md:gap-8">
          <div>
            <a
              href="#top"
              className="flex items-center gap-2 font-serif text-[1.15rem] font-bold text-white no-underline"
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
            <p className="mt-3 max-w-[340px]">
              Independent slot information for the Bingo 101 app.
            </p>
          </div>

          <div>
            <h3 className="mb-2.5 text-base font-semibold text-white">
              Play responsibly
            </h3>
            <p className="mb-0">
              18+ only. Real-money gaming involves financial risk and is
              restricted in some states.
            </p>
          </div>
        </div>

        <div className="bg-[var(--deep)] py-4.5 pb-[76px] text-[12.5px] md:pb-4.5">
          <div className="mx-auto max-w-[1120px] px-5">
            © 2026 bingo101-slot.com. Last updated: December 6, 2026.
          </div>
        </div>
      </footer>

      {showMobileBar && (
        <div className="fixed right-0 bottom-0 left-0 z-30 flex gap-2.5 border-t border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 md:hidden">
          <a
            href="#games"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0E6B38] px-3 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#0B4F2B]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Browse slots</span>
          </a>
          <a
            href={AFFILIATE_APK_URL}
            rel="nofollow sponsored noopener"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--gold)] px-3 py-2.5 text-sm font-semibold text-[#141A16] no-underline hover:bg-[var(--gold-d)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK</span>
          </a>
        </div>
      )}
    </>
  );
}
