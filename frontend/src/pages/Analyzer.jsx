import { useState, useRef, useCallback } from 'react';
import api from '../utils/api';
import LoadingOrb from '../components/LoadingOrb';
import AnalysisResult from '../components/AnalysisResult';
import ParticleCanvas from '../components/ParticleCanvas';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const resultRef = useRef(null);

  /* ── File handling ─────────────────────────────────────────────── */
  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== 'application/pdf') {
      setError('Only PDF files are supported. Please convert your resume to PDF.');
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5 MB. Please reduce the file size.');
      return;
    }
    setFile(f);
    setError('');
    setResult(null);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    handleFile(f);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  /* ── Analysis ──────────────────────────────────────────────────── */
  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const { data } = await api.post('/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(data);
      // Scroll to result
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please check your GROQ_API_KEY and try again.');
    }
    setLoading(false);
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setError('');
    setLoading(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-0)', position: 'relative' }}>
      <ParticleCanvas count={50} />

      {/* Orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: 'var(--violet)', top: -100, left: -150, opacity: 0.09, animation: 'floatA 12s ease infinite' }} />
      <div className="orb" style={{ width: 350, height: 350, background: 'var(--cyan)', bottom: -80, right: -80, opacity: 0.07, animation: 'floatB 14s ease infinite' }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p className="section-label" style={{ marginBottom: '14px' }}>AI POWERED</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: '800', lineHeight: 1.1, marginBottom: '14px' }}>
            Resume{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, var(--cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Analyzer
            </span>
          </h1>
          <p style={{ color: 'var(--text-2)', fontSize: '16px', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
            Upload your resume and get a comprehensive AI-powered analysis: score, skills, ATS compatibility, and career advice.
          </p>
        </div>

        {/* Upload card */}
        {!result && (
          <div className="anim-scale-in" style={{ animationDelay: '0.1s' }}>
            {/* Drop zone */}
            <div
              onClick={() => !file && inputRef.current?.click()}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              style={{
                border: `2px dashed ${dragging ? 'var(--violet-bright)' : file ? 'var(--green)' : 'rgba(124,58,237,0.35)'}`,
                borderRadius: 'var(--radius-xl)',
                padding: '60px 40px',
                textAlign: 'center',
                cursor: file ? 'default' : 'pointer',
                background: dragging
                  ? 'rgba(124,58,237,0.08)'
                  : file
                  ? 'rgba(16,185,129,0.05)'
                  : 'rgba(124,58,237,0.04)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Shimmer on drag */}
              {dragging && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.15), transparent)',
                  animation: 'shimmer 1.2s ease infinite',
                }} />
              )}

              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                style={{ display: 'none' }}
                onChange={e => handleFile(e.target.files?.[0])}
              />

              {!file ? (
                <>
                  {/* Upload icon */}
                  <div style={{
                    width: '80px', height: '80px', borderRadius: '20px',
                    background: 'linear-gradient(135deg, var(--violet), #4f46e5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 24px',
                    boxShadow: '0 8px 32px var(--violet-glow)',
                    fontSize: '32px',
                    animation: 'pulse 3s ease infinite',
                  }}>
                    ↑
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '700', marginBottom: '10px', color: 'var(--text-1)' }}>
                    {dragging ? 'Drop it here!' : 'Drop your resume here'}
                  </h3>
                  <p style={{ color: 'var(--text-3)', fontSize: '14px', marginBottom: '20px' }}>
                    or click to browse — PDF only, max 5 MB
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    {['PDF', 'Max 5 MB', 'Text-based'].map(t => (
                      <span key={t} className="chip chip-violet">{t}</span>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* File preview */}
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '18px',
                    background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.1))',
                    border: '2px solid rgba(16,185,129,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                    fontSize: '28px',
                  }}>
                    📄
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '700', marginBottom: '6px', color: 'var(--green)' }}>
                    File ready!
                  </h3>
                  <p style={{ color: 'var(--text-2)', fontSize: '14px', marginBottom: '6px', wordBreak: 'break-all' }}>
                    {file.name}
                  </p>
                  <p style={{ color: 'var(--text-3)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
                    {formatSize(file.size)}
                  </p>
                </>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="alert-error" style={{ marginTop: '16px' }}>
                <span>⚠</span> {error}
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {file && !loading && (
                <>
                  <button className="btn btn-ghost" onClick={reset} style={{ minWidth: '120px' }}>
                    Remove
                  </button>
                  <button className="btn btn-primary" onClick={analyze} style={{ minWidth: '200px', height: '52px', fontSize: '16px' }}>
                    ⚡ Analyze Resume
                  </button>
                </>
              )}
              {!file && (
                <button className="btn btn-secondary" onClick={() => inputRef.current?.click()} style={{ minWidth: '200px', height: '48px' }}>
                  Choose PDF File
                </button>
              )}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="glass anim-scale-in" style={{ marginTop: '24px' }}>
            <LoadingOrb
              message="Analyzing your resume…"
              sub="Running Groq LLaMA — this takes 10-30 seconds"
            />
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div ref={resultRef}>
            {/* Result header bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <div>
                <p className="section-label" style={{ marginBottom: '4px' }}>ANALYSIS COMPLETE</p>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '800' }}>
                  Your Results
                </h2>
              </div>
              <button
                className="btn btn-secondary"
                onClick={reset}
                style={{ gap: '8px' }}
              >
                ↑ Analyze Another
              </button>
            </div>

            <AnalysisResult data={result} fileName={file?.name || 'resume.pdf'} />
          </div>
        )}

        {/* How it works — shown when no file is selected */}
        {!file && !loading && !result && (
          <div style={{ marginTop: '56px' }}>
            <p className="section-label" style={{ textAlign: 'center', marginBottom: '32px' }}>HOW IT WORKS</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              {[
                { step: '01', title: 'Upload PDF', desc: 'Drop your resume file. Text-based PDFs work best.', icon: '📤', color: 'var(--violet-bright)' },
                { step: '02', title: 'AI Parsing', desc: 'We extract structured data from every section.', icon: '🔍', color: 'var(--cyan)' },
                { step: '03', title: 'LLM Analysis', desc: 'Groq LLaMA scores, assesses, and generates insights.', icon: '🤖', color: 'var(--amber)' },
                { step: '04', title: 'Get Results', desc: 'Receive a full report with actionable improvements.', icon: '📊', color: 'var(--green)' },
              ].map((s, i) => (
                <div key={i} className="glass-sm" style={{
                  padding: '24px 20px',
                  textAlign: 'center',
                  animation: `fadeUp 0.5s ease ${0.15 * i}s both`,
                }}>
                  <div style={{ fontSize: '28px', marginBottom: '12px' }}>{s.icon}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: s.color, letterSpacing: '2px', marginBottom: '8px' }}>{s.step}</div>
                  <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '8px', color: 'var(--text-1)' }}>{s.title}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-3)', lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
