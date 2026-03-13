import Hero from '../components/Hero';
import DevGrid from '../components/DevGrid';
import LanguagesSection from '../components/LanguagesSection';
import PlatformMatrix from '../components/PlatformMatrix';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="grid-bg" style={{ minHeight: '100vh' }}>
      <Hero />
      <DevGrid />
      <LanguagesSection />
      <PlatformMatrix />
      <Footer />
    </main>
  );
}
