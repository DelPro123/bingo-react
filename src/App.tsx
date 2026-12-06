import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GameDirectory } from './components/GameDirectory';
import { GameModal } from './components/GameModal';
import { GuideSections } from './components/GuideSections';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  SLOT_GAMES,
  type SlotFilterType,
  type SlotGame,
  type SlotTheme,
  type SortOption,
} from './data/slots';

const THEME_STORAGE_KEY = 'bingo101-theme';

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<SlotTheme>('');
  const [sortBy, setSortBy] = useState<SortOption>('pop');
  const [selectedType, setSelectedType] = useState<SlotFilterType>('All games');
  const [activeGame, setActiveGame] = useState<SlotGame | null>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      return next;
    });
  }, []);

  const openGame = useCallback((game: SlotGame, pushHash = true) => {
    setActiveGame(game);
    if (pushHash && window.location.hash !== `#${game.id}`) {
      window.location.hash = game.id;
    }
  }, []);

  const closeGame = useCallback(() => {
    setActiveGame(null);
    const currentHash = window.location.hash.slice(1);
    if (SLOT_GAMES.some((g) => g.id === currentHash)) {
      window.history.replaceState(null, '', '#games');
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.slice(1);
      const matched = SLOT_GAMES.find((g) => g.id === id);
      if (matched) {
        setActiveGame(matched);
      } else {
        setActiveGame(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      setShowMobileBar(!entries[0].isIntersecting);
    });
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--body)]">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="top">
        <Hero />

        <GameDirectory
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedTheme={selectedTheme}
          onThemeChange={setSelectedTheme}
          sortBy={sortBy}
          onSortChange={setSortBy}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          onSelectGame={(game) => openGame(game, true)}
        />

        <GuideSections onSelectType={setSelectedType} />
      </main>

      <Footer showMobileBar={showMobileBar} />

      <GameModal game={activeGame} onClose={closeGame} />
    </div>
  );
}
