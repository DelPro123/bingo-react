import { Download, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  AFFILIATE_APK_URL,
  BEST_FOR_BY_TYPE,
  type SlotGame,
} from '../data/slots';

interface GameModalProps {
  game: SlotGame | null;
  onClose: () => void;
}

export function GameModal({ game, onClose }: GameModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (game) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [game]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="dt"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="shadow-gold-dialog m-auto w-[calc(100%-32px)] max-w-[640px] rounded-xl border border-[var(--ink)] bg-[var(--card)] p-0 text-[var(--body)]"
    >
      {game && (
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="dt"
                className="font-serif text-[1.5rem] font-bold text-[var(--ink)]"
              >
                {game.name}
              </h2>
              <p className="mt-1 mb-0 text-sm text-[var(--muted)]">
                {game.provider || game.type}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="cursor-pointer rounded-md p-1 text-[var(--ink)] transition-colors hover:bg-[var(--sage)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <dl className="my-4 grid grid-cols-1 gap-x-3.5 gap-y-0.5 text-sm sm:grid-cols-[130px_1fr] sm:gap-y-2">
            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Type
            </dt>
            <dd className="m-0">{game.type}</dd>

            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Volatility
            </dt>
            <dd className="m-0">{game.volatility}</dd>

            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Cashback Win
            </dt>
            <dd className="m-0 font-semibold text-[var(--green)]">
              {game.cashbackWin}
            </dd>

            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Specs
            </dt>
            <dd className="m-0">{game.specs}</dd>

            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Features
            </dt>
            <dd className="m-0">
              {game.features.join(', ')} (see{' '}
              <a
                href="#terms"
                onClick={onClose}
                className="font-semibold text-[var(--green)] underline underline-offset-3"
              >
                terms guide
              </a>
              )
            </dd>

            <dt className="mt-2 font-semibold text-[var(--ink)] sm:mt-0">
              Best for
            </dt>
            <dd className="m-0">{BEST_FOR_BY_TYPE[game.type]}</dd>
          </dl>

          <p className="mb-5">{game.overview}</p>

          <div className="flex flex-wrap items-center gap-4.5">
            <a
              href={AFFILIATE_APK_URL}
              rel="nofollow sponsored noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[#141A16] no-underline transition-colors hover:bg-[var(--gold-d)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Play {game.name} in Bingo 101</span>
            </a>
            <a
              href="#games"
              onClick={onClose}
              className="text-sm font-semibold text-[var(--green)] underline underline-offset-3"
            >
              Back to all games
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
