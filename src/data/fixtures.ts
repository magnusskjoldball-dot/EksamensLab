import type { CourseModule, EconomicSnapshot, ExamTask, GradingResult } from '../domain/exam-domain';

export const modules: CourseModule[] = [
  {
    id: 'mod-sok-3420',
    school: 'BI',
    code: 'SØK 3420',
    title: 'Makroøkonomi i praksis',
    track: 'samfunnsokonomi',
  },
  {
    id: 'mod-bok-3423',
    school: 'BI',
    code: 'BØK 3423',
    title: 'Samfunnsøkonomisk analyse',
    track: 'samfunnsokonomi',
  },
  {
    id: 'mod-finance',
    school: 'NHH',
    code: 'FIN 312',
    title: 'Finance Core',
    track: 'finance',
  },
  {
    id: 'mod-capm',
    school: 'CBS',
    code: 'CAPM 201',
    title: 'Kapitalkostnad og CAPM',
    track: 'capm',
  },
  {
    id: 'mod-dcf',
    school: 'BI',
    code: 'DCF 231',
    title: 'Discounted Cash Flow',
    track: 'dcf',
  },
  {
    id: 'mod-portfolio',
    school: 'NHH',
    code: 'PORT 320',
    title: 'Porteføljeteori',
    track: 'portfolio',
  },
];

export const fixtureSnapshot: EconomicSnapshot = {
  timestamp: '2024-10-01T08:30:00Z',
  gdpGrowth: 1.8,
  consumptionGrowth: 2.2,
  investmentGrowth: 1.1,
  inflation: 3.1,
  policyRate: 4.75,
  provenance: 'fixture',
  sources: [
    { id: 'ssb', title: 'SSB konjunkturstatistikk', url: 'https://www.ssb.no' },
    { id: 'nb', title: 'Norges Bank rente', url: 'https://www.norges-bank.no' },
    { id: 'ose', title: 'Oslo Børs indeks', url: 'https://www.oslobors.no' },
  ],
};

export const fixtureTask = (moduleId: string): ExamTask => ({
  id: `task-${moduleId}`,
  moduleId,
  title: 'Analyser konjunkturbildet og foreslå tiltak',
  prompt:
    'Basert på dagens makrodata skal du vurdere om norsk økonomi er i en oppgangs- eller nedgangskonjunktur. Drøft hvordan pengepolitikken bør tilpasses og hvilke risikofaktorer som kan gi avvik fra prognosen.',
  weightPct: 20,
  timeLimitMin: 45,
  snapshot: fixtureSnapshot,
  rubric: [
    {
      id: 'analysis',
      label: 'Analyse av indikatorer',
      maxPoints: 4,
      description: 'Forklarer sammenhengen mellom BNP, konsum, investering og inflasjon.',
    },
    {
      id: 'policy',
      label: 'Pengepolitisk vurdering',
      maxPoints: 3,
      description: 'Bruker styringsrenten til å begrunne anbefalinger.',
    },
    {
      id: 'risk',
      label: 'Risikofaktorer',
      maxPoints: 3,
      description: 'Identifiserer minst to mulige sjokk eller usikkerheter.',
    },
  ],
});

export const fixtureGrade = (submissionId: string): GradingResult => ({
  submissionId,
  score0to10: 7.6,
  overallAssessment:
    'Du viser god forståelse for konjunkturdata og kobler indikatorene til pengepolitikken. For å nå toppscore bør du tydeligere drøfte mekanismer mellom etterspørsel og inflasjon.',
  criterionScores: [
    {
      id: 'analysis',
      points: 3,
      maxPoints: 4,
      rationale: 'Sterk makroforståelse, men mangler eksplisitt kobling til arbeidsmarkedet.',
    },
    {
      id: 'policy',
      points: 2.5,
      maxPoints: 3,
      rationale: 'God bruk av styringsrenten og tidslag i pengepolitikken.',
    },
    {
      id: 'risk',
      points: 2.1,
      maxPoints: 3,
      rationale: 'Nevner energipriser og global etterspørsel, men mangler finansielle kanaler.',
    },
  ],
  strengths: ['Tydelig konjunkturklassifisering', 'Bruker inflasjonsmål eksplisitt'],
  missingLinks: ['Sammenhengen mellom investering og fremtidig produktivitet'],
  aGradeTips: ['Knytter arbeidsmarkedet til etterspørselsgapet.', 'Diskuterer langsiktig realrente.'],
  suggestedImprovements: ['Legg inn en AS-AD-figur som forklarer prispresset.'],
  charts: [
    { title: 'AS-AD skisse', description: 'Etterspørselsdrevet inflasjonspress i dagens situasjon.' },
    { title: 'Rente vs KPI', description: 'Historisk sammenheng mellom styringsrente og inflasjon.' },
  ],
  sources: fixtureSnapshot.sources,
});
