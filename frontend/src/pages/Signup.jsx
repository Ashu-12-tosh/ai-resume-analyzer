import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ParticleCanvas from '../components/ParticleCanvas';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await signup(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    }
    setLoading(false);
  };

  const passwordStrength = (pw) => {
    if (!pw) return { level: 0, label: '', color: 'transparent' };
    if (pw.length < 6) return { level: 1, label: 'Weak', color: 'var(--red)' };
    if (pw.length < 10 || !/[A-Z]/.test(pw)) return { level: 2, label: 'Fair', color: 'var(--amber)' };
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) return { level: 4, label: 'Strong', color: 'var(--green)' };
    return { level: 3, label: 'Good', color: 'var(--cyan)' };
  };

  const strength = passwordStrength(form.password);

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
      <div className="orb" style={{ width: 450, height: 450, background: 'var(--cyan)', top: -100, left: -100, opacity: 0.08, animation: 'floatA 12s ease infinite' }} />
      <div className="orb" style={{ width: 300, height: 300, background: 'var(--violet)', bottom: -80, right: -60, opacity: 0.12, animation: 'floatB 9s ease infinite' }} />

      {/* Right - Branding */}
      <div className="hide-mobile" style={{
        flex: 1, order: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
        position: 'relative',
        zIndex: 2,
        borderLeft: '1px solid var(--border)',
      }}>
        {/* Stats */}
        <p className="section-label" style={{ marginBottom: '32px' }}>TRUSTED BY PROFESSIONALS</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '360px' }}>
          {[
            { num: '10K+', label: 'Resumes Analyzed', icon: '📄' },
            { num: '92%', label: 'ATS Pass Rate Improved', icon: '🎯' },
            { num: '4.9★', label: 'Average Rating', icon: '⭐' },
          ].map((stat, i) => (
            <div key={i} className="glass-sm" style={{
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              animation: `fadeUp 0.5s ease ${0.1 * i}s both`,
            }}>
              <span style={{ fontSize: '28px' }}>{stat.icon}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '800', color: 'var(--text-1)' }}>
                  {stat.num}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-2)' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '40px',
          padding: '24px',
          background: 'rgba(34,211,238,0.06)',
          border: '1px solid rgba(34,211,238,0.2)',
          borderRadius: 'var(--radius-l)',
          maxWidth: '360px',
          width: '100%',
        }}>
          <p style={{ fontSize: '14px', color: 'var(--text-2)', lineHeight: 1.7, fontStyle: 'italic' }}>
            "ResumeAI helped me identify gaps in my resume and land a senior role at a top tech company. The AI insights were incredibly specific and actionable."
          </p>
          <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--cyan)', fontWeight: '600' }}>
            — Alex M., Senior Engineer
          </p>
        </div>
      </div>

      {/* Left - Form */}
      <div style={{
        flex: 1, order: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div className="glass anim-fade-up" style={{ width: '100%', maxWidth: '420px', padding: '48px 40px' }}>
          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <p className="section-label" style={{ marginBottom: '12px' }}>GET STARTED</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: '800', color: 'var(--text-1)' }}>
              Create Account
            </h2>
            <p style={{ color: 'var(--text-2)', marginTop: '8px', fontSize: '14px' }}>
              Start analyzing resumes with AI for free
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="alert-error" style={{ marginBottom: '24px' }}>
              <span>⚠</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input className="input" type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required autoComplete="name" />
            </div>

            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input className="input" type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required autoComplete="email" />
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <input className="input" type="password" name="password" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required autoComplete="new-password" />
              {/* Strength bar */}
              {form.password && (
                <div style={{ marginTop: '8px' }}>
                  <div className="progress-track">
                    <div className="progress-fill" style={{
                      width: `${(strength.level / 4) * 100}%`,
                      background: strength.color,
                    }} />
                  </div>
                  <span style={{ fontSize: '11px', color: strength.color, marginTop: '4px', display: 'block', fontFamily: 'var(--font-mono)' }}>
                    {strength.label}
                  </span>
                </div>
              )}
            </div>

            <div className="input-group">
              <label className="input-label">Confirm Password</label>
              <input
                className="input"
                type="password"
                name="confirm"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={handleChange}
                required
                autoComplete="new-password"
                style={form.confirm && form.confirm !== form.password ? { borderColor: 'var(--red)' } : {}}
              />
              {form.confirm && form.confirm !== form.password && (
                <span style={{ fontSize: '12px', color: '#f87171', marginTop: '4px', display: 'block' }}>Passwords don't match</span>
              )}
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
                  Creating account…
                </span>
              ) : 'Create Account →'}
            </button>
          </form>

          <div className="divider" />

          <p style={{ textAlign: 'center', color: 'var(--text-3)', fontSize: '14px' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--violet-bright)', fontWeight: '600', textDecoration: 'none' }}>
              Sign in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
