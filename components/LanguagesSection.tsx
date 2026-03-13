'use client';
import { useState } from 'react';
import { languages } from '../data/languages';
import { developerTypes } from '../data/developers';
import SectionHeader from './SectionHeader';

export default function LanguagesSection() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedLang = selected ? languages.find(l => l.name === selected) : null;
  const usedBy = selected
    ? developerTypes.filter(d => d.languages.includes(selected))
    : [];

  return (
    <section style={{
      padding: '120px 48px',
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute',
        right: -200, top: '50%',
        transform: 'translateY(-50%)',
        width: 600, height: 600,
        background: 'radial-gradient(ellipse, rgba(155,93,229,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <SectionHeader
          tag="02 — Languages"
          title="Code Languages"
          subtitle="From memory-safe systems code to declarative UI styles — the full linguistic spectrum."
          accent="var(--violet)"
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 2,
          marginTop: 64,
        }}>
          {languages.map((lang, i) => (
            <LangCard
              key={lang.name}
              lang={lang}
              index={i}
              selected={selected === lang.name}
              onClick={() => setSelected(selected === lang.name ? null : lang.name)}
            />
          ))}
        </div>

        {/* Detail panel */}
        {selectedLang && (
          <div style={{
            marginTop: 32,
            background: 'var(--surface2)',
            border: `1px solid ${selectedLang.color}40`,
            padding: '40px 48px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            animation: 'fadeUp 0.4s ease',
            boxShadow: `0 0 60px ${selectedLang.color}10`,
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 52, height: 52,
                  background: `${selectedLang.color}15`,
                  border: `1px solid ${selectedLang.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill={selectedLang.color}>
                    <path d={selectedLang.icon}/>
                  </svg>
                </div>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 32,
                    color: 'var(--white)',
                    letterSpacing: 1,
                  }}>{selectedLang.name.toUpperCase()}</h3>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: 2,
                    color: selectedLang.color,
                    textTransform: 'uppercase',
                  }}>{selectedLang.paradigm}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16 }}>
                {[
                  { label: 'Category', value: selectedLang.category },
                  { label: 'Born', value: selectedLang.year },
                ].map(item => (
                  <div key={item.label} style={{
                    flex: 1,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    padding: '16px',
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: 2, color: 'var(--text)', textTransform: 'uppercase', marginBottom: 6 }}>{item.label}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: selectedLang.color }}>{String(item.value).toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: 'var(--text)',
                marginBottom: 16,
              }}>Used by these developers</div>
              {usedBy.length > 0 ? usedBy.map(dev => (
                <div key={dev.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 16px',
                  background: 'var(--surface)',
                  border: `1px solid ${dev.accent}25`,
                  marginBottom: 6,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: dev.accent, boxShadow: `0 0 8px ${dev.accent}` }}/>
                  <div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, color: 'var(--white)' }}>{dev.title}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: dev.accent, letterSpacing: 1 }}>{dev.subtitle}</div>
                  </div>
                </div>
              )) : (
                <div style={{ color: 'var(--text)', fontSize: 12 }}>No archetypes listed for this language.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function LangCard({ lang, index, selected, onClick }: {
  lang: typeof languages[0]; index: number; selected: boolean; onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '24px',
        background: selected ? `${lang.color}0d` : 'var(--surface2)',
        border: `1px solid ${selected ? lang.color + '50' : 'var(--border)'}`,
        cursor: 'pointer',
        transition: 'all 0.25s',
        animation: 'fadeUp 0.6s ease both',
        animationDelay: `${index * 0.05}s`,
        opacity: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Year watermark */}
      <div style={{
        position: 'absolute', bottom: 10, right: 12,
        fontFamily: 'var(--font-display)',
        fontSize: 40,
        color: lang.color,
        opacity: 0.06,
        lineHeight: 1,
      }}>{lang.year}</div>

      <div style={{
        width: 40, height: 40,
        background: `${lang.color}15`,
        border: `1px solid ${lang.color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 16,
      }}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill={lang.color}>
          <path d={lang.icon}/>
        </svg>
      </div>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 22,
        letterSpacing: 1,
        color: 'var(--white)',
        marginBottom: 4,
      }}>{lang.name.toUpperCase()}</div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 9,
        letterSpacing: 1.5,
        color: lang.color,
        textTransform: 'uppercase',
        marginBottom: 12,
      }}>{lang.paradigm}</div>

      {/* Category pill */}
      <div style={{
        display: 'inline-block',
        fontFamily: 'var(--font-mono)',
        fontSize: 9,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        padding: '3px 8px',
        background: `${lang.color}10`,
        border: `1px solid ${lang.color}25`,
        color: lang.color,
      }}>{lang.category}</div>
    </div>
  );
}
