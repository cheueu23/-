
import React, { useState, useEffect } from 'react';
import { UserState, GameChoice } from './types';
import { DEFAULT_SKINS } from './constants';
import MainMenu from './components/MainMenu';
import GameView from './components/GameView';
import ShopView from './components/ShopView';
import BlacksmithView from './components/BlacksmithView';
import MyInfoView from './components/MyInfoView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'main' | 'game' | 'shop' | 'blacksmith' | 'myinfo'>('main');
  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('mukjjippa_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure stats object exists for legacy users
      if (!parsed.stats) {
        parsed.stats = { totalGames: 0, totalWins: 0, totalLosses: 0, totalTokensEarned: 10 };
      }
      return parsed;
    }
    return {
      tokens: 10, // 기본 토큰 10개
      ownedSkinIds: DEFAULT_SKINS.map(s => s.id),
      equippedSkins: {
        [GameChoice.MUK]: 'default-muk',
        [GameChoice.JJI]: 'default-jji',
        [GameChoice.PPA]: 'default-ppa',
      },
      enhancements: {},
      stats: {
        totalGames: 0,
        totalWins: 0,
        totalLosses: 0,
        totalTokensEarned: 10,
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('mukjjippa_user', JSON.stringify(user));
  }, [user]);

  const recordMatchResult = (won: boolean, multiplier: number) => {
    const amount = 1 * multiplier;
    setUser(prev => {
      const newTokenCount = won ? prev.tokens + amount : Math.max(0, prev.tokens - amount);
      return {
        ...prev,
        tokens: newTokenCount,
        stats: {
          ...prev.stats,
          totalGames: prev.stats.totalGames + 1,
          totalWins: prev.stats.totalWins + (won ? 1 : 0),
          totalLosses: prev.stats.totalLosses + (won ? 0 : 1),
          totalTokensEarned: prev.stats.totalTokensEarned + (won ? amount : 0),
        }
      };
    });
  };

  const spendTokens = (amount: number) => {
    if (user.tokens < amount) return false;
    setUser(prev => ({ ...prev, tokens: prev.tokens - amount }));
    return true;
  };

  const buySkin = (skinId: string, price: number) => {
    if (user.ownedSkinIds.includes(skinId)) return;
    if (spendTokens(price)) {
      setUser(prev => ({
        ...prev,
        ownedSkinIds: [...prev.ownedSkinIds, skinId],
      }));
    }
  };

  const equipSkin = (type: GameChoice, skinId: string) => {
    setUser(prev => ({
      ...prev,
      equippedSkins: { ...prev.equippedSkins, [type]: skinId },
    }));
  };

  const setEnhancement = (skinId: string, level: number) => {
    setUser(prev => ({
      ...prev,
      enhancements: { ...prev.enhancements, [skinId]: Math.max(0, level) },
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'main':
        return <MainMenu onNavigate={setActiveTab} tokens={user.tokens} />;
      case 'game':
        return <GameView user={user} onGameEnd={recordMatchResult} onBack={() => setActiveTab('main')} />;
      case 'shop':
        return <ShopView user={user} onBuy={buySkin} onBack={() => setActiveTab('main')} />;
      case 'blacksmith':
        return <BlacksmithView user={user} onEnhance={setEnhancement} spendToken={() => spendTokens(1)} onBack={() => setActiveTab('main')} />;
      case 'myinfo':
        return <MyInfoView user={user} onEquip={equipSkin} onBack={() => setActiveTab('main')} />;
      default:
        return <MainMenu onNavigate={setActiveTab} tokens={user.tokens} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-900 shadow-2xl overflow-hidden flex flex-col border-x border-slate-800">
      <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
        <h1 className="text-xl font-bold text-yellow-500">묵찌빠 온라인</h1>
        <div className="bg-slate-900 px-3 py-1 rounded-full border border-yellow-600 flex items-center gap-2">
          <span className="text-yellow-400 font-bold">💎 {user.tokens}</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>

      <nav className="bg-slate-800 border-t border-slate-700 grid grid-cols-5 h-16">
        <NavButton active={activeTab === 'main'} onClick={() => setActiveTab('main')} label="메인" icon="🏠" />
        <NavButton active={activeTab === 'game'} onClick={() => setActiveTab('game')} label="대전" icon="⚔️" />
        <NavButton active={activeTab === 'shop'} onClick={() => setActiveTab('shop')} label="상점" icon="🛒" />
        <NavButton active={activeTab === 'blacksmith'} onClick={() => setActiveTab('blacksmith')} label="대장간" icon="⚒️" />
        <NavButton active={activeTab === 'myinfo'} onClick={() => setActiveTab('myinfo')} label="정보" icon="👤" />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: string }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center transition-colors ${active ? 'text-yellow-500' : 'text-slate-400 hover:text-slate-200'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="text-xs mt-1">{label}</span>
  </button>
);

export default App;
