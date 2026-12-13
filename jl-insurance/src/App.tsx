import { useEffect, useState } from 'react';
import { AiConciergeDrawer } from './components/AiConciergeDrawer';
import { CarriersSection } from './components/CarriersSection';
import { CoverageGuideDrawer } from './components/CoverageGuideDrawer';
import { CoverageSection } from './components/CoverageSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PolicyholderPortalModal } from './components/PolicyholderPortalModal';
import {
  QuoteIntakeSection,
  type QuotePrefillPayload,
} from './components/QuoteIntakeSection';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';
import { TeamAndOfficeSection } from './components/TeamAndOfficeSection';
import {
  CALLBACK_WINDOWS,
  getPacificOfficeStatus,
  type OfficeStatus,
  type QuoteCoverageKey,
  type UrgentFastLane,
} from './data/agencyData';

export default function App() {
  const [officeStatus, setOfficeStatus] = useState<OfficeStatus>(() => getPacificOfficeStatus());
  const [portalOpen, setPortalOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefillPayload | undefined>(undefined);

  useEffect(() => {
    const timer = setInterval(() => {
      setOfficeStatus(getPacificOfficeStatus());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  const navigateToSection = (id: string) => {
    const clean = id.replace(/^#/, '').toLowerCase();
    if (clean === 'top' || clean === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(clean);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (hash && hash !== 'home') {
      setTimeout(() => navigateToSection(hash), 80);
    }
  }, []);

  const handleQuoteCoverage = (key: QuoteCoverageKey) => {
    setQuotePrefill({ coverages: [key], nonce: Date.now() });
    navigateToSection('quote');
  };

  const handleSelectAdvisor = (advisorName: string) => {
    setQuotePrefill({ advisor: advisorName, nonce: Date.now() });
    navigateToSection('quote');
  };

  const handleStartWildfireReview = () => {
    setQuotePrefill({
      coverages: ['home', 'auto'],
      notes:
        'Received a homeowners renewal increase or wildfire non-renewal notice (ORS 742.277) and would like a 25-carrier comparison.',
      nonce: Date.now(),
    });
    navigateToSection('quote');
  };

  const handleSelectFastLane = (laneId: UrgentFastLane['id']) => {
    if (laneId === 'dealership') {
      setQuotePrefill({
        coverages: ['auto'],
        callbackWindow: CALLBACK_WINDOWS[3],
        notes: 'At a dealership or closing table today and need a same-day binder and proof of coverage.',
        nonce: Date.now(),
      });
      navigateToSection('quote');
      return;
    }

    if (laneId === 'wildfire') {
      setGuideOpen(true);
      return;
    }

    setQuotePrefill({
      coverages: ['commercial'],
      notes: "Southern Oregon business / contractor needing commercial liability, SAIF workers' comp, or jobsite COIs.",
      nonce: Date.now(),
    });
    navigateToSection('quote');
  };

  const handleAiPrefill = (payload: {
    name?: string;
    phone?: string;
    email?: string;
    coverages?: QuoteCoverageKey[];
    notes?: string;
  }) => {
    setQuotePrefill({ ...payload, nonce: Date.now() });
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#17212e]">
      <Header
        officeStatus={officeStatus}
        onNavigateSection={navigateToSection}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main>
        <Hero
          onStartQuote={() => navigateToSection('quote')}
          onSelectFastLane={handleSelectFastLane}
        />
        <CoverageSection onQuoteCoverage={handleQuoteCoverage} />
        <CarriersSection />
        <TeamAndOfficeSection
          officeStatus={officeStatus}
          onSelectAdvisor={handleSelectAdvisor}
        />
        <ReviewsAndFaqSection />
        <QuoteIntakeSection prefill={quotePrefill} />
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <CoverageGuideDrawer
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        onStartWildfireReview={handleStartWildfireReview}
      />

      <PolicyholderPortalModal open={portalOpen} onClose={() => setPortalOpen(false)} />

      <AiConciergeDrawer
        onNavigateSection={navigateToSection}
        onApplyPrefill={handleAiPrefill}
      />
    </div>
  );
}
