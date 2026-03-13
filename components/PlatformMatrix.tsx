'use client';
import { useState } from 'react';
import { developerTypes } from '../data/developers';
import SectionHeader from './SectionHeader';

const ALL_PLATFORMS = ['Web', 'Mobile', 'Desktop', 'Cloud', 'CLI', 'Embedded'];

const PLATFORM_ICONS: Record<string, string> = {
  Web:      'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
  Mobile:   'M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5S10.67 19 11.5 19s1.5.67 1.5 1.5S12.33 22 11.5 22zm4.5-4H7V4h9v14z',
  Desktop:  'M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z',
  Cloud:    'M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z',
  CLI:      'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10l1.41-1.41L11 12.17l-3.59 3.59L6 14.34 8.17 12 6 10zm5 4h6v-2h-6v2z',
  Embedded: 'M7 4v16h10V4H7zm8 14H9V6h6v12zm-3-3c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1z',
};

const PLATFORM_COLORS: Record<string, string> = {
  Web:      '#00f5ff',
  Mobile:   '#f72585',
  Desktop:  '#9b5de5',
  Cloud:    '#4ecdc4',
  CLI:      '#ffd60a',
  Embedded: '#ce422b',
};

export default function PlatformMatrix() {
  const [hoverCell, setHoverCell] = useState<string | null>(null);
  const [activePlatform, setActivePlatform] = useState<string | null>(null);

  return (
    <section style={{
      padding: '120px 48px',
      maxWidth: 1400,
      margin: '0 auto',
    }}>
      <SectionHeader
        tag="03 — Platforms"
        title="Platform Matrix"
        subtitle="Where each developer archetype deploys their craft — the targets of every keystroke."
        accent="var(--pink)"
      />

      {/* Platform legend */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 12,
        marginTop: 48, marginBottom: 48,
      }}>
        {ALL_PLATFORMS.map(plat => (
          <button
            key={plat}
            onClick={() => setActivePlatform(activePlatform === plat ? null : plat)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 18px',
              background: activePlatform === plat ? `${PLATFORM_COLORS[plat]}15` : 'var(--surface)',
              border: `1px solid ${activePlatform === plat ? PLATFORM_COLORS[plat] + '60' : 'var(--border)'}`,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: activePlatform === plat ? PLATFORM_COLORS[plat] : 'var(--text)',
            }}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill={PLATFORM_COLORS[plat]}>
              <path d={PLATFORM_ICONS[plat]}/>
            </svg>
            {plat}
          </button>
        ))}
        {activePlatform && (
          <button onClick={() => setActivePlatform(null)} style={{
            padding: '10px 14px', background: 'transparent',
            border: '1px solid var(--border)', cursor: 'pointer',
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'var(--text)', letterSpacing: 1,
          }}>Clear ×</button>
        )}
      </div>

      {/* Matrix grid */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
          {/* Column headers */}
          <thead>
            <tr>
              <th style={{
                padding: '12px 20px',
                textAlign: 'left',
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--text)',
                borderBottom: '1px solid var(--border)',
                width: 200,
              }}>Developer</th>
              {ALL_PLATFORMS.map(plat => (
                <th key={plat} style={{
                  padding: '12px 16px',
                  textAlign: 'center',
                  borderBottom: `2px solid ${activePlatform === plat ? PLATFORM_COLORS[plat] : 'var(--border)'}`,
                  transition: 'border-color 0.3s',
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill={activePlatform === plat ? PLATFORM_COLORS[plat] : 'var(--text)'} style={{ transition: 'fill 0.2s', opacity: 0.7 }}>
                      <path d={PLATFORM_ICONS[plat]}/>
                    </svg>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9,
                      letterSpacing: 2,
                      textTransform: 'uppercase',
                      color: activePlatform === plat ? PLATFORM_COLORS[plat] : 'var(--text)',
                      transition: 'color 0.2s',
                    }}>{plat}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {developerTypes.map((dev, di) => (
              <tr key={dev.id} style={{
                opacity: activePlatform && !dev.platforms.some(p => p.name === activePlatform) ? 0.3 : 1,
                transition: 'opacity 0.3s',
              }}>
                <td style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: dev.accent,
                      boxShadow: `0 0 8px ${dev.accent}`,
                      flexShrink: 0,
                    }}/>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-body)',
                        fontWeight: 800,
                        fontSize: 13,
                        color: 'var(--white)',
                      }}>{dev.title}</div>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 9,
                        color: dev.accent,
                        letterSpacing: 1,
                        marginTop: 2,
                      }}>{dev.id}</div>
                    </div>
                  </div>
                </td>
                {ALL_PLATFORMS.map(plat => {
                  const has = dev.platforms.some(p => p.name === plat);
                  const cellKey = `${dev.id}-${plat}`;
                  const isHovered = hoverCell === cellKey;
                  return (
                    <td
                      key={plat}
                      onMouseEnter={() => setHoverCell(cellKey)}
                      onMouseLeave={() => setHoverCell(null)}
                      style={{
                        padding: '16px',
                        textAlign: 'center',
                        borderBottom: '1px solid var(--border)',
                        background: isHovered && has ? `${PLATFORM_COLORS[plat]}10` : 'transparent',
                        transition: 'background 0.2s',
                      }}
                    >
                      {has ? (
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 28, height: 28,
                          background: `${PLATFORM_COLORS[plat]}15`,
                          border: `1px solid ${PLATFORM_COLORS[plat]}50`,
                          transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                          transition: 'transform 0.2s',
                        }}>
                          <svg viewBox="0 0 24 24" width="12" height="12" fill={PLATFORM_COLORS[plat]}>
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                          </svg>
                        </div>
                      ) : (
                        <div style={{
                          display: 'inline-block',
                          width: 16, height: 1,
                          background: 'var(--border)',
                        }}/>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Platform descriptions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 2,
        marginTop: 2,
      }}>
        {ALL_PLATFORMS.map(plat => {
          const count = developerTypes.filter(d => d.platforms.some(p => p.name === plat)).length;
          return (
            <div key={plat} style={{
              padding: '20px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', gap: 8,
            }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill={PLATFORM_COLORS[plat]} style={{ opacity: 0.7 }}>
                <path d={PLATFORM_ICONS[plat]}/>
              </svg>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                color: 'var(--white)',
                letterSpacing: 1,
              }}>{plat.toUpperCase()}</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: PLATFORM_COLORS[plat],
              }}>{count} dev type{count !== 1 ? 's' : ''}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
