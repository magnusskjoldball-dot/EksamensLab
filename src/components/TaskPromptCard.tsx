import type { ExamTask } from '../domain/exam-domain';

interface TaskPromptCardProps {
  task: ExamTask;
}

const TaskPromptCard = ({ task }: TaskPromptCardProps) => {
  return (
    <section className="card fade-in">
      <div className="page-header">
        <div>
          <h2 className="section-title">{task.title}</h2>
          <p className="muted">Vekt: {task.weightPct}% · Tid: {task.timeLimitMin} min</p>
        </div>
        <span className="tag">Oppgave klar</span>
      </div>
      <p>{task.prompt}</p>
    </section>
  );
};

export default TaskPromptCard;
