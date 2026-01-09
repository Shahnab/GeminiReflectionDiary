export interface DiaryEntry {
  id: string; // ISO Date string YYYY-MM-DD
  timestamp: number;
  content: string;
  mood: string;
  isToday: boolean;
  groundingUrls?: string[];
  pageNumber?: number;
}

export interface BookState {
  currentPage: number;
  totalPages: number;
  isFlipping: boolean;
  direction: 'forward' | 'backward';
}

export enum AppStatus {
  LOADING = 'LOADING',
  RECOVERING = 'RECOVERING', // New status for backfilling entries
  GENERATING = 'GENERATING',
  READY = 'READY',
  ERROR = 'ERROR'
}
