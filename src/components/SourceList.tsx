import type { SourceRef } from '../domain/exam-domain';

interface SourceListProps {
  sources: SourceRef[];
}

const SourceList = ({ sources }: SourceListProps) => {
  return (
    <section className="card fade-in">
      <h3 className="section-title">Kilder</h3>
      <ul>
        {sources.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SourceList;
