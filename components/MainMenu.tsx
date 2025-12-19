
import React from 'react';

interface Props {
  onNavigate: (tab: 'main' | 'game' | 'shop' | 'blacksmith' | 'myinfo') => void;
  tokens: number;
}

const MainMenu: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="p-6 flex flex-col items-center justify-center h-full gap-8">
      <div className="text-center animate-bounce mt-10">
        <div className="text-8xl mb-4">✊✌️🖐️</div>
        <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
          강화형 묵찌빠
        </h2>
        <p className="text-slate-400 mt-2">최강의 주먹을 만들어보세요!</p>
      </div>

      <div className="grid grid-cols-1 gap-4 w-full px-4">
        <MenuButton label="⚔️ 대전 시작" color="from-blue-600 to-indigo-700" onClick={() => onNavigate('game')} />
        <MenuButton label="🛒 스킨 상점" color="from-emerald-600 to-teal-700" onClick={() => onNavigate('shop')} />
        <MenuButton label="⚒️ 대장간 강화" color="from-amber-600 to-orange-700" onClick={() => onNavigate('blacksmith')} />
        <MenuButton label="👤 나의 정보" color="from-slate-600 to-slate-700" onClick={() => onNavigate('myinfo')} />
      </div>

      <div className="mt-auto pb-10 text-slate-500 text-sm text-center italic">
        "승리할 때마다 1개의 토큰을 획득합니다."
      </div>
    </div>
  );
};

const MenuButton: React.FC<{ label: string; color: string; onClick: () => void }> = ({ label, color, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg bg-gradient-to-r ${color} transform transition-transform active:scale-95 hover:brightness-110`}
  >
    {label}
  </button>
);

export default MainMenu;
