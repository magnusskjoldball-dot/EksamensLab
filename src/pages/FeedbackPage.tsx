import { useLocation, useNavigate } from 'react-router-dom';
import FeedbackScoreCard from '../components/FeedbackScoreCard';
import RubricBreakdown from '../components/RubricBreakdown';
import SourceList from '../components/SourceList';
import type { GradingResult } from '../domain/exam-domain';
import { fixtureGrade } from '../data/fixtures';

const FeedbackPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const result = (location.state as { result?: GradingResult })?.result ?? fixtureGrade('demo');

  return (
    <div className="grid" style={{ gap: 24 }}>
      <FeedbackScoreCard result={result} />
      <RubricBreakdown result={result} />

      <section className="grid grid-2">
        <div className="card fade-in">
          <h3 className="section-title">Din logikk vs fasitlogikk</h3>
          <p className="muted">Styrker</p>
          <ul>
            {result.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="muted">Manglende koblinger</p>
          <ul>
            {result.missingLinks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="card fade-in">
          <h3 className="section-title">A-karakter tips</h3>
          <ul>
            {result.aGradeTips.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="muted">Forslag til forbedringer</p>
          <ul>
            {result.suggestedImprovements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-2">
        {result.charts.map((chart) => (
          <div className="card fade-in" key={chart.title}>
            <h3 className="section-title">{chart.title}</h3>
            <p className="muted">{chart.description}</p>
          </div>
        ))}
      </section>

      <SourceList sources={result.sources} />

      <section className="card fade-in">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="secondary-button" onClick={() => navigate('/dashboard')}>
            Til dashboard
          </button>
          <button type="button" className="primary-button" onClick={() => navigate('/dashboard')}>
            Neste oppgave
          </button>
          <button type="button" className="secondary-button">
            Challenge-mode
          </button>
        </div>
      </section>
    </div>
  );
};

export default FeedbackPage;
