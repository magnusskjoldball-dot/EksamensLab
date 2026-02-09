interface FreemiumGateCardProps {
  remaining: number;
  onUpgradeClick?: () => void;
}

const FreemiumGateCard = ({ remaining, onUpgradeClick }: FreemiumGateCardProps) => {
  return (
    <section className="card fade-in" style={{ border: '1px solid #cbd5f5' }}>
      <h3 className="section-title">Pro-plan (9 € / mnd)</h3>
      <p className="muted">
        Du har brukt opp gratiskvoten. Oppgrader for ubegrensede oppgaver, dypere feedback og
        progresjonssporing.
      </p>
      <button type="button" className="primary-button" onClick={onUpgradeClick}>
        Oppgrader nå
      </button>
      <p className="muted" style={{ marginTop: 12 }}>
        Gratis oppgaver igjen: {remaining}
      </p>
    </section>
  );
};

export default FreemiumGateCard;
