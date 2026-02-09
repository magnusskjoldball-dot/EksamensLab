import type { GradingResult } from '../domain/exam-domain';

interface FeedbackScoreCardProps {
  result: GradingResult;
}

const FeedbackScoreCard = ({ result }: FeedbackScoreCardProps) => {
  return (
    <section className="card fade-in">
      <div className="page-header">
        <div>
          <h2 className="section-title">Poengscore</h2>
          <p className="muted">Total vurdering basert på rubrikk + AI-justering</p>
        </div>
        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#0057b8' }}>{result.score0to10}</div>
      </div>
      <p>{result.overallAssessment}</p>
    </section>
  );
};

export default FeedbackScoreCard;
