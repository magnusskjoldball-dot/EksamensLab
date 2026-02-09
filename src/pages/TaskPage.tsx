import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import AnswerEditor from '../components/AnswerEditor';
import TaskPromptCard from '../components/TaskPromptCard';
import { modules } from '../data/fixtures';
import type { ExamTask } from '../domain/exam-domain';
import { generateTask, gradeSubmission } from '../services/api';
import { loadDraft, saveDraft } from '../services/storage';

const TaskPage = () => {
  const { taskId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [task, setTask] = useState<ExamTask | null>(() => (location.state as { task?: ExamTask })?.task ?? null);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!taskId || task) return;
    generateTask(modules[0].id).then(setTask);
  }, [task, taskId]);

  useEffect(() => {
    if (task?.id) {
      setAnswer(loadDraft(task.id));
    }
  }, [task?.id]);

  const handleAnswerChange = (value: string) => {
    setAnswer(value);
    if (task?.id) {
      saveDraft(task.id, value);
    }
  };

  const handleGrade = async () => {
    if (!task) return;
    setLoading(true);
    setError(null);
    try {
      const result = await gradeSubmission(task.id, answer);
      navigate(`/feedback/${result.submissionId}`, { state: { result } });
    } catch (err) {
      if (err instanceof Error && err.message === 'FREE_TASK_LIMIT') {
        setError('Du har brukt opp gratiskvoten. Oppgrader for å få ny feedback.');
      } else {
        setError('Noe gikk galt. Prøv igjen om litt.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!task) {
    return <div className="card">Laster oppgave...</div>;
  }

  return (
    <div className="grid" style={{ gap: 24 }}>
      <TaskPromptCard task={task} />

      <section className="card fade-in">
        <h3 className="section-title">Makrodata</h3>
        <div className="grid grid-3">
          <div>BNP: {task.snapshot.gdpGrowth}%</div>
          <div>Konsum: {task.snapshot.consumptionGrowth}%</div>
          <div>Investering: {task.snapshot.investmentGrowth}%</div>
          <div>Inflasjon: {task.snapshot.inflation}%</div>
          <div>Styringsrente: {task.snapshot.policyRate}%</div>
          <div>Proveniens: {task.snapshot.provenance}</div>
        </div>
        <p className="muted" style={{ marginTop: 12 }}>
          Sist oppdatert: {new Date(task.snapshot.timestamp).toLocaleString('no-NO')}
        </p>
        <ul>
          {task.snapshot.sources.map((source) => (
            <li key={source.id}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <AnswerEditor value={answer} onChange={handleAnswerChange} />

      {error && <div className="card" style={{ border: '1px solid #fca5a5' }}>{error}</div>}

      <button type="button" className="primary-button" onClick={handleGrade} disabled={loading}>
        {loading ? 'Vurderer...' : 'Sjekk med AI'}
      </button>
    </div>
  );
};

export default TaskPage;
