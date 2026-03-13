'use client';
import { useState } from 'react';
import { DeveloperType } from '../types';
import { languages } from '../data/languages';

interface Props { dev: DeveloperType; index: number; }

export default function DevCard({ dev, index }: Props) {
  const [hovered, setHovered] = useState(false);
  const [activeTab, setActiveTab] = useState<'languages'|'tools'|'traits'>('languages');

  const devLangs = dev.languages
    .map(name => languages.find(l => l.name === name))
    .filter(Boolean);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        background: hovered
          ? `linear-gradient(135deg, rgba(${hexToRgb(dev.accent)},0.06), var(--surface2))`
          : 'var(--surface)',
        border: `1px solid ${hovered ? dev.accent + '40' : 'var(--border)'}`,
        padding: '36px 32px',
        cursor: 'default',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? `0 20px 60px rgba(${hexToRgb(dev.accent)},0.1)` : 'none',
        animation: 'fadeUp 0.8s ease both',
        animationDelay: `${index * 0.1}s`,
        opacity: 0,
        overflow: 'hidden',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, ${dev.accent}, ${dev.secondaryAccent})`,
        transform: hovered ? 'scaleX(1)' : 'scaleX(0.3)',
        transformOrigin: 'left',
        transition: 'transform 0.4s ease',
      }}/>

      {/* Corner decoration */}
      <div style={{
        position: 'absolute',
        top: 0, right: 0,
        width: 60, height: 60,
        borderLeft: `1px solid ${dev.accent}20`,
        borderBottom: `1px solid ${dev.accent}20`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }}/>

      {/* Index */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 72,
        lineHeight: 1,
        color: dev.accent,
        opacity: 0.12,
        position: 'absolute',
        top: 20, right: 28,
        transition: 'opacity 0.3s',
        ...(hovered ? { opacity: 0.2 } : {}),
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Icon — platform circles */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {dev.platforms.map(p => (
          <div key={p.name} style={{
            width: 32, height: 32,
            background: `rgba(${hexToRgb(dev.accent)},0.1)`,
            border: `1px solid ${dev.accent}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
            ...(hovered ? { background: `rgba(${hexToRgb(dev.accent)},0.2)`, border: `1px solid ${dev.accent}60` } : {}),
          }}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill={dev.accent} style={{ opacity: 0.8 }}>
              <path d={p.icon}/>
            </svg>
          </div>
        ))}
      </div>

      {/* Title */}
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 36,
        lineHeight: 1,
        letterSpacing: 1,
        color: 'var(--white)',
        marginBottom: 4,
      }}>{dev.title.toUpperCase()}</h2>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: 2,
        color: dev.accent,
        marginBottom: 16,
        textTransform: 'uppercase',
      }}>{dev.subtitle}</div>

      <p style={{
        fontSize: 13,
        color: 'var(--text)',
        lineHeight: 1.7,
        marginBottom: 28,
      }}>{dev.description}</p>

      {/* Stack badge */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: 1,
        color: dev.secondaryAccent,
        background: `rgba(${hexToRgb(dev.secondaryAccent)},0.08)`,
        border: `1px solid ${dev.secondaryAccent}25`,
        padding: '6px 12px',
        marginBottom: 24,
        display: 'inline-block',
      }}>
        {dev.stack}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
        {(['languages','tools','traits'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: 2,
            textTransform: 'uppercase',
            padding: '5px 10px',
            background: activeTab === tab ? `rgba(${hexToRgb(dev.accent)},0.15)` : 'transparent',
            border: `1px solid ${activeTab === tab ? dev.accent + '50' : 'var(--border)'}`,
            color: activeTab === tab ? dev.accent : 'var(--text)',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}>{tab}</button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ minHeight: 80 }}>
        {activeTab === 'languages' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {devLangs.map(lang => lang && (
              <div key={lang.name} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                transition: 'border-color 0.2s',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill={lang.color}>
                  <path d={lang.icon}/>
                </svg>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: lang.color,
                }}>{lang.name}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tools' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {dev.tools.map(tool => (
              <span key={tool} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: 0.5,
                color: 'var(--text)',
                background: 'var(--surface2)',
                border: '1px solid var(--border)',
                padding: '4px 10px',
              }}>{tool}</span>
            ))}
          </div>
        )}

        {activeTab === 'traits' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {dev.traits.map((trait, i) => (
              <div key={trait} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                animation: 'slideRight 0.3s ease both',
                animationDelay: `${i * 0.05}s`,
              }}>
                <div style={{
                  width: 20, height: 1,
                  background: `linear-gradient(90deg, ${dev.accent}, transparent)`,
                }}/>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-bright)',
                }}>{trait}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Power move */}
      <div style={{
        marginTop: 24,
        paddingTop: 20,
        borderTop: `1px solid ${hovered ? dev.accent + '25' : 'var(--border)'}`,
        transition: 'border-color 0.3s',
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: dev.accent,
          marginBottom: 6,
        }}>Power Move</div>
        <div style={{
          fontSize: 12,
          color: 'var(--text-bright)',
          lineHeight: 1.6,
          fontStyle: 'italic',
        }}>"{dev.powerMove}"</div>
      </div>
    </article>
  );
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `${r},${g},${b}`;
}
