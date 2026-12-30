import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndSystem from './components/AboutAndSystem';
import GainsSection from './components/GainsSection';
import WorkbenchSection from './components/WorkbenchSection';
import SamplesSection from './components/SamplesSection';
import SalesAnalysisSection, { type AnalysisTabKey } from './components/SalesAnalysisSection';
import DetailsAndContact, { AudienceSection } from './components/DetailsAndContact';

export default function App() {
  const [activeWorkId, setActiveWorkId] = useState<string>('alici');
  const [activeSampleId, setActiveSampleId] = useState<string>('alici');
  const [activeAnalysisTab, setActiveAnalysisTab] = useState<AnalysisTabKey>('pazarlar');
  const [selectedPath, setSelectedPath] = useState<'yeni' | 'mevcut' | ''>('');
  const [prefilledProcess, setPrefilledProcess] = useState<{ label: string; seq: number } | null>(
    null
  );

  const scrollToId = useCallback((hash: string) => {
    const id = hash.startsWith('#') ? hash.slice(1) : hash;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectWork = useCallback(
    (id: string) => {
      setActiveWorkId(id);
      scrollToId('#neler');
    },
    [scrollToId]
  );

  const handleSelectSample = useCallback(
    (id: string) => {
      setActiveSampleId(id);
      scrollToId('#vaka');
    },
    [scrollToId]
  );

  const handleSelectAnalysis = useCallback(
    (tab: AnalysisTabKey) => {
      setActiveAnalysisTab(tab);
      scrollToId('#analiz');
    },
    [scrollToId]
  );

  const handleChoosePath = useCallback(
    (path: 'yeni' | 'mevcut') => {
      setSelectedPath(path);
      scrollToId('#iletisim');
    },
    [scrollToId]
  );

  const handleRequestSimilar = useCallback(
    (processLabel: string) => {
      setPrefilledProcess((prev) => ({ label: processLabel, seq: (prev?.seq ?? 0) + 1 }));
      scrollToId('#iletisim');
    },
    [scrollToId]
  );

  return (
    <div className="min-h-screen bg-white text-[#0A1A2B]">
      <Navbar onNavigate={scrollToId} />
      <main>
        <Hero onSelectWork={handleSelectWork} onNavigate={scrollToId} />
        <AboutAndSystem />
        <AudienceSection />
        <GainsSection
          onSelectWork={handleSelectWork}
          onSelectSample={handleSelectSample}
          onSelectAnalysis={handleSelectAnalysis}
        />
        <WorkbenchSection
          activeWorkId={activeWorkId}
          onSelectWork={setActiveWorkId}
          onOpenSample={handleSelectSample}
          onRequestSimilar={handleRequestSimilar}
        />
        <SamplesSection
          activeSampleId={activeSampleId}
          onSelectSample={setActiveSampleId}
          onSelectWork={handleSelectWork}
          onChoosePath={handleChoosePath}
          onRequestSimilar={handleRequestSimilar}
        />
        <SalesAnalysisSection
          activeTab={activeAnalysisTab}
          onSelectTab={setActiveAnalysisTab}
          onChoosePath={handleChoosePath}
        />
        <DetailsAndContact
          selectedPath={selectedPath}
          onSelectPath={setSelectedPath}
          onNavigate={scrollToId}
          prefilledProcess={prefilledProcess}
          onRequestPilot={handleRequestSimilar}
        />
      </main>
    </div>
  );
}
