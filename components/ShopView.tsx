
import React from 'react';
import { UserState, Skin } from '../types';
import { SHOP_SKINS } from '../constants';

interface Props {
  user: UserState;
  onBuy: (skinId: string, price: number) => void;
  onBack: () => void;
}

const ShopView: React.FC<Props> = ({ user, onBuy, onBack }) => {
  return (
    <div className="p-4 flex flex-col h-full bg-slate-900">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 text-slate-400 hover:text-white mr-4">← 뒤로</button>
        <h2 className="text-2xl font-bold text-yellow-500">스킨 상점</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 overflow-y-auto pb-6">
        {SHOP_SKINS.map(skin => {
          const isOwned = user.ownedSkinIds.includes(skin.id);
          const canAfford = user.tokens >= skin.price;

          return (
            <div 
              key={skin.id} 
              className={`p-4 rounded-xl border-2 flex flex-col gap-2 transition-all ${isOwned ? 'border-slate-700 bg-slate-800/50' : 'border-slate-700 bg-slate-800 hover:border-slate-500'}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-white">{skin.name}</h3>
                  <p className="text-xs text-slate-400">{skin.description}</p>
                </div>
                <div className="text-3xl">
                  {skin.type === 'MUK' ? '✊' : skin.type === 'JJI' ? '✌️' : '🖐️'}
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-yellow-400 font-bold">💎 {skin.price}</span>
                <button
                  disabled={isOwned || !canAfford}
                  onClick={() => onBuy(skin.id, skin.price)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                    isOwned ? 'bg-slate-700 text-slate-500 cursor-default' : 
                    canAfford ? 'bg-yellow-600 text-white hover:bg-yellow-500' : 'bg-red-900/50 text-red-500'
                  }`}
                >
                  {isOwned ? '구매 완료' : canAfford ? '구매하기' : '토큰 부족'}
                </button>
              </div>
            </div>
          );
        })}

        <div className="bg-slate-800/30 p-4 rounded-xl border border-dashed border-slate-700 flex flex-col items-center justify-center py-10 opacity-60">
          <p className="text-slate-500 text-sm">추가 상품 준비 중...</p>
        </div>
      </div>
    </div>
  );
};

export default ShopView;
