import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import {
  AGENCY,
  AI_CONCIERGE_CONFIG,
  type QuoteCoverageKey,
} from '../data/agencyData';

interface PrefillShape {
  name?: string;
  phone?: string;
  email?: string;
  serviceType?: string;
  notes?: string;
}

interface ConciergeMessage {
  role: 'assistant' | 'user';
  text: string;
  suggestedAction?: { label: string; tab: string } | null;
  prefillData?: PrefillShape | null;
}

interface AiConciergeDrawerProps {
  onNavigateSection: (sectionId: string) => void;
  onApplyPrefill: (payload: {
    name?: string;
    phone?: string;
    email?: string;
    coverages?: QuoteCoverageKey[];
    notes?: string;
  }) => void;
}

const STORAGE_KEY = 'jl_ai_concierge_history_v2';

function mapServiceTypeToKeys(serviceType?: string): QuoteCoverageKey[] {
  if (!serviceType) return [];
  const s = serviceType.toLowerCase();
  const keys: QuoteCoverageKey[] = [];
  if (s.includes('auto') || s.includes('car') || s.includes('vehicle') || s.includes('dealership')) {
    keys.push('auto');
  }
  if (
    s.includes('home') ||
    s.includes('house') ||
    s.includes('landlord') ||
    s.includes('rent') ||
    s.includes('condo') ||
    s.includes('property') ||
    s.includes('wildfire')
  ) {
    keys.push('home');
  }
  if (
    s.includes('commercial') ||
    s.includes('business') ||
    s.includes('saif') ||
    s.includes('worker') ||
    s.includes('contractor') ||
    s.includes('liability') ||
    s.includes('coi')
  ) {
    keys.push('commercial');
  }
  if (s.includes('boat') || s.includes('rv') || s.includes('moto') || s.includes('trailer')) {
    keys.push('recreation');
  }
  if (s.includes('umbrella') || s.includes('health') || s.includes('aca') || s.includes('life')) {
    keys.push('umbrella');
  }
  return keys;
}

function hasPrefillData(prefill?: PrefillShape | null): boolean {
  if (!prefill) return false;
  return Boolean(
    prefill.name?.trim() ||
      prefill.phone?.trim() ||
      prefill.email?.trim() ||
      prefill.serviceType?.trim() ||
      prefill.notes?.trim()
  );
}

/**
 * Local Grants Pass agency knowledge fallback used seamlessly if the live
 * Cloudflare Worker endpoint is unreachable during offline or sandbox previews.
 */
function buildLocalConciergeReply(prompt: string): ConciergeMessage {
  const lower = prompt.toLowerCase();

  if (lower.includes('dealership') || lower.includes('buying a vehicle') || lower.includes('binder')) {
    return {
      role: 'assistant',
      text: `We handle same-day dealership binders regularly for Grants Pass buyers. Call our desk at ${AGENCY.phoneDisplay} or text the VIN photo to ${AGENCY.smsDisplay}, or click below to pre-fill an urgent Auto quote request so Jeff or Austin can start comparing Travelers, Safeco, and Progressive immediately.`,
      suggestedAction: { label: 'Open quote form', tab: 'quote' },
      prefillData: {
        serviceType: 'Auto',
        notes: 'Buying a vehicle at a dealership today and need a fast same-day binder and ID card.',
      },
    };
  }

  if (
    lower.includes('home') ||
    lower.includes('renewal') ||
    lower.includes('wildfire') ||
    lower.includes('24 carriers') ||
    lower.includes('25 carriers') ||
    lower.includes('landlord')
  ) {
    return {
      role: 'assistant',
      text: 'When a homeowners renewal spikes in Josephine County, a captive agent can only raise your deductible. Because JL Insurance represents 25+ carriers including Oregon Mutual, Safeco, Travelers, Mutual of Enumclaw, Bristol West, and specialty wildfire markets, we re-shop your home and auto bundle once and walk you through bindable options side-by-side.',
      suggestedAction: { label: 'Browse 25+ carriers', tab: 'carriers' },
      prefillData: {
        serviceType: 'Home & Auto',
        notes: 'Homeowners renewal increased; looking to compare home and auto across Oregon carriers.',
      },
    };
  }

  if (
    lower.includes('contractor') ||
    lower.includes('saif') ||
    lower.includes('commercial') ||
    lower.includes('workers') ||
    lower.includes('coi') ||
    lower.includes('gl') ||
    lower.includes('event')
  ) {
    return {
      role: 'assistant',
      text: "We work with Southern Oregon contractors every week on Commercial General Liability, Business Owners Policies, work trucks, special event insurance, and Oregon SAIF or private workers' compensation. Once bound, our Grants Pass team turns around jobsite Certificates of Insurance (COIs) the same morning.",
      suggestedAction: { label: 'See commercial lines', tab: 'coverage' },
      prefillData: {
        serviceType: "Commercial & SAIF Workers' Comp",
        notes: "Southern Oregon contractor requesting General Liability, commercial auto, and SAIF workers' comp comparison.",
      },
    };
  }

  if (lower.includes('boat') || lower.includes('rv') || lower.includes('motorcycle')) {
    return {
      role: 'assistant',
      text: 'We insure Rogue River jet boats, fifth-wheels, motorhomes, motorcycles, and side-by-sides through Foremost, Progressive, Markel, and Hagerty with agreed-value hull and gear options.',
      suggestedAction: { label: 'View specialty lines', tab: 'coverage' },
      prefillData: {
        serviceType: 'Boat, RV & Motorcycle',
        notes: 'Requesting agreed-value quote for Southern Oregon boat, RV, or motorcycle.',
      },
    };
  }

  if (lower.includes('life') || lower.includes('health') || lower.includes('aca') || lower.includes('healthsherpa')) {
    return {
      role: 'assistant',
      text: `We help Oregon families with life insurance (term and permanent options to protect mortgages, income, and college goals) as well as individual and family ACA health plans through HealthSherpa and Healthcare.gov. Call ${AGENCY.phoneDisplay} or text ${AGENCY.smsDisplay}, or pre-fill your quote intake below.`,
      suggestedAction: { label: 'View life & health lines', tab: 'coverage' },
      prefillData: {
        serviceType: 'Umbrella, Life & Health / ACA',
        notes: 'Requesting guidance on Oregon life insurance or ACA health coverage.',
      },
    };
  }

  return {
    role: 'assistant',
    text: `Our Grants Pass producers (Jeff, Austin, Ashton, and Renee) compare 25+ national and Pacific Northwest carriers at no extra cost to you. Call our NE 7th Street desk at ${AGENCY.phoneDisplay} or text ${AGENCY.smsDisplay} (Mon to Wed & Fri 9 AM to 5 PM, Thu 10:30 AM to 5 PM PT), or pre-fill your quote intake below.`,
    suggestedAction: { label: 'Start quote intake', tab: 'quote' },
    prefillData: {
      notes: prompt,
    },
  };
}

export function AiConciergeDrawer({
  onNavigateSection,
  onApplyPrefill,
}: AiConciergeDrawerProps) {
  const [open, setOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [history, setHistory] = useState<ConciergeMessage[]>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ignore storage errors
    }
    return [{ role: 'assistant', text: AI_CONCIERGE_CONFIG.welcomeMessage }];
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-16)));
    } catch {
      // ignore
    }
  }, [history]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    setTimeout(() => inputRef.current?.focus(), 140);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isSending, open]);

  if (!AI_CONCIERGE_CONFIG.enabled) return null;

  const userHasSpoken = history.some((m) => m.role === 'user');

  const sendMessage = async (rawText: string) => {
    const clean = rawText.trim();
    if (!clean || isSending) return;

    const nextHistory: ConciergeMessage[] = [...history, { role: 'user', text: clean }];
    setHistory(nextHistory);
    setInput('');
    setIsSending(true);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(AI_CONCIERGE_CONFIG.workerEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory.slice(-10).map((m) => ({ role: m.role, text: m.text })),
          siteContext: {
            businessName: AGENCY.name,
            location: 'Grants Pass, Oregon (Josephine County & Southern Oregon)',
            phone: AGENCY.phoneDisplay,
            hours: AGENCY.hoursSummary,
            knowledgeBase: AI_CONCIERGE_CONFIG.knowledgeBase,
          },
        }),
      });
      clearTimeout(timeout);

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.reply ||
            `I'm here to help. Call our Grants Pass office at ${AGENCY.phoneDisplay} or use the Request a Quote section.`,
          suggestedAction: data.suggestedAction || null,
          prefillData: data.prefillData || null,
        },
      ]);
    } catch {
      const fallback = buildLocalConciergeReply(clean);
      setHistory((prev) => [...prev, fallback]);
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setHistory([{ role: 'assistant', text: AI_CONCIERGE_CONFIG.welcomeMessage }]);
  };

  const handlePrefillClick = (prefill: PrefillShape) => {
    onApplyPrefill({
      name: prefill.name,
      phone: prefill.phone,
      email: prefill.email,
      coverages: mapServiceTypeToKeys(prefill.serviceType),
      notes: prefill.notes,
    });
    setOpen(false);
    onNavigateSection('quote');
  };

  const normalizeSection = (tab: string) => {
    const clean = tab.replace(/^#/, '').toLowerCase();
    if (clean === 'home') return 'top';
    return clean;
  };

  return (
    <>
      {/* Calm Heritage Navy Floating Concierge Launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open JL Coverage Concierge"
          className={`fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 items-center gap-2 rounded-full border border-[#d6b67d]/70 bg-[#0f1e33] px-3.5 py-2.5 sm:px-5 sm:py-3 text-[13.5px] sm:text-[14px] font-medium text-[#faf9f6] shadow-lg hover:bg-[#172b47] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6b67d] ${
            scrolledPastHero ? 'inline-flex' : 'hidden sm:inline-flex'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#d6b67d] shrink-0"
          />
          <MessageSquare className="h-4 w-4 text-[#d6b67d]" />
          <span className="sm:hidden">{AI_CONCIERGE_CONFIG.mobileLabel}</span>
          <span className="hidden sm:inline">{AI_CONCIERGE_CONFIG.launcherLabel}</span>
        </button>
      )}

      {/* Slide-Over Concierge Drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concierge-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-50 flex justify-end bg-[#0f1e33]/55 backdrop-blur-xs"
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#0f1e33]/[0.18] bg-[#faf9f6] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] bg-[#0f1e33] px-5 py-4 text-[#f7f5f0]">
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#d6b67d]">Instant agency guidance</p>
                <h2
                  id="concierge-title"
                  className="mt-0.5 truncate font-serif-editorial text-xl font-medium text-[#f7f5f0]"
                >
                  {AI_CONCIERGE_CONFIG.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1.5 text-[12.5px] font-medium text-[#dfe5ee] hover:bg-white/10 t-surface cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  aria-label="Close JL Coverage Concierge"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-[#dfe5ee] hover:bg-white/10 t-surface cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto px-5 py-5">
              {history.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-lg px-4 py-3 text-[14px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0f1e33] text-[#faf9f6]'
                        : 'border border-[#0f1e33]/[0.12] bg-white text-[#17212e]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {msg.role === 'assistant' &&
                      (msg.suggestedAction?.tab || hasPrefillData(msg.prefillData)) && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-[#0f1e33]/[0.08] pt-3">
                          {msg.suggestedAction?.tab && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpen(false);
                                onNavigateSection(normalizeSection(msg.suggestedAction!.tab));
                              }}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#9a7438]/50 bg-[#f2efe8] px-3 py-1.5 text-[12.5px] font-medium text-[#0f1e33] hover:border-[#9a7438] t-surface cursor-pointer"
                            >
                              <span>{msg.suggestedAction.label || 'Open section'}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}

                          {hasPrefillData(msg.prefillData) && msg.prefillData && (
                            <button
                              type="button"
                              onClick={() => handlePrefillClick(msg.prefillData!)}
                              className="inline-flex items-center gap-1.5 rounded-md bg-[#152d4f] px-3 py-1.5 text-[12.5px] font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
                            >
                              <span>Auto-fill quote form</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="rounded-lg border border-[#0f1e33]/[0.12] bg-white px-4 py-3 text-[13px] text-[#505b69]">
                    Checking Grants Pass carrier options...
                  </div>
                </div>
              )}
            </div>

            {!userHasSpoken && (
              <div className="space-y-2 border-t border-[#0f1e33]/[0.08] bg-[#f2efe8]/70 px-5 py-3.5">
                <p className="text-[12px] font-medium text-[#505b69]">Common questions</p>
                {AI_CONCIERGE_CONFIG.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="block w-full rounded-md border border-[#0f1e33]/[0.14] bg-white px-3 py-2 text-left text-[13px] font-medium text-[#0f1e33] hover:border-[#9a7438] t-surface cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 border-t border-[#0f1e33]/[0.1] bg-white px-4 py-3.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about coverage, carriers, or quoting..."
                className="flex-1 rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2.5 text-[14px] text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSending}
                aria-label="Send message"
                className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#152d4f] px-4 text-[14px] font-medium text-[#faf9f6] hover:bg-[#0b192c] disabled:opacity-60 t-surface cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
