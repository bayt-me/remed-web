import { Theme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Download from './components/Download';
import Footer from './components/Footer';

export default function App() {
  return (
    <Theme theme={neutralTheme}>
      <div className="min-h-screen bg-surface">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Download />
        </main>
        <Footer />
      </div>
    </Theme>
  );
}
