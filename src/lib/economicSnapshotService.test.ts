import { describe, expect, it, vi } from 'vitest';
import { fixtureSnapshot } from '../data/fixtures';

vi.mock('../services/ssbAdapter', () => ({
  fetchSsbSnapshot: vi.fn(() => Promise.reject(new Error('fail'))),
}));
vi.mock('../services/norgesBankAdapter', () => ({
  fetchNorgesBankSnapshot: vi.fn(() => Promise.reject(new Error('fail'))),
}));
vi.mock('../services/oseAdapter', () => ({
  fetchOseSnapshot: vi.fn(() => Promise.reject(new Error('fail'))),
}));

import { getEconomicSnapshot } from '../services/economicSnapshotService';

describe('economicSnapshotService', () => {
  it('falls back to fixture data when live adapters fail', async () => {
    (import.meta as { env: Record<string, string> }).env = { VITE_ENABLE_LIVE_DATA: 'true' };
    const result = await getEconomicSnapshot('mod-sok-3420');
    expect(result.provenance).toBe('fixture');
    expect(result.timestamp).toBe(fixtureSnapshot.timestamp);
  });
});
