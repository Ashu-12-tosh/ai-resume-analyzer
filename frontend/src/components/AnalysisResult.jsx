import { useEffect, useRef } from 'react';
import TiltCard from './TiltCard';

/* ── Circular score ring ────────────────────────────────────────────────── */
function ScoreRing({ score, size = 120, strokeWidth = 10, label = 'Score' }) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : score >= 40 ? '#22d3ee' : '#ef4444';

  return (
    <div style={{ textAlign: 'center', position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 12px ${color}60)` }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round" fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: size > 100 ? '26px' : '18px', fontWeight: '800', color, lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: '10px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.5px', marginTop: '2px' }}>{label}</div>
      </div>
    </div>
  );
}

/* ── Score bar ──────────────────────────────────────────────────────────── */
function ScoreBar({ label, score, feedback }) {
  const color = score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--amber)' : score >= 40 ? 'var(--cyan)' : 'var(--red)';
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-2)', textTransform: 'capitalize' }}>{label}</span>
        <span style={{ fontSize: '13px', fontWeight: '700', color, fontFamily: 'var(--font-mono)' }}>{score}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${score}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }} />
      </div>
      {feedback && <p style={{ fontSize: '12px', color: 'var(--text-3)', marginTop: '6px', lineHeight: 1.5 }}>{feedback}</p>}
    </div>
  );
}

/* ── AnalysisResult ─────────────────────────────────────────────────────── */
export default function AnalysisResult({ data, fileName }) {
  const { analysis } = data;
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    // Save to localStorage history
    const stored = localStorage.getItem('resumeHistory');
    let history = [];
    try { history = JSON.parse(stored || '[]'); } catch {}
    history.push({
      name: analysis.candidateName,
      score: analysis.overallScore,
      level: analysis.experienceLevel,
      fileName: fileName,
      date: data.analyzedAt || new Date().toISOString(),
    });
    localStorage.setItem('resumeHistory', JSON.stringify(history.slice(-20)));
  }, []);

  const levelColors = { Fresher: 'chip-cyan', Junior: 'chip-violet', 'Mid-Level': 'chip-amber', Senior: 'chip-green', Expert: 'chip-pink' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeUp 0.6s ease both' }}>

      {/* ── Hero: Score + Overview ─────────────────────────────── */}
      <div className="glass scan-effect" style={{
        padding: '36px',
        background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(34,211,238,0.05))',
        border: '1px solid rgba(124,58,237,0.25)',
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center' }}>
          {/* Score rings */}
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            <ScoreRing score={analysis.overallScore} size={130} label="OVERALL" />
            <ScoreRing score={analysis.atsScore} size={100} strokeWidth={8} label="ATS" />
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: '800', color: 'var(--text-1)' }}>
                {analysis.candidateName}
              </h2>
              <span className={`chip ${levelColors[analysis.experienceLevel] || 'chip-violet'}`}>
                {analysis.experienceLevel}
              </span>
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: '14px', lineHeight: 1.7, marginBottom: '16px', maxWidth: '500px' }}>
              {analysis.summary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {analysis.currentRole !== 'N/A' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-2)' }}>
                  <span>💼</span> {analysis.currentRole}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-2)' }}>
                <span>⏳</span> {analysis.totalExperience}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-2)' }}>
                <span>🎓</span> {analysis.educationLevel}
              </div>
              {analysis.salaryInsight && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--green)' }}>
                  <span>💰</span> {analysis.salaryInsight}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* File meta */}
        <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
            📄 {fileName} · {data.pageCount} page{data.pageCount !== 1 ? 's' : ''} · {data.wordCount?.toLocaleString()} words
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
            🕐 {new Date(data.analyzedAt).toLocaleString()}
          </span>
        </div>
      </div>

      {/* ── Three-column grid ──────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>

        {/* Strengths */}
        <div className="glass" style={{ padding: '28px' }}>
          <p className="section-label" style={{ marginBottom: '16px', color: 'var(--green)' }}>STRENGTHS</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(analysis.strengths || []).map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--green)' }}>✓</span>
                </div>
                <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.6 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Improvements */}
        <div className="glass" style={{ padding: '28px' }}>
          <p className="section-label" style={{ marginBottom: '16px', color: 'var(--amber)' }}>IMPROVEMENTS</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(analysis.improvements || []).map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--amber)' }}>→</span>
                </div>
                <span style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.6 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section Scores */}
        <div className="glass" style={{ padding: '28px' }}>
          <p className="section-label" style={{ marginBottom: '16px' }}>SECTION SCORES</p>
          {Object.entries(analysis.sections || {}).map(([key, val]) => (
            <ScoreBar key={key} label={key} score={val.score} feedback={val.feedback} />
          ))}
        </div>
      </div>

      {/* ── Skills ──────────────────────────────────────────────── */}
      <div className="glass" style={{ padding: '28px' }}>
        <p className="section-label" style={{ marginBottom: '20px' }}>SKILLS PROFILE</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {[
            { label: '⚙️ Technical', key: 'technical', cls: 'chip-violet' },
            { label: '🧠 Soft Skills', key: 'soft', cls: 'chip-cyan' },
            { label: '🛠 Tools', key: 'tools', cls: 'chip-amber' },
            { label: '❌ Missing', key: 'missing', cls: 'chip-red' },
          ].map(({ label, key, cls }) => (
            <div key={key}>
              <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-2)', marginBottom: '10px' }}>{label}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(analysis.skills?.[key] || []).length > 0
                  ? (analysis.skills[key]).map((s, i) => <span key={i} className={`chip ${cls}`}>{s}</span>)
                  : <span style={{ fontSize: '13px', color: 'var(--text-3)' }}>—</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ATS + Roles ──────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* ATS */}
        <div className="glass" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <p className="section-label">ATS ANALYSIS</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className={`chip ${analysis.atsScore >= 70 ? 'chip-green' : 'chip-amber'}`}>
                Score: {analysis.atsScore}
              </span>
              <span className="chip chip-violet">Density: {analysis.atsKeywordDensity}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {(analysis.atsTips || []).map((tip, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', padding: '12px', background: 'rgba(34,211,238,0.05)', borderRadius: 'var(--radius-s)', border: '1px solid rgba(34,211,238,0.1)' }}>
                <span style={{ color: 'var(--cyan)', fontSize: '14px', flexShrink: 0 }}>→</span>
                <span style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: 1.6 }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Roles + Industries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass" style={{ padding: '28px' }}>
            <p className="section-label" style={{ marginBottom: '14px' }}>RECOMMENDED ROLES</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {(analysis.recommendedRoles || []).map((r, i) => (
                <span key={i} className="chip chip-violet" style={{ fontSize: '13px', padding: '6px 14px' }}>{r}</span>
              ))}
            </div>
          </div>

          {(analysis.industryFit || []).length > 0 && (
            <div className="glass" style={{ padding: '28px' }}>
              <p className="section-label" style={{ marginBottom: '14px' }}>INDUSTRY FIT</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(analysis.industryFit).map((r, i) => (
                  <span key={i} className="chip chip-cyan" style={{ fontSize: '13px', padding: '6px 14px' }}>{r}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Certifications + Red Flags ────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {(analysis.certificationSuggestions || []).length > 0 && (
          <div className="glass" style={{ padding: '28px' }}>
            <p className="section-label" style={{ marginBottom: '14px', color: 'var(--cyan)' }}>CERTIFICATIONS TO PURSUE</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {(analysis.certificationSuggestions).map((c, i) => (
                <span key={i} className="chip chip-cyan">{c}</span>
              ))}
            </div>
          </div>
        )}

        {(analysis.redFlags || []).length > 0 && (
          <div className="glass" style={{ padding: '28px' }}>
            <p className="section-label" style={{ marginBottom: '14px', color: 'var(--red)' }}>RED FLAGS</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(analysis.redFlags).map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--red)', flexShrink: 0 }}>⚠</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: 1.6 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Career Advice ─────────────────────────────────────────── */}
      {analysis.careerAdvice && (
        <TiltCard className="glass" style={{ padding: '32px' }} intensity={3}>
          <p className="section-label" style={{ marginBottom: '14px', color: 'var(--violet-bright)' }}>🤖 AI CAREER ADVICE</p>
          <p style={{
            fontSize: '16px', lineHeight: 1.8, color: 'var(--text-2)',
            borderLeft: '3px solid var(--violet)',
            paddingLeft: '20px',
            fontStyle: 'italic',
          }}>
            {analysis.careerAdvice}
          </p>
        </TiltCard>
      )}
    </div>
  );
}
