import DevCard from './DevCard';
import { developerTypes } from '../data/developers';
import SectionHeader from './SectionHeader';

export default function DevGrid() {
  return (
    <section style={{ padding: '120px 48px', maxWidth: 1400, margin: '0 auto' }}>
      <SectionHeader
        tag="01 — Archetypes"
        title="Developer Types"
        subtitle="Every codebase is built by one of these six archetypes. Which one are you?"
        accent="var(--cyan)"
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
        gap: 2,
        marginTop: 64,
      }}>
        {developerTypes.map((dev, i) => (
          <DevCard key={dev.id} dev={dev} index={i} />
        ))}
      </div>
    </section>
  );
}
