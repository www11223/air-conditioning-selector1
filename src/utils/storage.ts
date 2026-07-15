import { CalculationResult, HistoryItem } from '@/types';

const HISTORY_KEY = 'ac_selector_history';
const LAST_DATA_KEY = 'ac_selector_last_data';

export function saveResult(result: CalculationResult): void {
  const history = getHistory();
  const newHistoryItem: HistoryItem = {
    id: result.id,
    houseName: result.houseName || '未命名房屋',
    totalArea: result.houseTotalArea,
    city: result.houseCity,
    createdAt: result.createdAt.toISOString(),
    totalCoolingLoad: result.totalCoolingLoad,
    totalHeatingLoad: result.totalHeatingLoad,
  };
  
  history.unshift(newHistoryItem);
  
  if (history.length > 20) {
    history.pop();
  }
  
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  localStorage.setItem(`${HISTORY_KEY}_detail_${result.id}`, JSON.stringify(result));
}

export function getHistory(): HistoryItem[] {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getResultDetail(id: string): CalculationResult | null {
  try {
    const data = localStorage.getItem(`${HISTORY_KEY}_detail_${id}`);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function deleteHistoryItem(id: string): void {
  const history = getHistory().filter(item => item.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  localStorage.removeItem(`${HISTORY_KEY}_detail_${id}`);
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
  const history = getHistory();
  history.forEach(item => {
    localStorage.removeItem(`${HISTORY_KEY}_detail_${item.id}`);
  });
}

export function saveLastData(data: unknown): void {
  localStorage.setItem(LAST_DATA_KEY, JSON.stringify(data));
}

export function getLastData<T>(): T | null {
  try {
    const data = localStorage.getItem(LAST_DATA_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}
