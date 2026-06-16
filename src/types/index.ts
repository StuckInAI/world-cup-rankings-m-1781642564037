export type CountryStat = {
  rank: number;
  country: string;
  flag: string;
  continent: string;
  worldCupWins: number;
  runnerUp: number;
  thirdPlace: number;
  appearances: number;
  firstAppearance: number;
  lastWin: number | null;
  totalGoalsScored: number;
  confederation: string;
};

export type SortKey = 'worldCupWins' | 'runnerUp' | 'thirdPlace' | 'appearances' | 'totalGoalsScored';

export type SortOrder = 'asc' | 'desc';
