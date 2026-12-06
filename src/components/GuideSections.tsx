import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  CreditCard,
  Drama,
  Download,
  FileText,
  Film,
  Gift,
  HardDrive,
  Hash,
  MapPin,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trophy,
  UserCheck,
} from 'lucide-react';
import {
  AFFILIATE_APK_URL,
  FAQ_ITEMS,
  FREE_SPINS_STEPS,
  INSTALL_STEPS,
  SLOT_TERMS,
  type SlotFilterType,
} from '../data/slots';

interface GuideSectionsProps {
  onSelectType: (type: SlotFilterType) => void;
}

export function GuideSections({ onSelectType }: GuideSectionsProps) {
  return (
    <>
      {/* Slot Types */}
      <section id="types" className="py-12 sm:py-[68px]">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="mb-6 max-w-[700px] sm:mb-[30px]">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Types
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.1rem)]">
              Types of Slot Games in Bingo 101
            </h2>
            <p className="mt-3">
              Online slots are the digital version of the classic casino slot
              machine. You spin reels with symbols on them and win when matching
              symbols line up on a payline. Here are the main types you’ll find
              in the Bingo 101 app.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--green)] bg-[var(--card)] p-5.5">
              <div className="mb-3 grid h-10.5 w-10.5 place-items-center rounded-[10px] bg-[var(--mint)] text-[var(--green)]">
                <Hash className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
                Classic Slots
              </h3>
              <p className="mb-3 text-sm">
                Usually 3 reels, a few paylines and familiar symbols like
                fruits, bars and 7s. Rounds are quick and easy to learn.
              </p>
              <p className="mb-3 text-sm">
                <strong className="text-[var(--ink)]">Good for:</strong> new
                players who like simple, fast play.
              </p>
              <a
                href="#games"
                onClick={() => onSelectType('Classic')}
                className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
              >
                See all classic slots →
              </a>
            </article>

            <article className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--gold)] bg-[var(--card)] p-5.5">
              <div className="mb-3 grid h-10.5 w-10.5 place-items-center rounded-[10px] bg-[var(--cream)] text-[#8a6a00] dark:text-[var(--gold)]">
                <Film className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
                Video Slots
              </h3>
              <p className="mb-3 text-sm">
                5 or more reels, more ways to win, animations and bonus features
                such as free spins and multipliers.
              </p>
              <p className="mb-3 text-sm">
                <strong className="text-[var(--ink)]">Good for:</strong> players
                who want themes, stories and bonus features.
              </p>
              <a
                href="#games"
                onClick={() => onSelectType('Video slots')}
                className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
              >
                See all video slots →
              </a>
            </article>

            <article className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--green)] bg-[var(--card)] p-5.5">
              <div className="mb-3 grid h-10.5 w-10.5 place-items-center rounded-[10px] bg-[var(--mint)] text-[var(--green)]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
                Jackpot Slots
              </h3>
              <p className="mb-3 text-sm">
                A top prize much larger than regular wins, either a fixed amount
                or a progressive pool that grows with every bet.
              </p>
              <p className="mb-3 text-sm">
                <strong className="text-[var(--ink)]">Good for:</strong> players
                chasing one big prize.
              </p>
              <a
                href="#games"
                onClick={() => onSelectType('Jackpot')}
                className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
              >
                See all jackpot slots →
              </a>
            </article>

            <article className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--gold)] bg-[var(--card)] p-5.5">
              <div className="mb-3 grid h-10.5 w-10.5 place-items-center rounded-[10px] bg-[var(--cream)] text-[#8a6a00] dark:text-[var(--gold)]">
                <Drama className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-[var(--ink)]">
                Themed Slots
              </h3>
              <p className="mb-3 text-sm">
                Built around a story or culture, from Indian festivals and
                mythology to ancient worlds and Hollywood glamour.
              </p>
              <p className="mb-3 text-sm">
                <strong className="text-[var(--ink)]">Good for:</strong> players
                who choose a game by its look and story.
              </p>
              <a
                href="#games"
                onClick={() => onSelectType('Themed')}
                className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
              >
                See all themed slots →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Terms Guide */}
      <section id="terms" className="bg-[var(--sage)] py-12 sm:py-[68px]">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="mb-6 max-w-[700px] sm:mb-[30px]">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Terms guide
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.1rem)]">
              Guide on Slot Game Terms and Features
            </h2>
          </div>

          <div className="max-w-[780px] border-t-3 border-t-[var(--gold)]">
            {SLOT_TERMS.map((term) => (
              <details
                key={term.id}
                id={term.id}
                className="group border-b border-[var(--line)]"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-semibold text-[var(--ink)]">
                  <span>
                    {term.title}
                    {term.badge && (
                      <span className="ml-2 inline-block rounded-md bg-[var(--cream)] px-2 py-0.5 text-[11px] font-semibold text-[#8a6a00] dark:text-[var(--gold)]">
                        {term.badge}
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-6.5 w-6.5 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[#141A16] transition-transform duration-200 group-open:rotate-45"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </summary>
                <p className="pr-10 pb-4">
                  {term.description}
                  {term.linkText && term.linkHref && (
                    <>
                      {' '}
                      {term.id === 'scatter' && 'See '}
                      <a
                        href={term.linkHref}
                        className="font-semibold text-[var(--green)] underline underline-offset-3"
                      >
                        {term.linkText}
                      </a>
                      {term.id === 'scatter' ? ' for how those work.' : '.'}
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-6">
            <a
              href="#games"
              className="font-semibold text-[var(--green)] underline underline-offset-3"
            >
              Ready to pick a game? Back to the game directory →
            </a>
          </p>
        </div>
      </section>

      {/* Free Spins */}
      <section id="free-spins" className="py-12 sm:py-[68px]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-start gap-8 px-5 lg:grid-cols-2 lg:gap-11">
          <div className="min-w-0">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Free spins
            </span>
            <h2 className="mb-4 text-[clamp(1.5rem,3vw,2.1rem)]">
              Free Spins in Bingo 101: What They Are and How to Get Them
            </h2>
            <p className="mb-4">
              Bingo 101 offers daily free spins for players. When you get free
              spins, you can play a slot a certain number of times without
              placing a new bet each time.
            </p>

            <div className="my-4.5 grid gap-3.5">
              <div className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--green)] bg-[var(--card)] p-5">
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  Promotion or bonus
                </h3>
                <p className="mt-1.5 mb-0 text-sm">
                  The platform gives you free spins as a welcome bonus or a
                  special reward.
                </p>
              </div>
              <div className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--gold)] bg-[var(--card)] p-5">
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  In-game bonus
                </h3>
                <p className="mt-1.5 mb-0 text-sm">
                  Activated while playing, often by scatter symbols. In some
                  rounds you pick an icon to reveal a prize, from 3 to 35 or
                  more spins, or cash.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#e6d598] bg-[var(--cream)] px-4 py-3 text-sm text-[var(--ink)] dark:border-[#4b421a]">
              <strong>Terms to know:</strong> free spin winnings may have
              wagering requirements, game restrictions or a minimum withdrawal
              amount. Read the terms before you claim them.
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="mb-3.5 flex items-center gap-2 text-[1.15rem] font-semibold text-[var(--ink)]">
              <Send
                className="h-5 w-5 text-[var(--green)]"
                aria-hidden="true"
              />
              <span>How to claim your free spins</span>
            </h3>

            <ol className="m-0 grid list-none gap-3 p-0">
              {FREE_SPINS_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-[10px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0E6B38] text-[13px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="mt-5.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)] sm:w-auto"
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
              <span>Get the app to claim your free spins</span>
            </a>
          </div>
        </div>
      </section>

      {/* Get the App */}
      <section id="get-app" className="bg-[var(--sage)] py-12 sm:py-[68px]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-start gap-8 px-5 lg:grid-cols-2 lg:gap-11">
          <div className="min-w-0">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Get the app
            </span>
            <h2 className="mb-3 text-[clamp(1.5rem,3vw,2.1rem)]">
              Ready to Play? Get the Bingo 101 App
            </h2>
            <p className="mb-5">
              Found a slot you like? Install the Bingo 101 app, register with
              your mobile number, and open the same game from the lobby.
            </p>
            <h3 className="mb-3 text-base font-semibold text-[var(--ink)]">
              Install in 5 steps
            </h3>
            <ol className="m-0 grid list-none gap-3 p-0">
              {INSTALL_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-[10px] border border-[var(--line)] bg-[var(--card)] px-4 py-3.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0E6B38] text-[13px] font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    {index === 0 ? (
                      <>
                        Download the app from the{' '}
                        <a
                          href={AFFILIATE_APK_URL}
                          rel="nofollow sponsored noopener"
                          className="font-semibold text-[var(--green)] underline underline-offset-3"
                        >
                          official Bingo 101 link
                        </a>
                        .
                      </>
                    ) : (
                      step
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0">
            <h3 className="mb-3 text-base font-semibold text-[var(--ink)]">
              Requirements
            </h3>
            <div className="shadow-gold-offset overflow-x-auto rounded-[10px] border border-[var(--ink)] bg-[var(--card)]">
              <table className="w-full border-collapse text-sm">
                <tbody>
                  <tr className="border-b border-[var(--line)]">
                    <th
                      scope="row"
                      className="w-[42%] px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Smartphone
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>Device</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">Android 7.0+</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th
                      scope="row"
                      className="px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <HardDrive
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>App size</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">Up to 100 MB</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th
                      scope="row"
                      className="px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <UserCheck
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>Age</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">
                      <span className="inline-block rounded-md bg-[var(--cream)] px-2.5 py-0.5 text-xs font-semibold text-[#8a6a00] dark:text-[var(--gold)]">
                        18+ only
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th
                      scope="row"
                      className="px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowDown
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>Minimum deposit</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">₹10</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th
                      scope="row"
                      className="px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ArrowUp
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>Minimum withdrawal</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">₹100</td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <CreditCard
                          className="h-4 w-4 text-[var(--green)]"
                          aria-hidden="true"
                        />
                        <span>Payment methods</span>
                      </span>
                    </th>
                    <td className="px-4.5 py-2.5">
                      UPI, Paytm, PhonePe, bank transfer
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="my-4.5 flex items-start gap-2.5 rounded-lg border border-[#e6d598] bg-[var(--cream)] px-4 py-3 text-sm text-[var(--ink)] dark:border-[#4b421a]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6a00] dark:text-[var(--gold)]"
                aria-hidden="true"
              />
              <span>
                <strong>Safety note:</strong> download only from the official
                Bingo 101 link on this page. Copies on other sites may be
                modified.
              </span>
            </div>

            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)] sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Bingo 101</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 sm:py-[68px]">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="mb-6 max-w-[700px] sm:mb-[30px]">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              FAQ
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.1rem)]">
              Bingo 101 Slots FAQ
            </h2>
          </div>

          <div className="max-w-[780px] border-t-3 border-t-[var(--gold)]">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[var(--line)]"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-semibold text-[var(--ink)]">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="grid h-6.5 w-6.5 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[#141A16] transition-transform duration-200 group-open:rotate-45"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </summary>
                <p className="pr-10 pb-4">
                  {item.answer}
                  {item.linkText && item.linkHref && (
                    <>
                      {' '}
                      <a
                        href={item.linkHref}
                        className="font-semibold text-[var(--green)] underline underline-offset-3"
                      >
                        {item.linkText}
                      </a>{' '}
                      above.
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-6">
            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)] sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Bingo 101</span>
            </a>
          </div>
        </div>
      </section>

      {/* Editorial Process & Responsible Gaming */}
      <section id="editorial" className="bg-[var(--sage)] py-12 sm:py-[68px]">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-start gap-8 px-5 lg:grid-cols-2 lg:gap-11">
          <div className="min-w-0">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Editorial process
            </span>
            <h2 className="mb-3.5 text-[clamp(1.5rem,3vw,2.1rem)]">
              About Our Editorial Process
            </h2>
            <p className="mb-4.5">
              This website is created and maintained by the Bingo 101 in-house
              editorial team. Our job is to give you accurate, reliable and
              up-to-date information about every slot game available in the
              Bingo 101 app. Last updated: December 6, 2026.
            </p>
            <h3 className="mb-2.5 text-base font-semibold text-[var(--ink)]">
              How we keep our information accurate
            </h3>

            <div className="space-y-3">
              <div className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--green)] bg-[var(--card)] p-4.5">
                <div className="flex gap-3">
                  <CheckCircle2
                    className="mt-1 h-4.5 w-4.5 shrink-0 text-[var(--green)]"
                    aria-hidden="true"
                  />
                  <p className="m-0 text-sm">
                    <strong className="text-[var(--ink)]">
                      We check every game in the app.
                    </strong>{' '}
                    Every slot on this list is confirmed playable inside the
                    Bingo 101 app.
                  </p>
                </div>
              </div>

              <div className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--gold)] bg-[var(--card)] p-4.5">
                <div className="flex gap-3">
                  <FileText
                    className="mt-1 h-4.5 w-4.5 shrink-0 text-[#8a6a00] dark:text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <p className="m-0 text-sm">
                    <strong className="text-[var(--ink)]">
                      We use official game details.
                    </strong>{' '}
                    Mechanics, features and specifications come from the
                    official game providers, not guesswork.
                  </p>
                </div>
              </div>

              <div className="rounded-[10px] border border-[var(--line)] border-t-4 border-t-[var(--green)] bg-[var(--card)] p-4.5">
                <div className="flex gap-3">
                  <RefreshCw
                    className="mt-1 h-4.5 w-4.5 shrink-0 text-[var(--green)]"
                    aria-hidden="true"
                  />
                  <p className="m-0 text-sm">
                    <strong className="text-[var(--ink)]">
                      We keep the catalogue current.
                    </strong>{' '}
                    We update this page whenever a slot is added, removed or
                    changed. See the{' '}
                    <a
                      href="#games"
                      className="font-semibold text-[var(--green)] underline underline-offset-3"
                    >
                      What’s new log
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="responsible" className="min-w-0">
            <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
              Responsible gaming
            </span>
            <h2 className="mb-3.5 text-[clamp(1.5rem,3vw,2.1rem)]">
              Responsible Gaming
            </h2>
            <p className="mb-4">
              Bingo 101 promotes responsible gaming. Never chase losses, treat
              gaming as fun rather than a source of income, and always stay
              within your time and budget limits.
            </p>

            <div className="mb-3 flex items-start gap-2.5 rounded-lg border border-[#e6d598] bg-[var(--cream)] px-4 py-3 text-sm text-[var(--ink)] dark:border-[#4b421a]">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6a00] dark:text-[var(--gold)]"
                aria-hidden="true"
              />
              <span>
                <strong>18+ only:</strong> only players who have reached the
                legal age may play.
              </span>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-[#e6d598] bg-[var(--cream)] px-4 py-3 text-sm text-[var(--ink)] dark:border-[#4b421a]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6a00] dark:text-[var(--gold)]"
                aria-hidden="true"
              />
              <span>
                <strong>Restricted states:</strong> real-money gaming is
                restricted in some Indian states. Check the law in your place
                before you play.
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
