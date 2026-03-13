export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '48px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 24,
    }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 28,
          letterSpacing: 2,
          color: 'var(--white)',
          marginBottom: 4,
        }}>
          DEV<span style={{ color: 'var(--cyan)' }}>UNIVERSE</span>
          <span style={{ color: 'var(--pink)' }}>.</span>
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: 3,
          color: 'var(--text)',
          textTransform: 'uppercase',
        }}>
          Built by <span style={{ color: 'var(--cyan)' }}>Stellen</span> · Next.js + TypeScript + Tailwind
        </div>
      </div>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {['Next.js 14', 'TypeScript', 'Tailwind CSS', 'React 18', 'CSS Animations'].map(t => (
          <div key={t} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: 1.5,
            padding: '5px 10px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            textTransform: 'uppercase',
          }}>{t}</div>
        ))}
      </div>
    </footer>
  );
}
