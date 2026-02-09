import type { ProgressMetrics } from '../domain/exam-domain';

interface ChallengeCardProps {
  weeklyChallenge: ProgressMetrics['weeklyChallenge'];
}

const ChallengeCard = ({ weeklyChallenge }: ChallengeCardProps) => {
  return (
    <section className="card fade-in">
      <div className="page-header">
        <div>
          <h3 className="section-title">Ukens challenge</h3>
          <p className="muted">{weeklyChallenge.title}</p>
        </div>
        <span className="tag">{weeklyChallenge.remaining}</span>
      </div>
      <div className="progress-bar">
        <span style={{ width: `${weeklyChallenge.progressPct}%` }} />
      </div>
    </section>
  );
};

export default ChallengeCard;
