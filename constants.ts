
import { GameChoice, ChoiceInfo, Skin } from './types';

export const BASE_SCORE = 35;
export const PENALTY_VALUE = 3;

export const CHOICES: Record<GameChoice, ChoiceInfo> = {
  [GameChoice.MUK]: { type: GameChoice.MUK, label: '묵', emoji: '✊' },
  [GameChoice.JJI]: { type: GameChoice.JJI, label: '찌', emoji: '✌️' },
  [GameChoice.PPA]: { type: GameChoice.PPA, label: '빠', emoji: '🖐️' },
};

export const DEFAULT_SKINS: Skin[] = [
  { id: 'default-muk', name: '기본 묵', type: GameChoice.MUK, bonusPoints: 0, price: 0, description: '무난한 돌주먹입니다.' },
  { id: 'default-jji', name: '기본 찌', type: GameChoice.JJI, bonusPoints: 0, price: 0, description: '날카로운 가위입니다.' },
  { id: 'default-ppa', name: '기본 빠', type: GameChoice.PPA, bonusPoints: 0, price: 0, description: '부드러운 보자자기입니다.' },
];

export const SHOP_SKINS: Skin[] = [
  { 
    id: 'bikini-muk', 
    name: '해변의 비키니 묵 👗', 
    type: GameChoice.MUK, 
    bonusPoints: 9, 
    price: 14, 
    description: '원피스 수영복을 입어 화려해진 주먹! (공격점수 44)' 
  },
  { 
    id: 'eskimo-jji', 
    name: '빙산의 에스키모 찌 👒', 
    type: GameChoice.JJI, 
    bonusPoints: 8, 
    price: 12, 
    description: '따뜻한 털모자를 쓴 가위! 추위에도 강합니다. (공격점수 43)' 
  },
  { 
    id: 'oasis-ppa', 
    name: '사막의 오아시스 빠 🌴', 
    type: GameChoice.PPA, 
    bonusPoints: 12, 
    price: 17, 
    description: '밑에는 물웅덩이가 있고 옆에 야자수가 자라난 보자자기! (공격점수 47)' 
  },
];

export const ALL_SKINS = [...DEFAULT_SKINS, ...SHOP_SKINS];

export const getSuccessRate = (level: number): number => {
  if (level < 10) return 97;
  if (level < 25) return 77;
  if (level < 40) return 50;
  if (level < 70) return 25;
  return 10;
};

export const getFailPenalty = (level: number): { dropChance: number; dropAmount: number } => {
  if (level >= 71) return { dropChance: 50.0, dropAmount: 1 };
  if (level >= 61) return { dropChance: 5.0, dropAmount: 2 };
  if (level >= 51) return { dropChance: 3.5, dropAmount: 1 };
  if (level >= 41) return { dropChance: 2.5, dropAmount: 1 };
  if (level >= 30) return { dropChance: 1.5, dropAmount: 1 };
  return { dropChance: 0, dropAmount: 0 };
};
