export enum StrategyTab {
  CACHE_ASIDE = 'cache-aside',
  READ_WRITE_THROUGH = 'read-write-through',
  WRITE_AROUND = 'write-around',
  WRITE_BACK = 'write-back',
  DECISION_TREE = 'decision-tree',
  QUIZ = 'quiz'
}

export type AnimationState = 'idle' | 'requesting' | 'miss' | 'fetching-db' | 'filling-cache' | 'hit' | 'writing' | 'syncing' | 'crashed' | 'success';

export interface CacheItem {
  id: string;
  data: string;
  type: 'hot' | 'cold' | 'dirty';
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}
