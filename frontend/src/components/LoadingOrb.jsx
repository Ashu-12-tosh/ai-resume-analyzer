export default function LoadingOrb({ message = 'Analyzing your resume…', sub = 'Running AI models' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '32px',
      padding: '60px 40px',
    }}>
      {/* Orbiting rings */}
      <div style={{ position: 'relative', width: '120px', height: '120px' }}>
        {/* Core */}
        <div style={{
          position: 'absolute',
          inset: '35px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--violet-bright), var(--violet))',
          boxShadow: '0 0 30px var(--violet-glow), 0 0 60px var(--violet-glow)',
          animation: 'pulse 2s ease infinite',
        }} />

        {/* Ring 1 */}
        <div style={{
          position: 'absolute',
          inset: '10px',
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: 'var(--violet-bright)',
          borderRightColor: 'var(--violet-bright)',
          animation: 'spin 1.2s linear infinite',
        }} />

        {/* Ring 2 */}
        <div style={{
          position: 'absolute',
          inset: '20px',
          borderRadius: '50%',
          border: '1.5px solid transparent',
          borderBottomColor: 'var(--cyan)',
          borderLeftColor: 'var(--cyan)',
          animation: 'spin 1.8s linear infinite reverse',
        }} />

        {/* Dot on ring 1 */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '50%',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: 'var(--violet-bright)',
          transform: 'translateX(-50%)',
          boxShadow: '0 0 10px var(--violet-bright)',
          animation: 'orbit 1.2s linear infinite',
          transformOrigin: '50% 50px',
        }} />
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '18px',
          fontWeight: '700',
          color: 'var(--text-1)',
          marginBottom: '8px',
        }}>
          {message}
        </p>
        <p style={{
          fontSize: '13px',
          color: 'var(--text-3)',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.5px',
        }}>
          {sub}
        </p>
      </div>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--violet-bright)',
              animation: `pulse 1.4s ease ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Steps */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%',
        maxWidth: '320px',
      }}>
        {[
          'Extracting resume data',
          'Running NLP analysis',
          'Scoring ATS compatibility',
          'Generating insights',
        ].map((step, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            opacity: 0.7,
            animation: `fadeUp 0.5s ease ${0.3 + i * 0.15}s both`,
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '1.5px solid var(--violet)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              animation: `pulse 2s ease ${i * 0.5}s infinite`,
            }}>
              <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--violet-bright)',
              }} />
            </div>
            <span style={{ fontSize: '13px', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
