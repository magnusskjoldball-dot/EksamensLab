import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { EconomicSnapshot } from '../domain/exam-domain';
import { fetchSnapshot } from '../services/api';
import { modules } from '../data/fixtures';

const LandingPage = () => {
  const [snapshot, setSnapshot] = useState<EconomicSnapshot | null>(null);

  useEffect(() => {
    fetchSnapshot(modules[0].id).then(setSnapshot).catch(() => setSnapshot(null));
  }, []);

  return (
    <div className="grid" style={{ gap: 32 }}>
      <section className="card fade-in">
        <div className="grid grid-2">
          <div>
            <h1 style={{ fontSize: '2.6rem', margin: 0 }}>EksamensLab gir deg A-struktur på eksamen</h1>
            <p className="muted" style={{ fontSize: '1.1rem', marginTop: 12 }}>
              Norsk-first SaaS for eksamensforberedelse med live økonomidata, rubrikkstyrt AI-feedback og
              progresjonssporing.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
              <span className="tag">SSB</span>
              <span className="tag">Norges Bank</span>
              <span className="tag">OSE</span>
              <span className="tag">GDPR-ready</span>
            </div>
            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/dashboard" className="primary-button">
                Start gratis – 5 oppgaver
              </Link>
              <button type="button" className="secondary-button">
                Se produktdemo
              </button>
            </div>
          </div>
          <div className="card" style={{ background: '#f0f5ff' }}>
            <h3 className="section-title">Dagens datapuls</h3>
            <p className="muted">Oppdatert: {snapshot ? new Date(snapshot.timestamp).toLocaleString('no-NO') : '—'}</p>
            <div className="grid" style={{ gap: 12, marginTop: 12 }}>
              <div>BNP vekst: {snapshot?.gdpGrowth ?? '—'} %</div>
              <div>Konsum: {snapshot?.consumptionGrowth ?? '—'} %</div>
              <div>Investering: {snapshot?.investmentGrowth ?? '—'} %</div>
              <div>Inflasjon: {snapshot?.inflation ?? '—'} %</div>
              <div>Styringsrente: {snapshot?.policyRate ?? '—'} %</div>
            </div>
            <p className="muted" style={{ marginTop: 12 }}>
              Kilde: {snapshot?.provenance === 'live' ? 'live' : 'fixture'}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-3">
        {[
          { title: '92% bedre karakterer', text: 'Produktmål basert på pilotbrukere og forventet effekt.' },
          { title: 'Rubrikk + LLM', text: 'Strukturert poengscore med forklarbar logikk.' },
          { title: 'Live-data', text: 'Oppgaver bygger på dagens makrotall.' },
        ].map((item) => (
          <div key={item.title} className="card fade-in">
            <h3 className="section-title">{item.title}</h3>
            <p className="muted">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="card fade-in">
        <h2 className="section-title">Studentstemmer</h2>
        <div className="grid grid-2">
          <div>
            <p>"Endelig en løsning som viser meg hva sensor forventer i makro."</p>
            <p className="muted">— Ada, NHH</p>
          </div>
          <div>
            <p>"Challenge-modusen fikk meg til å øve jevnlig før eksamen."</p>
            <p className="muted">— Jonas, BI</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
