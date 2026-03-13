'use client';
import { useEffect, useRef, useState } from 'react';

const TERMINAL_LINES = [
  '> Initialising DevUniverse v2.0...',
  '> Loading developer archetypes...',
  '> Mapping language ecosystems...',
  '> Rendering platform matrix...',
  '> System ready. Welcome.',
];

export default function Hero() {
  const [lines, setLines]       = useState<string[]>([]);
  const [cursor, setCursor]     = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [done, setDone]         = useState(false);
  const containerRef            = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cursor >= TERMINAL_LINES.length) { setDone(true); return; }
    const line = TERMINAL_LINES[cursor];
    if (charIdx < line.length) {
      const t = setTimeout(() => setCharIdx(i => i + 1), 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLines(l => [...l, line]);
        setCursor(c => c + 1);
        setCharIdx(0);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [cursor, charIdx]);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow behind heading */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 700,
        height: 700,
        background: 'radial-gradient(ellipse, rgba(0,245,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Scan line animation */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute',
          left: 0, right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.3), transparent)',
          animation: 'scanLine 6s linear infinite',
        }}/>
      </div>

      {/* Vertical accent lines */}
      {[10, 25, 75, 90].map((pct, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: 0, bottom: 0,
          left: `${pct}%`,
          width: '1px',
          background: `linear-gradient(180deg, transparent, rgba(255,255,255,0.04), transparent)`,
        }}/>
      ))}

      {/* Tag line */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: 4,
        textTransform: 'uppercase',
        color: 'var(--cyan)',
        marginBottom: 24,
        animation: 'fadeIn 1s ease both',
        animationDelay: '0.2s',
        opacity: 0,
      }}>
        // The Developer Universe
      </div>

      {/* Main heading */}
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(72px, 14vw, 180px)',
        lineHeight: 0.88,
        letterSpacing: '-2px',
        textAlign: 'center',
        color: 'var(--white)',
        animation: 'fadeUp 1s ease both',
        animationDelay: '0.4s',
        opacity: 0,
      }}>
        <span style={{ display: 'block' }}>WHO</span>
        <span style={{
          display: 'block',
          WebkitTextStroke: '2px rgba(255,255,255,0.15)',
          color: 'transparent',
          position: 'relative',
        }}>
          BUILDS
          <span style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, var(--cyan), var(--violet), var(--pink))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% auto',
            animation: 'shimmer 4s linear infinite',
          }}>BUILDS</span>
        </span>
        <span style={{ display: 'block' }}>THE WORLD</span>
      </h1>

      {/* Sub */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(14px, 2vw, 18px)',
        color: 'var(--text)',
        textAlign: 'center',
        maxWidth: 560,
        marginTop: 32,
        lineHeight: 1.7,
        animation: 'fadeUp 1s ease both',
        animationDelay: '0.7s',
        opacity: 0,
      }}>
        6 developer archetypes. 11 programming languages. The platforms, tools, and power moves that
        define each tribe.
      </p>

      {/* Stat bar */}
      <div style={{
        display: 'flex',
        gap: 48,
        marginTop: 64,
        animation: 'fadeUp 1s ease both',
        animationDelay: '0.9s',
        opacity: 0,
      }}>
        {[
          { value: '6', label: 'Dev Types' },
          { value: '11', label: 'Languages' },
          { value: '6', label: 'Platforms' },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 56,
              lineHeight: 1,
              color: 'var(--white)',
            }}>{stat.value}</div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'var(--text)',
              marginTop: 4,
            }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Terminal */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        right: 40,
        width: 360,
        background: 'rgba(10,10,15,0.9)',
        border: '1px solid rgba(0,245,255,0.12)',
        padding: '16px 20px',
        backdropFilter: 'blur(10px)',
        animation: 'fadeIn 1s ease both',
        animationDelay: '1.2s',
        opacity: 0,
      }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>
          ))}
        </div>
        {lines.map((l, i) => (
          <div key={i} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: i === lines.length - 1 && done ? 'var(--cyan)' : 'var(--text)',
            marginBottom: 4,
          }}>{l}</div>
        ))}
        {!done && cursor < TERMINAL_LINES.length && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text)' }}>
            {TERMINAL_LINES[cursor].slice(0, charIdx)}
            <span style={{
              display: 'inline-block',
              width: 8,
              height: 12,
              background: 'var(--cyan)',
              marginLeft: 2,
              verticalAlign: 'middle',
              animation: 'pulseGlow 1s step-end infinite',
            }}/>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        animation: 'fadeIn 2s ease both',
        animationDelay: '2s',
        opacity: 0,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: 'var(--text)',
        }}>Scroll</div>
        <div style={{
          width: 1,
          height: 48,
          background: 'linear-gradient(180deg, var(--text), transparent)',
          animation: 'floatY 2s ease-in-out infinite',
        }}/>
      </div>
    </section>
  );
}
