import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ParticleCanvas from '../components/ParticleCanvas';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg-0)',
    }}>
      <ParticleCanvas count={60} />

      {/* Background orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: 'var(--violet)', top: -150, right: -100, opacity: 0.12, animation: 'floatA 10s ease infinite' }} />
      <div className="orb" style={{ width: 350, height: 350, background: 'var(--cyan)', bottom: -100, left: -80, opacity: 0.08, animation: 'floatB 12s ease infinite' }} />

      {/* Left Panel - Branding */}
      <div className="hide-mobile" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
        position: 'relative',
        zIndex: 2,
        borderRight: '1px solid var(--border)',
      }}>
        {/* Animated logo */}
        <div style={{ position: 'relative', marginBottom: '48px' }}>
          <div style={{
            width: '100px', height: '100px',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, var(--violet), #312e81)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 60px var(--violet-glow)',
            animation: 'pulse 3s ease infinite',
          }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <path d="M9 12h6M9 16h6M9 8h6M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          {/* Orbiting dot */}
          <div style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: '12px', height: '12px',
            borderRadius: '50%',
            background: 'var(--cyan)',
            boxShadow: '0 0 12px var(--cyan)',
            marginTop: '-6px', marginLeft: '-6px',
            animation: 'orbit 3s linear infinite',
          }} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '40px',
          fontWeight: '800',
          textAlign: 'center',
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #a78bfa, var(--cyan))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1.1,
        }}>
          RESUME AI
        </h1>

        <p style={{ color: 'var(--text-2)', fontSize: '16px', textAlign: 'center', maxWidth: '320px', lineHeight: 1.7 }}>
          Intelligent resume analysis powered by advanced AI models. Get actionable insights in seconds.
        </p>

        {/* Feature list */}
        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { icon: '⚡', text: 'Instant AI-powered analysis' },
            { icon: '🎯', text: 'ATS compatibility scoring' },
            { icon: '📊', text: 'Detailed skills assessment' },
            { icon: '🚀', text: 'Personalized career advice' },
          ].map((f, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '12px 20px',
              background: 'rgba(124,58,237,0.07)',
              borderRadius: '12px',
              border: '1px solid var(--border)',
              animation: `fadeUp 0.5s ease ${0.1 * i}s both`,
            }}>
              <span style={{ fontSize: '20px' }}>{f.icon}</span>
              <span style={{ color: 'var(--text-2)', fontSize: '14px' }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div className="glass anim-fade-up" style={{ width: '100%', maxWidth: '420px', padding: '48px 40px' }}>
          {/* Header */}
          <div style={{ marginBottom: '36px' }}>
            <p className="section-label" style={{ marginBottom: '12px' }}>WELCOME BACK</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: '800', color: 'var(--text-1)' }}>
              Sign In
            </h2>
            <p style={{ color: 'var(--text-2)', marginTop: '8px', fontSize: '14px' }}>
              Continue your resume analysis journey
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="alert-error" style={{ marginBottom: '24px' }}>
              <span>⚠</span> {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                className="input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <input
                className="input"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', height: '52px', fontSize: '16px', marginTop: '4px' }}
              disabled={loading}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />
                  Signing in…
                </span>
              ) : 'Sign In →'}
            </button>
          </form>

          <div className="divider" />

          <p style={{ textAlign: 'center', color: 'var(--text-3)', fontSize: '14px' }}>
            No account yet?{' '}
            <Link to="/signup" style={{ color: 'var(--violet-bright)', fontWeight: '600', textDecoration: 'none' }}>
              Create one →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
