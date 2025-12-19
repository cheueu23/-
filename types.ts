
export enum GameChoice {
  MUK = 'MUK', // 바위
  JJI = 'JJI', // 가위
  PPA = 'PPA', // 보
}

export type ChoiceInfo = {
  type: GameChoice;
  label: string;
  emoji: string;
};

export type Skin = {
  id: string;
  name: string;
  type: GameChoice;
  bonusPoints: number;
  price: number;
  description: string;
};

export type UserStats = {
  totalGames: number;
  totalWins: number;
  totalLosses: number;
  totalTokensEarned: number;
};

export type UserState = {
  tokens: number;
  ownedSkinIds: string[];
  equippedSkins: {
    [key in GameChoice]: string;
  };
  enhancements: {
    [skinId: string]: number;
  };
  stats: UserStats;
};

export enum GamePhase {
  IDLE = 'IDLE',
  FIRST_ROUND = 'FIRST_ROUND', // 선공 결정을 위한 라운드
  RHYTHM = 'RHYTHM', // "묵, 묵!" 하는 단계
  SHOW_RESULT = 'SHOW_RESULT', // 결과 공개
  MATCH_END = 'MATCH_END'
}
