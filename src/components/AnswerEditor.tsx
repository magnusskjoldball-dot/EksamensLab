import { useMemo } from 'react';

interface AnswerEditorProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

const AnswerEditor = ({ value, onChange, maxLength = 5000 }: AnswerEditorProps) => {
  const remaining = useMemo(() => maxLength - value.length, [maxLength, value.length]);

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = event.target.value.slice(0, maxLength);
    onChange(next);
  };

  return (
    <section className="card fade-in">
      <div className="page-header">
        <h3 className="section-title">Svarutkast</h3>
        <span className="tag">{remaining} tegn igjen</span>
      </div>
      <textarea
        className="input-area"
        value={value}
        onChange={handleChange}
        placeholder="Skriv svaret ditt her..."
      />
    </section>
  );
};

export default AnswerEditor;
