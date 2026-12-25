const CACHE_KEY = 'shangu-finance-cache-v1';

export type FinanceRecord = Record<string, unknown> & {
  id?: string;
  createdAt?: number;
};

type CachePayload = {
  savedAt: number;
  records: FinanceRecord[];
};

export function readFinanceCache(): FinanceRecord[] {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CachePayload | FinanceRecord[];
    const records = Array.isArray(parsed) ? parsed : parsed?.records;
    if (!Array.isArray(records)) return [];
    return records.filter((item) => item && typeof item === 'object');
  } catch {
    return [];
  }
}

export function writeFinanceCache(records: FinanceRecord[]): void {
  try {
    const payload: CachePayload = {
      savedAt: Date.now(),
      records,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // 隐私模式或配额满时忽略，不影响云端账本。
  }
}
