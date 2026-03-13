interface Props {
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
}

export default function SectionHeader({ tag, title, subtitle, accent }: Props) {
  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: 4,
        textTransform: 'uppercase',
        color: accent,
        marginBottom: 16,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 24, height: 1, background: accent }}/>
        {tag}
      </div>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(52px, 8vw, 100px)',
        lineHeight: 0.9,
        letterSpacing: '-1px',
        color: 'var(--white)',
        marginBottom: 20,
      }}>{title.toUpperCase()}</h2>
      <p style={{
        fontSize: 15,
        color: 'var(--text)',
        lineHeight: 1.8,
        maxWidth: 500,
      }}>{subtitle}</p>
    </div>
  );
}
