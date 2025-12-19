
import React, { useState } from 'react';
import { UserState } from '../types';
import { ALL_SKINS, getSuccessRate, getFailPenalty } from '../constants';

interface Props {
  user: UserState;
  onEnhance: (skinId: string, level: number) => void;
  spendToken: () => boolean;
  onBack: () => void;
}

const BlacksmithView: React.FC<Props> = ({ user, onEnhance, spendToken, onBack }) => {
  const [selectedSkinId, setSelectedSkinId] = useState<string>(user.ownedSkinIds[0] || '');
  const [lastResult, setLastResult] = useState<{ success: boolean; msg: string } | null>(null);
  const [animating, setAnimating] = useState(false);

  const selectedSkin = ALL_SKINS.find(s => s.id === selectedSkinId);
  const currentLevel = user.enhancements[selectedSkinId] || 0;
  const successRate = getSuccessRate(currentLevel);
  const penalty = getFailPenalty(currentLevel);

  const handleEnhance = () => {
    if (animating) return;
    if (user.tokens < 1) {
      alert('토큰이 부족합니다!');
      return;
    }

    setAnimating(true);
    setLastResult(null);

    // Simulation delay
    setTimeout(() => {
      if (spendToken()) {
        const roll = Math.random() * 100;
        if (roll <= successRate) {
          // Success
          onEnhance(selectedSkinId, currentLevel + 1);
          setLastResult({ success: true, msg: `강화 성공! (+${currentLevel + 1})` });
        } else {
          // Failure
          const penaltyRoll = Math.random() * 100;
          let newLevel = currentLevel;
          let penaltyMsg = '';

          if (penaltyRoll <= penalty.dropChance) {
            newLevel = Math.max(0, currentLevel - penalty.dropAmount);
            penaltyMsg = ` 등급이 ${penalty.dropAmount}강 하락했습니다...`;
          }
          
          onEnhance(selectedSkinId, newLevel);
          setLastResult({ success: false, msg: `강화 실패.${penaltyMsg}` });
        }
      }
      setAnimating(false);
    }, 1200);
  };

  return (
    <div className="p-4 flex flex-col h-full bg-slate-900 overflow-hidden">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 text-slate-400 hover:text-white mr-4">← 뒤로</button>
        <h2 className="text-2xl font-bold text-amber-500">대장간</h2>
      </div>

      <div className="flex flex-col gap-6 h-full">
        {/* Skin Selector */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-400 font-bold uppercase tracking-wider">강화할 스킨 선택</label>
          <select 
            value={selectedSkinId}
            onChange={(e) => setSelectedSkinId(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-3 outline-none focus:border-amber-500"
          >
            {user.ownedSkinIds.map(id => {
              const skin = ALL_SKINS.find(s => s.id === id);
              return <option key={id} value={id}>{skin?.name} (+{user.enhancements[id] || 0})</option>;
            })}
          </select>
        </div>

        {/* Enhancement Dashboard */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 relative">
          {animating && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/80 rounded-xl">
               <div className="text-6xl animate-ping">🔨</div>
            </div>
          )}

          <div className="w-48 h-48 bg-slate-800 rounded-3xl border-4 border-amber-600/50 flex flex-col items-center justify-center shadow-2xl relative">
            <span className="text-6xl mb-2">
              {selectedSkin?.type === 'MUK' ? '✊' : selectedSkin?.type === 'JJI' ? '✌️' : '🖐️'}
            </span>
            <div className="absolute top-2 right-2 bg-amber-600 px-2 py-0.5 rounded text-xs font-black">+{currentLevel}</div>
            <p className="font-bold text-slate-300">{selectedSkin?.name}</p>
          </div>

          <div className="w-full bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">아이템 레벨</span>
              <span className="text-white font-bold">{currentLevel} → {currentLevel + 1}</span>
            </div>
            
            {/* 강화 확률 표기 제거됨 */}

            {penalty.dropChance > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-red-400">실패 시 등급 하락 확률 ({penalty.dropAmount}강)</span>
                <span className="text-red-400 font-bold">{penalty.dropChance}%</span>
              </div>
            )}
            
            <div className="flex justify-between text-sm border-t border-slate-700 pt-2">
              <span className="text-slate-400">강화 비용</span>
              <span className="text-yellow-400 font-bold">💎 1</span>
            </div>
          </div>

          {lastResult && (
            <div className={`text-center font-bold px-4 py-2 rounded-lg animate-bounce ${lastResult.success ? 'bg-emerald-900/40 text-emerald-400' : 'bg-red-900/40 text-red-400'}`}>
              {lastResult.msg}
            </div>
          )}
        </div>

        <button
          onClick={handleEnhance}
          disabled={animating}
          className={`w-full py-5 rounded-xl text-xl font-black shadow-xl transition-all ${
            animating ? 'bg-slate-700 text-slate-500' : 'bg-gradient-to-r from-amber-600 to-orange-700 text-white active:scale-95'
          }`}
        >
          {animating ? '강화 중...' : '강화하기'}
        </button>
      </div>
    </div>
  );
};

export default BlacksmithView;
