import { useEffect } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { useCollectionStore } from '@/stores/collectionStore';
import MainMenu from '@/pages/MainMenu';
import AuthScreen from '@/pages/AuthScreen';
import BattleScreen from '@/pages/BattleScreen';
import DeckBuilder from '@/pages/DeckBuilder';
import Collection from '@/pages/Collection';
import Shop from '@/pages/Shop';
import Leaderboard from '@/pages/Leaderboard';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';
import HowToPlay from '@/pages/HowToPlay';
import Campaign from '@/pages/Campaign';
import Achievements from '@/pages/Achievements';

function App() {
  const currentScreen = useGameStore((s) => s.currentScreen);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const loadCollection = useCollectionStore((s) => s.loadFromStorage);

  useEffect(() => {
    // Try to restore session
    const saved = localStorage.getItem('legendswar_current');
    if (saved) {
      try {
        const user = JSON.parse(saved);
        useAuthStore.setState({ user, isAuthenticated: true });
      } catch {
        // ignore
      }
    }
    loadCollection();
  }, [loadCollection]);

  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  switch (currentScreen) {
    case 'main_menu':
      return <MainMenu />;
    case 'play_menu':
      return <Campaign />;
    case 'campaign':
      return <Campaign />;
    case 'battle':
      return <BattleScreen />;
    case 'deck_builder':
      return <DeckBuilder />;
    case 'collection':
      return <Collection />;
    case 'shop':
      return <Shop />;
    case 'leaderboard':
      return <Leaderboard />;
    case 'profile':
      return <Profile />;
    case 'settings':
      return <Settings />;
    case 'how_to_play':
      return <HowToPlay />;
    case 'achievements':
      return <Achievements />;
    default:
      return <MainMenu />;
  }
}

export default App;
