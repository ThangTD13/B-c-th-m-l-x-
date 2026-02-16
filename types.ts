
export type Denomination = 50000 | 100000 | 150000 | 200000;

export interface LixiResult {
  id: string;
  amount: Denomination;
  wish: string;
  timestamp: number;
}

export interface EnvelopeState {
  id: number;
  isOpened: boolean;
}
