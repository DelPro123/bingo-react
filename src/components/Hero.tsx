import { CheckCircle2, Download, Search } from 'lucide-react';
import { AFFILIATE_APK_URL } from '../data/slots';

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-radial py-11 sm:py-[76px] sm:pb-[84px]"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <h1 className="text-[clamp(2rem,4.6vw,3.1rem)]">
            Every Slot Game inside the Bingo 101 App
          </h1>
          <p className="mt-4.5 mb-3 max-w-[560px] text-[17px]">
            Browse the slot games available in the Bingo 101 app. From Lucky
            Gems 500 to Power of the Kraken, Bingo 101 brings together the most
            popular slots in one place. Find a game you like before you
            download. Already playing? See what’s new this month.
          </p>
          <p className="mb-6 text-[13px] text-[var(--muted)]">
            160+ games · Uonoplay · Latest Game Update November 2026
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)] sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Bingo 101</span>
            </a>
            <a
              href="#games"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E6B38] px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0B4F2B] sm:w-auto"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Browse all slots</span>
            </a>
            <a
              href="#get-app"
              className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
            >
              See install guide →
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative grid gap-4.5 pr-1.5 pb-1.5 lg:block lg:min-h-[300px] lg:p-0"
        >
          <div className="shadow-gold-offset w-full rounded-[10px] border border-[var(--ink)] bg-[var(--card)] p-5 lg:absolute lg:top-0 lg:left-0 lg:w-[88%] lg:-rotate-2">
            <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
              Find your game
            </h3>
            <div className="my-1.5 flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>Search by name or type</span>
            </div>
            <div className="my-1.5 flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>Filter by theme or provider</span>
            </div>
            <div className="my-1.5 flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>Read details before you download</span>
            </div>
          </div>

          <div className="shadow-gold-offset w-full rounded-[10px] border border-[var(--ink)] bg-[var(--card)] p-5 lg:absolute lg:top-[124px] lg:right-0 lg:w-[88%] lg:rotate-2">
            <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
              Returning player?
            </h3>
            <div className="my-1.5 flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>See what’s new this month</span>
            </div>
            <div className="my-1.5 flex items-center gap-2.5 text-sm">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>Check the free spins steps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
