
import React, { useState, useEffect, useCallback } from 'react';
import { UserState, GameChoice, GamePhase, ChoiceInfo } from '../types';
import { CHOICES, BASE_SCORE, PENALTY_VALUE, ALL_SKINS } from '../constants';

interface Props {
  user: UserState;
  onGameEnd: (won: boolean, multiplier: number) => void;
  onBack: () => void;
}

const GameView: React.FC<Props> = ({ user, onGameEnd, onBack }) => {
  const [phase, setPhase] = useState<GamePhase>(GamePhase.IDLE);
  const [attacker, setAttacker] = useState<'user' | 'ai' | null>(null);
  const [leadChoice, setLeadChoice] = useState<GameChoice | null>(null);
  const [userChoice, setUserChoice] = useState<GameChoice | null>(null);
  const [aiChoice, setAiChoice] = useState<GameChoice | null>(null);
  const [message, setMessage] = useState('배팅을 선택하고 가위바위보로 선공을 정하세요!');
  const [rhythmText, setRhythmText] = useState('');
  const [gameEnded, setGameEnded] = useState(false);
  const [multiplier, setMultiplier] = useState<number>(1); // 배수 설정 (1, 2, 5)

  const getScore = (choice: GameChoice, isUser: boolean, opponentChoice: GameChoice | null) => {
    const skinId = isUser ? user.equippedSkins[choice] : `default-${choice.toLowerCase()}`;
    const skin = ALL_SKINS.find(s => s.id === skinId);
    const enhancementLevel = isUser ? (user.enhancements[skinId] || 0) : 0;
    
    let score = BASE_SCORE + (skin?.bonusPoints || 0) + enhancementLevel;

    if (opponentChoice) {
      if (choice === GameChoice.MUK && opponentChoice === GameChoice.JJI) score += PENALTY_VALUE;
      if (choice === GameChoice.MUK && opponentChoice === GameChoice.PPA) score -= PENALTY_VALUE;
      
      if (choice === GameChoice.JJI && opponentChoice === GameChoice.PPA) score += PENALTY_VALUE;
      if (choice === GameChoice.JJI && opponentChoice === GameChoice.MUK) score -= PENALTY_VALUE;
      
      if (choice === GameChoice.PPA && opponentChoice === GameChoice.MUK) score += PENALTY_VALUE;
      if (choice === GameChoice.PPA && opponentChoice === GameChoice.JJI) score -= PENALTY_VALUE;
    }

    return score;
  };

  const handleChoice = (choice: GameChoice) => {
    if (phase !== GamePhase.IDLE && phase !== GamePhase.SHOW_RESULT) return;
    if (gameEnded) return;

    const aiOptions = [GameChoice.MUK, GameChoice.JJI, GameChoice.PPA];
    const aiPick = aiOptions[Math.floor(Math.random() * aiOptions.length)];

    setUserChoice(choice);
    setAiChoice(aiPick);

    if (!attacker) {
      const userScore = getScore(choice, true, aiPick);
      const aiScore = getScore(aiPick, false, choice);

      if (userScore > aiScore) {
        setAttacker('user');
        setLeadChoice(choice);
        setMessage('당신이 공격권을 가져왔습니다!');
      } else if (aiScore > userScore) {
        setAttacker('ai');
        setLeadChoice(aiPick);
        setMessage('상대방이 공격권을 가져갔습니다!');
      } else {
        setMessage('점수가 동점입니다! 다시 내주세요.');
        return;
      }
      setPhase(GamePhase.SHOW_RESULT);
    } else {
      setPhase(GamePhase.RHYTHM);
      const label = leadChoice ? CHOICES[leadChoice].label : '';
      setRhythmText(`${label}! ${label}!`);
      
      setTimeout(() => {
        setPhase(GamePhase.SHOW_RESULT);
        resolveRound(choice, aiPick);
      }, 1000);
    }
  };

  const resolveRound = (u: GameChoice, a: GameChoice) => {
    if (u === a) {
      if (attacker === 'user') {
        setMessage(`최종 승리! 토큰 ${1 * multiplier}개를 획득했습니다.`);
        onGameEnd(true, multiplier);
        setGameEnded(true);
      } else {
        setMessage(`최종 패배... 토큰 ${1 * multiplier}개를 상실했습니다.`);
        onGameEnd(false, multiplier);
        setGameEnded(true);
      }
    } else {
      const uScore = getScore(u, true, a);
      const aScore = getScore(a, false, u);

      if (uScore > aScore) {
        setAttacker('user');
        setLeadChoice(u);
        setMessage('당신의 공격턴!');
      } else {
        setAttacker('ai');
        setLeadChoice(a);
        setMessage('상대의 공격턴!');
      }
    }
  };

  const resetGame = () => {
    setPhase(GamePhase.IDLE);
    setAttacker(null);
    setLeadChoice(null);
    setUserChoice(null);
    setAiChoice(null);
    setMessage('배팅을 선택하고 가위바위보로 선공을 정하세요!');
    setGameEnded(false);
  };

  const getUserSkinEmoji = () => {
    if (!userChoice) return '👤';
    const skinId = user.equippedSkins[userChoice];
    if (skinId === 'bikini-muk') return '✊👗';
    if (skinId === 'eskimo-jji') return '✌️👒';
    if (skinId === 'oasis-ppa') return '🖐️🌴💧';
    return CHOICES[userChoice].emoji;
  };

  return (
    <div className="flex flex-col items-center h-full p-4 gap-6 bg-slate-900">
      <div className="w-full flex justify-between items-center text-slate-400">
        <button onClick={onBack} className="p-2 hover:text-white">← 뒤로</button>
        <span className="font-bold">컴퓨터 대전 (배팅 x{multiplier})</span>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 w-full flex flex-col justify-around py-4">
        {/* Opponent AI */}
        <div className="flex flex-col items-center relative">
          <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-slate-700 flex items-center justify-center text-5xl shadow-xl transition-all duration-300">
            {phase === GamePhase.RHYTHM ? '❔' : (aiChoice ? CHOICES[aiChoice].emoji : '🤖')}
          </div>
          {aiChoice && phase === GamePhase.SHOW_RESULT && (
            <div className="absolute -right-4 top-0 bg-red-600 text-white text-xs font-black px-2 py-1 rounded-full animate-bounce shadow-lg">
              ATK: {getScore(aiChoice, false, userChoice)}
            </div>
          )}
          <p className="mt-2 text-slate-300 font-bold">인공지능</p>
        </div>

        {/* Status Center */}
        <div className="text-center h-24 flex flex-col items-center justify-center">
          {phase === GamePhase.RHYTHM ? (
            <h3 className="text-4xl font-black text-yellow-400 animate-pulse">{rhythmText}</h3>
          ) : (
            <>
              <p className={`text-lg font-bold ${attacker === 'user' ? 'text-blue-400' : attacker === 'ai' ? 'text-red-400' : 'text-slate-200'}`}>
                {attacker === 'user' ? '★ 나의 공격턴 ★' : attacker === 'ai' ? '⚠ 상대의 공격턴 ⚠' : '배팅 및 선공 결정'}
              </p>
              <p className="text-slate-400 mt-1 text-sm">{message}</p>
            </>
          )}
        </div>

        {/* Player User */}
        <div className="flex flex-col items-center relative">
          {userChoice && phase === GamePhase.SHOW_RESULT && (
            <div className="absolute -right-4 top-0 bg-blue-600 text-white text-xs font-black px-2 py-1 rounded-full animate-bounce shadow-lg">
              ATK: {getScore(userChoice, true, aiChoice)}
            </div>
          )}
          <div className="w-24 h-24 bg-blue-900 rounded-full border-4 border-blue-600 flex items-center justify-center text-5xl shadow-xl transition-all duration-300">
            {userChoice ? getUserSkinEmoji() : '👤'}
          </div>
          <p className="mt-2 text-slate-300 font-bold">나 (플레이어)</p>
        </div>
      </div>

      {gameEnded ? (
        <button 
          onClick={resetGame}
          className="w-full py-4 bg-yellow-600 text-white font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition-colors"
        >
          다시 하기
        </button>
      ) : (
        <div className="w-full space-y-4">
          {/* 배팅 배수 선택기 (공격권 결정 전만 가능) */}
          {!attacker && (
            <div className="flex justify-center gap-2 mb-2">
              {[1, 2, 5].map((m) => (
                <button
                  key={m}
                  disabled={user.tokens < m}
                  onClick={() => setMultiplier(m)}
                  className={`px-4 py-2 rounded-lg font-bold border-2 transition-all ${
                    multiplier === m 
                      ? 'bg-yellow-600 border-yellow-400 text-white' 
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  } ${user.tokens < m ? 'opacity-30 cursor-not-allowed' : ''}`}
                >
                  x{m} {m === 5 ? '🔥' : ''}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 w-full mb-4">
            <ChoiceButton choice={CHOICES[GameChoice.MUK]} onClick={() => handleChoice(GameChoice.MUK)} disabled={phase === GamePhase.RHYTHM} />
            <ChoiceButton choice={CHOICES[GameChoice.JJI]} onClick={() => handleChoice(GameChoice.JJI)} disabled={phase === GamePhase.RHYTHM} />
            <ChoiceButton choice={CHOICES[GameChoice.PPA]} onClick={() => handleChoice(GameChoice.PPA)} disabled={phase === GamePhase.RHYTHM} />
          </div>
        </div>
      )}
    </div>
  );
};

const ChoiceButton: React.FC<{ choice: ChoiceInfo; onClick: () => void; disabled: boolean }> = ({ choice, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`flex flex-col items-center justify-center p-4 bg-slate-800 rounded-2xl border-b-4 border-slate-950 transition-all ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-700 active:translate-y-1 active:border-b-0'}`}
  >
    <span className="text-4xl mb-1">{choice.emoji}</span>
    <span className="text-sm font-bold text-slate-300">{choice.label}</span>
  </button>
);

export default GameView;
