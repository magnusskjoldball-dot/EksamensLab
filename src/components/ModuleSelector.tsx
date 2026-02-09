import type { CourseModule } from '../domain/exam-domain';

interface ModuleSelectorProps {
  modules: CourseModule[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const ModuleSelector = ({ modules, selectedId, onSelect }: ModuleSelectorProps) => {
  return (
    <div className="card fade-in">
      <h3 className="section-title">Velg modul</h3>
      <div className="grid grid-3">
        {modules.map((module) => (
          <button
            key={module.id}
            type="button"
            className="secondary-button"
            style={{
              background: module.id === selectedId ? '#0057b8' : '#e8f0fb',
              color: module.id === selectedId ? '#fff' : '#0057b8',
              padding: '14px 18px',
              borderRadius: '12px',
              border: 'none',
            }}
            onClick={() => onSelect(module.id)}
          >
            <div style={{ fontWeight: 700 }}>{module.code}</div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>{module.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModuleSelector;
