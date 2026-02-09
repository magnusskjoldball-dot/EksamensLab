import type { EconomicSnapshot } from '../domain/exam-domain';

export const fetchSsbSnapshot = async (moduleId: string): Promise<EconomicSnapshot> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const response = await fetch(`/api/data/snapshot?moduleId=${moduleId}&source=ssb`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error('SSB snapshot request failed');
    }
    const data = (await response.json()) as EconomicSnapshot;
    return { ...data, provenance: 'live' };
  } finally {
    clearTimeout(timeoutId);
  }
};
