import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { 
  ArrowLeft, Volume2, VolumeX, Music, Gauge, Eye, 
  RotateCcw, AlertTriangle, LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Settings() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { settings, updateSettings } = useGameStore();
  const { logout } = useAuthStore();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">SETTINGS</h1>
        <div className="w-20" />
      </div>

      <div className="max-w-lg mx-auto p-6 space-y-6">
        {/* Audio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-5 rounded-xl"
        >
          <h2 className="text-lg font-bold text-yellow-400 mb-4 flex items-center gap-2">
            <Volume2 className="w-5 h-5" /> Audio
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-gray-400" />
                <span className="text-sm">Sound Effects</span>
              </div>
              <Switch 
                checked={settings.soundEnabled}
                onCheckedChange={(v) => updateSettings({ soundEnabled: v })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Music className="w-4 h-4 text-gray-400" />
                <span className="text-sm">Music</span>
              </div>
              <Switch 
                checked={settings.musicEnabled}
                onCheckedChange={(v) => updateSettings({ musicEnabled: v })}
              />
            </div>
          </div>
        </motion.div>

        {/* Gameplay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-5 rounded-xl"
        >
          <h2 className="text-lg font-bold text-yellow-400 mb-4 flex items-center gap-2">
            <Gauge className="w-5 h-5" /> Gameplay
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Gauge className="w-4 h-4 text-gray-400" />
                <span className="text-sm">Animation Speed</span>
              </div>
              <select 
                value={settings.animationSpeed}
                onChange={(e) => updateSettings({ animationSpeed: e.target.value as 'slow' | 'normal' | 'fast' })}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
              >
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-4 h-4 text-gray-400" />
                <span className="text-sm">Show Combat Log</span>
              </div>
              <Switch 
                checked={settings.showCombatLog}
                onCheckedChange={(v) => updateSettings({ showCombatLog: v })}
              />
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-5 rounded-xl border-red-500/20"
        >
          <h2 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Danger Zone
          </h2>
          
          <div className="space-y-3">
            <button 
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
            >
              <RotateCcw className="w-4 h-4" /> Reset All Progress
            </button>
          </div>
        </motion.div>
      </div>

      {/* Reset Confirm Dialog */}
      <Dialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <DialogContent className="bg-[#1a1a2e] border-red-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Reset All Progress?
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-400 text-sm mb-4">This will delete all your cards, decks, and progress. This action cannot be undone!</p>
          <div className="flex gap-2">
            <Button onClick={handleReset} className="flex-1 bg-red-500 hover:bg-red-600 text-white">
              Yes, Reset Everything
            </Button>
            <Button onClick={() => setShowResetConfirm(false)} className="flex-1 btn-secondary-game">
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
