import type { EconomicSnapshot } from '../domain/exam-domain';

export const fetchOseSnapshot = async (moduleId: string): Promise<EconomicSnapshot> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const response = await fetch(`/api/data/snapshot?moduleId=${moduleId}&source=ose`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error('OSE snapshot request failed');
    }
    const data = (await response.json()) as EconomicSnapshot;
    return { ...data, provenance: 'live' };
  } finally {
    clearTimeout(timeoutId);
  }
};
