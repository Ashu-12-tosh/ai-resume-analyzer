import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TiltCard from '../components/TiltCard';
import ParticleCanvas from '../components/ParticleCanvas';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('resumeHistory');
    if (stored) {
      try { setHistory(JSON.parse(stored)); } catch {}
    }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('resumeHistory');
    setHistory([]);
  };

  const avgScore = history.length
    ? Math.round(history.reduce((s, h) => s + (h.score || 0), 0) / history.length)
    : 0;
  const bestScore = history.length ? Math.max(...history.map(h => h.score || 0)) : 0;
  const thisMonth = history.filter(h => {
    const d = new Date(h.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const scoreColor = (s) => {
    if (s >= 80) return 'var(--green)';
    if (s >= 60) return 'var(--amber)';
    if (s >= 40) return 'var(--cyan)';
    return 'var(--red)';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-0)', position: 'relative' }}>
      <ParticleCanvas count={40} />

      {/* Orbs */}
      <div className="orb" style={{ width: 600, height: 600, background: 'var(--violet)', top: -200, right: -200, opacity: 0.07, animation: 'floatA 15s ease infinite' }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', padding: '48px 32px' }}>

        {/* Hero header */}
        <div className="anim-fade-up" style={{ marginBottom: '48px' }}>
          <p className="section-label" style={{ marginBottom: '12px' }}>CONTROL CENTER</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: '800', lineHeight: 1.1, marginBottom: '12px' }}>
            Welcome back,{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, var(--cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {user?.name?.split(' ')[0]}
            </span>
          </h1>
          <p style={{ color: 'var(--text-2)', fontSize: '16px' }}>
            Upload your resume and get AI-powered insights in seconds.
          </p>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}>
          {[
            { label: 'Total Analyses', value: history.length, icon: '📊', color: 'var(--violet-bright)' },
            { label: 'Average Score', value: history.length ? `${avgScore}%` : '—', icon: '⚡', color: 'var(--cyan)' },
            { label: 'Best Score', value: history.length ? `${bestScore}%` : '—', icon: '🏆', color: 'var(--amber)' },
            { label: 'This Month', value: thisMonth, icon: '📅', color: 'var(--green)' },
          ].map((stat, i) => (
            <TiltCard key={i} className="glass" style={{ padding: '24px', cursor: 'default', animationDelay: `${i * 0.08}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{ fontSize: '26px' }}>{stat.icon}</span>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: stat.color,
                  boxShadow: `0 0 8px ${stat.color}`,
                  animation: 'pulse 2s ease infinite',
                }} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: '800', color: stat.color, marginBottom: '6px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-3)', fontWeight: '500' }}>{stat.label}</div>
            </TiltCard>
          ))}
        </div>

        {/* Main CTA */}
        <TiltCard
          className="glass scan-effect"
          style={{
            padding: '48px',
            marginBottom: '40px',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(34,211,238,0.05))',
            border: '1px solid rgba(124,58,237,0.3)',
          }}
          intensity={4}
          onClick={() => navigate('/analyze')}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <p className="section-label" style={{ marginBottom: '10px' }}>ANALYZE NOW</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: '800', marginBottom: '10px' }}>
                Upload Your Resume
              </h2>
              <p style={{ color: 'var(--text-2)', fontSize: '15px', maxWidth: '500px', lineHeight: 1.6 }}>
                Get an instant AI-powered analysis: skills breakdown, ATS score, improvement tips, salary insights, and personalized career advice.
              </p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '80px', height: '80px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, var(--violet), #4f46e5)',
              boxShadow: '0 8px 32px var(--violet-glow)',
              flexShrink: 0,
              fontSize: '32px',
            }}>
              ↑
            </div>
          </div>
          <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {['PDF supported', 'Instant results', 'Powered by Groq LLM', 'Free to use'].map(tag => (
              <span key={tag} className="chip chip-violet">{tag}</span>
            ))}
          </div>
        </TiltCard>

        {/* History */}
        <div className="anim-fade-up" style={{ animationDelay: '0.3s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <p className="section-label" style={{ marginBottom: '6px' }}>RECENT ANALYSES</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '700' }}>History</h3>
            </div>
            {history.length > 0 && (
              <button onClick={clearHistory} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '13px' }}>
                Clear All
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="glass" style={{ padding: '60px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.4 }}>📂</div>
              <p style={{ color: 'var(--text-3)', fontSize: '15px' }}>No analyses yet. Upload your first resume to get started!</p>
              <button onClick={() => navigate('/analyze')} className="btn btn-primary" style={{ marginTop: '24px' }}>
                Analyze Resume →
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {history.slice().reverse().map((item, i) => (
                <div key={i} className="glass glass-hover" style={{
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
                  cursor: 'default',
                  transition: 'var(--transition)',
                }}>
                  {/* Score bubble */}
                  <div style={{
                    width: '52px', height: '52px',
                    borderRadius: '14px',
                    background: `linear-gradient(135deg, ${scoreColor(item.score)}22, ${scoreColor(item.score)}11)`,
                    border: `2px solid ${scoreColor(item.score)}44`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                    fontFamily: 'var(--font-display)',
                    fontWeight: '800',
                    fontSize: '16px',
                    color: scoreColor(item.score),
                  }}>
                    {item.score}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: '600', fontSize: '15px', color: 'var(--text-1)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name || 'Unknown Candidate'}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                      {item.fileName} · {new Date(item.date).toLocaleDateString()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <span className={`chip chip-${item.score >= 70 ? 'green' : item.score >= 50 ? 'amber' : 'red'}`}>
                      {item.score >= 70 ? 'Strong' : item.score >= 50 ? 'Fair' : 'Weak'}
                    </span>
                    <span className="chip chip-violet">{item.level}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tips row */}
        <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {[
            { title: 'Use a text-based PDF', desc: 'Scanned resumes cannot be parsed. Export from Word or Google Docs.', icon: '💡' },
            { title: 'Keep it 1-2 pages', desc: 'Concise resumes score higher. Focus on impact, not tasks.', icon: '📝' },
            { title: 'Quantify achievements', desc: 'Numbers boost credibility. "Increased sales by 30%" beats "improved sales".', icon: '📈' },
          ].map((tip, i) => (
            <div key={i} className="glass-sm" style={{ padding: '20px' }}>
              <span style={{ fontSize: '22px', display: 'block', marginBottom: '10px' }}>{tip.icon}</span>
              <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '6px', color: 'var(--text-1)' }}>{tip.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-3)', lineHeight: 1.6 }}>{tip.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
