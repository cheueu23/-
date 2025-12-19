
import React from 'react';
import { UserState, GameChoice } from '../types';
import { ALL_SKINS, BASE_SCORE } from '../constants';

interface Props {
  user: UserState;
  onEquip: (type: GameChoice, skinId: string) => void;
  onBack: () => void;
}

const MyInfoView: React.FC<Props> = ({ user, onEquip, onBack }) => {
  const getSkinsByType = (type: GameChoice) => {
    return ALL_SKINS.filter(s => s.type === type && user.ownedSkinIds.includes(s.id));
  };

  const types: GameChoice[] = [GameChoice.MUK, GameChoice.JJI, GameChoice.PPA];
  const typeLabels = { [GameChoice.MUK]: '묵 (바위)', [GameChoice.JJI]: '찌 (가위)', [GameChoice.PPA]: '빠 (보)' };

  const winRate = user.stats.totalGames > 0 
    ? ((user.stats.totalWins / user.stats.totalGames) * 100).toFixed(1) 
    : '0.0';

  return (
    <div className="p-4 flex flex-col h-full bg-slate-900 overflow-y-auto">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 text-slate-400 hover:text-white mr-4">← 뒤로</button>
        <h2 className="text-2xl font-bold text-blue-500">나의 정보</h2>
      </div>

      <div className="space-y-8 pb-10">
        {/* 통계 대시보드 */}
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-inner">
          <h3 className="text-sm font-black text-slate-500 mb-4 uppercase tracking-widest text-center">전투 통계 리포트</h3>
          
          <div className="flex justify-around items-end mb-6 h-32">
             <div className="flex flex-col items-center w-1/3">
                <div className="text-2xl font-black text-blue-400">{user.stats.totalWins}</div>
                <div className="text-[10px] text-slate-500 font-bold">WINS</div>
                <div className="w-full bg-blue-500/20 rounded-t-lg mt-2" style={{ height: `${Math.min(100, (user.stats.totalWins / (user.stats.totalGames || 1)) * 100)}%` }}></div>
             </div>
             <div className="flex flex-col items-center w-1/3 border-x border-slate-700">
                <div className="text-4xl font-black text-yellow-500 leading-none">{winRate}%</div>
                <div className="text-[10px] text-slate-500 font-bold mt-1">WIN RATE</div>
             </div>
             <div className="flex flex-col items-center w-1/3">
                <div className="text-2xl font-black text-red-400">{user.stats.totalLosses}</div>
                <div className="text-[10px] text-slate-500 font-bold">LOSSES</div>
                <div className="w-full bg-red-500/20 rounded-t-lg mt-2" style={{ height: `${Math.min(100, (user.stats.totalLosses / (user.stats.totalGames || 1)) * 100)}%` }}></div>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">총 대전 횟수</div>
                <div className="text-lg font-black text-white">{user.stats.totalGames}회</div>
             </div>
             <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
                <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">총 획득 토큰</div>
                <div className="text-lg font-black text-yellow-400">💎 {user.stats.totalTokensEarned}</div>
             </div>
          </div>
        </div>

        {/* 장착 정보 */}
        {types.map(type => (
          <div key={type} className="space-y-3">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">{typeLabels[type]}</h3>
            <div className="grid grid-cols-1 gap-3">
              {getSkinsByType(type).map(skin => {
                const isEquipped = user.equippedSkins[type] === skin.id;
                const enhancement = user.enhancements[skin.id] || 0;
                const totalPoints = BASE_SCORE + skin.bonusPoints + enhancement;

                return (
                  <button
                    key={skin.id}
                    onClick={() => onEquip(type, skin.id)}
                    className={`p-4 rounded-xl border-2 flex items-center justify-between text-left transition-all ${
                      isEquipped ? 'border-blue-500 bg-blue-900/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'border-slate-800 bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{type === 'MUK' ? '✊' : type === 'JJI' ? '✌️' : '🖐️'}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{skin.name}</span>
                          {enhancement > 0 && (
                            <span className="text-xs bg-amber-600 px-1.5 py-0.5 rounded font-black">+{enhancement}</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">총 점수: {totalPoints}점</p>
                      </div>
                    </div>
                    {isEquipped && (
                      <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded font-bold uppercase tracking-tighter">장착중</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyInfoView;
