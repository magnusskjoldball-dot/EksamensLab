import type { EconomicSnapshot } from '../domain/exam-domain';
import { fixtureSnapshot } from '../data/fixtures';
import { fetchNorgesBankSnapshot } from './norgesBankAdapter';
import { fetchOseSnapshot } from './oseAdapter';
import { fetchSsbSnapshot } from './ssbAdapter';

const adapters = [fetchSsbSnapshot, fetchNorgesBankSnapshot, fetchOseSnapshot];

export const getEconomicSnapshot = async (moduleId: string): Promise<EconomicSnapshot> => {
  const liveEnabled = import.meta.env.VITE_ENABLE_LIVE_DATA === 'true';

  if (liveEnabled) {
    for (const adapter of adapters) {
      try {
        return await adapter(moduleId);
      } catch {
        continue;
      }
    }
  }

  return fixtureSnapshot;
};
