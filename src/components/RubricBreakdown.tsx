import type { GradingResult } from '../domain/exam-domain';

interface RubricBreakdownProps {
  result: GradingResult;
}

const RubricBreakdown = ({ result }: RubricBreakdownProps) => {
  return (
    <section className="card fade-in">
      <h3 className="section-title">Rubrikk sammenligning</h3>
      <div className="grid">
        {result.criterionScores.map((criterion) => (
          <div key={criterion.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <strong>{criterion.id.toUpperCase()}</strong>
              <span>
                {criterion.points} / {criterion.maxPoints}
              </span>
            </div>
            <div className="progress-bar">
              <span style={{ width: `${(criterion.points / criterion.maxPoints) * 100}%` }} />
            </div>
            <p className="muted" style={{ marginTop: 8 }}>
              {criterion.rationale}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RubricBreakdown;
