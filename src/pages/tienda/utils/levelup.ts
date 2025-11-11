export type LevelInfo = { name: string; min: number; discountPct: number };

export const LEVELS: LevelInfo[] = [
  { name: 'Novato',   min: 0,     discountPct: 0  },
  { name: 'Bronce',   min: 500,   discountPct: 2  },
  { name: 'Plata',    min: 1500,  discountPct: 4  },
  { name: 'Oro',      min: 3000,  discountPct: 6  },
  { name: 'Platino',  min: 6000,  discountPct: 8  },
  { name: 'Diamante', min: 10000, discountPct: 12 },
];

export function levelFor(points: number): LevelInfo {
  let cur = LEVELS[0];
  for (const lv of LEVELS) if (points >= lv.min) cur = lv; else break;
  return cur;
}

export function pointsToNext(points: number): number | null {
  for (const lv of LEVELS) {
    if (points < lv.min) return Math.max(0, lv.min - points);
  }
  return null;
}

export function pointsFromAmount(totalCLP: number): number {
  return Math.max(1, Math.floor(totalCLP / 1000));
}

export const CLP_PER_POINT = 10;
export function pointsToCLP(points: number) { return points * CLP_PER_POINT; }
export function clpToPoints(clp: number) { return Math.floor(clp / CLP_PER_POINT); }

export function maxRedeemablePoints(totalCLP: number, userPoints: number) {
  const capByValuePts = Math.floor((totalCLP * 0.5) / CLP_PER_POINT);
  const raw = Math.min(userPoints, capByValuePts);
  return Math.floor(raw / 100) * 100;
}
