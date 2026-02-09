import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChallengeCard from '../components/ChallengeCard';
import FreemiumGateCard from '../components/FreemiumGateCard';
import ModuleSelector from '../components/ModuleSelector';
import { modules } from '../data/fixtures';
import type { ProgressMetrics, SubscriptionState } from '../domain/exam-domain';
import { fetchProgress, generateTask } from '../services/api';
import { loadSubscription, saveSubscription } from '../services/storage';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState(modules[0].id);
  const [progress, setProgress] = useState<ProgressMetrics | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionState>(() => loadSubscription());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProgress().then(setProgress);
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    const task = await generateTask(selectedModule);
    setLoading(false);
    navigate(`/task/${task.id}`, { state: { task } });
  };

  const handleUpgrade = () => {
    const updated: SubscriptionState = {
      plan: 'pro',
      freeTasksRemaining: 999,
      upgradeCtaVisible: false,
    };
    saveSubscription(updated);
    setSubscription(updated);
  };

  return (
    <div className="grid" style={{ gap: 24 }}>
      <div className="page-header">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="muted">Oversikt over progresjon, oppgaver og anbefalinger.</p>
        </div>
        <button type="button" className="primary-button" onClick={handleGenerate} disabled={loading}>
          {loading ? 'Genererer...' : 'Generer oppgave'}
        </button>
      </div>

      <ModuleSelector modules={modules} selectedId={selectedModule} onSelect={setSelectedModule} />

      <section className="grid grid-3">
        <div className="card fade-in">
          <h3 className="section-title">Snittscore</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{progress?.averageScore ?? '—'}</p>
          <p className="muted">Siste 10 oppgaver</p>
        </div>
        <div className="card fade-in">
          <h3 className="section-title">Sterkeste tema</h3>
          <p style={{ fontSize: '1.5rem', margin: 0 }}>{progress?.topicBreakdown[0]?.label ?? '—'}</p>
          <p className="muted">Basert på rubrikk og score</p>
        </div>
        <div className="card fade-in">
          <h3 className="section-title">Svakeste tema</h3>
          <p style={{ fontSize: '1.5rem', margin: 0 }}>{progress?.topicBreakdown[1]?.label ?? '—'}</p>
          <p className="muted">Anbefalt fokus neste</p>
        </div>
      </section>

      {progress && <ChallengeCard weeklyChallenge={progress.weeklyChallenge} />}

      <section className="grid grid-2">
        <div className="card fade-in">
          <h3 className="section-title">Freemium status</h3>
          <p className="muted">Gratis oppgaver igjen: {subscription.freeTasksRemaining}</p>
          <div className="progress-bar">
            <span style={{ width: `${(subscription.freeTasksRemaining / 5) * 100}%` }} />
          </div>
          <p className="muted" style={{ marginTop: 12 }}>
            Plan: {subscription.plan === 'free' ? 'Gratis' : 'Pro'}
          </p>
        </div>
        {subscription.upgradeCtaVisible && (
          <FreemiumGateCard remaining={subscription.freeTasksRemaining} onUpgradeClick={handleUpgrade} />
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
