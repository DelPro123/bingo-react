import { ChevronRight, Clock, Search } from 'lucide-react';
import { useMemo } from 'react';
import {
  SLOT_GAMES,
  SLOT_THEMES,
  SLOT_TYPES,
  type SlotFilterType,
  type SlotGame,
  type SlotTheme,
  type SortOption,
  WHATS_NEW_LOG,
} from '../data/slots';

interface GameDirectoryProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTheme: SlotTheme;
  onThemeChange: (value: SlotTheme) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  selectedType: SlotFilterType;
  onTypeChange: (value: SlotFilterType) => void;
  onSelectGame: (game: SlotGame) => void;
}

export function GameDirectory({
  searchQuery,
  onSearchChange,
  selectedTheme,
  onThemeChange,
  sortBy,
  onSortChange,
  selectedType,
  onTypeChange,
  onSelectGame,
}: GameDirectoryProps) {
  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = SLOT_GAMES.filter((game) => {
      const matchesType =
        selectedType === 'All games' || game.type === selectedType;
      const matchesTheme = !selectedTheme || game.theme === selectedTheme;
      const matchesQuery =
        !query || `${game.name} ${game.provider}`.toLowerCase().includes(query);
      return matchesType && matchesTheme && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'az') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'new') {
        return b.dateOrder - a.dateOrder;
      }
      return b.popularity - a.popularity;
    });
  }, [searchQuery, selectedTheme, sortBy, selectedType]);

  const handleClearFilters = () => {
    onSearchChange('');
    onThemeChange('');
    onTypeChange('All games');
    onSortChange('pop');
  };

  return (
    <section id="games" className="bg-[var(--sage)] py-12 sm:py-[68px]">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="mb-6 max-w-[700px] sm:mb-[30px]">
          <span className="mb-2.5 block text-[11px] font-bold tracking-[0.1em] text-[var(--green)] uppercase">
            Game directory
          </span>
          <h2 className="text-[clamp(1.5rem,3vw,2.1rem)]">
            Bingo 101 Slots – Game Directory
          </h2>
          <p className="mt-3">
            From Indian culture, mythology and festivals to ancient
            civilizations, fantasy worlds and Hollywood glamour, there’s a slot
            theme for everyone. Search by name, or filter by type, theme or
            provider.
          </p>
        </div>

        <div className="mb-5.5 grid gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex min-w-[220px] flex-1 items-center gap-2.5 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3.5 focus-within:outline-3 focus-within:outline-[var(--gold)]">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                id="q"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search for a slot game…"
                aria-label="Search for a slot game"
                className="w-full border-0 bg-transparent py-2.5 text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
              />
            </label>

            <select
              id="theme"
              aria-label="Theme"
              value={selectedTheme}
              onChange={(e) => onThemeChange(e.target.value as SlotTheme)}
              className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 py-2.5 text-sm text-[var(--ink)]"
            >
              <option value="">All themes</option>
              {SLOT_THEMES.map((theme) => (
                <option key={theme} value={theme}>
                  {theme}
                </option>
              ))}
            </select>

            <select
              id="sort"
              aria-label="Sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 py-2.5 text-sm text-[var(--ink)]"
            >
              <option value="pop">Popular</option>
              <option value="new">Newest</option>
              <option value="az">A–Z</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="Game type"
            className="flex flex-wrap items-center gap-2.5"
          >
            {SLOT_TYPES.map((typeOption) => {
              const isActive = selectedType === typeOption;
              return (
                <button
                  key={typeOption}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onTypeChange(typeOption)}
                  className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? 'border-[#0E6B38] bg-[#0E6B38] text-white'
                      : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--green)]'
                  }`}
                >
                  {typeOption}
                </button>
              );
            })}
          </div>
        </div>

        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {filteredGames.map((game) => (
              <article
                key={game.id}
                className="flex flex-col overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--card)]"
              >
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#0B4F2B] to-[#0E6B38]">
                  <img
                    src={game.image}
                    alt={`${game.name} game artwork`}
                    width={300}
                    height={300}
                    loading="lazy"
                    className="block h-full w-full object-cover"
                  />
                  {game.badge && (
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-[var(--gold)] px-2.5 py-0.5 text-[11px] font-bold text-[#141A16]">
                      {game.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                  <h3 className="text-base font-semibold text-[var(--ink)]">
                    {game.name}
                  </h3>
                  {game.provider && (
                    <small className="text-xs text-[var(--muted)]">
                      {game.provider}
                    </small>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {game.features.map((feature) => (
                      <span
                        key={feature}
                        className="inline-block rounded-md bg-[var(--mint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--green)]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectGame(game)}
                    className="mt-auto inline-flex cursor-pointer items-center gap-0.5 self-start pt-2 text-[13px] font-semibold text-[var(--green)] hover:underline"
                  >
                    <span>View details</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[10px] border border-dashed border-[var(--line)] bg-[var(--card)] p-7 text-center">
            <p className="mb-3">
              No slot matches your search. Clear the filters or try another name.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="cursor-pointer rounded-lg bg-[#0E6B38] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B4F2B]"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="shadow-gold-offset mt-8.5 overflow-x-auto rounded-[10px] border border-[var(--ink)] bg-[var(--card)]">
          <h3 className="flex items-center gap-2 px-4.5 pt-4 pb-1.5 text-base font-semibold text-[var(--ink)]">
            <Clock className="h-4 w-4 text-[var(--green)]" aria-hidden="true" />
            <span>What’s new</span>
          </h3>
          <table className="w-full border-collapse text-[13px] sm:text-sm">
            <tbody>
              {WHATS_NEW_LOG.map((row, idx) => (
                <tr
                  key={`${row.date}-${row.entry}`}
                  className={
                    idx < WHATS_NEW_LOG.length - 1
                      ? 'border-b border-[var(--line)]'
                      : ''
                  }
                >
                  <th
                    scope="row"
                    className="w-[36%] px-4.5 py-2.5 text-left font-semibold text-[var(--ink)]"
                  >
                    {row.date}
                  </th>
                  <td className="px-4.5 py-2.5 text-left">{row.entry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
