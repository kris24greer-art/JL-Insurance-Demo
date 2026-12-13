import { useEffect } from 'react';
import { ArrowRight, Check, Flame, MessageSquare, ShieldAlert, X } from 'lucide-react';
import { AGENCY, SMS_TEMPLATES, WILDFIRE_GUIDE } from '../data/agencyData';

interface CoverageGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  onStartWildfireReview: () => void;
}

export function CoverageGuideDrawer({
  open,
  onClose,
  onStartWildfireReview,
}: CoverageGuideDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-[#0f1e33]/55 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#0f1e33]/[0.15] bg-[#faf9f6] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.12] bg-[#0f1e33] px-6 py-5 text-[#f7f5f0]">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#d6b67d]">
              <Flame className="h-3.5 w-3.5" />
              <span>Southern Oregon Policyholder Guide</span>
            </p>
            <h2
              id="guide-drawer-title"
              className="mt-0.5 font-serif-editorial text-2xl font-medium text-[#f7f5f0]"
            >
              Wildfire, renewals &amp; binders
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close wildfire and renewal guide"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-[#e6ecf4] hover:bg-white/10 t-surface cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <p className="type-sm text-[#505b69] leading-relaxed">{WILDFIRE_GUIDE.intro}</p>

          <div className="space-y-4">
            <h3 className="font-serif-editorial text-xl font-medium text-[#0f1e33]">
              If your carrier sent a wildfire non-renewal or rate hike
            </h3>

            {WILDFIRE_GUIDE.nonRenewalSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-lg border border-[#0f1e33]/[0.1] bg-white p-4"
              >
                <p className="type-sm font-semibold text-[#0f1e33]">{step.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#505b69]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#9a7438]/30 bg-[#f2efe8] p-4">
            <p className="inline-flex items-center gap-1.5 type-sm font-semibold text-[#0f1e33]">
              <ShieldAlert className="h-4 w-4 text-[#9a7438]" />
              <span>Why avoid defaulting to the Oregon FAIR Plan?</span>
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#505b69]">
              FAIR Plan dwelling policies settle at actual cash value (not full rebuild cost) and do
              not include personal liability. Let our Grants Pass team shop our admitted Pacific NW
              and specialty markets first.
            </p>
          </div>

          <div className="border-t border-[#0f1e33]/[0.1] pt-5">
            <h3 className="font-serif-editorial text-xl font-medium text-[#0f1e33]">
              Same-day dealership binder checklist
            </h3>
            <p className="mt-1 text-[13.5px] text-[#505b69]">
              Buying a vehicle in Grants Pass or Medford today? Have these three items ready to call
              or text our desk:
            </p>
            <ul className="mt-3 space-y-2">
              {WILDFIRE_GUIDE.dealershipChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#17212e]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7438]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[#0f1e33]/[0.1] bg-[#f2efe8] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartWildfireReview();
            }}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#152d4f] px-5 py-2.5 type-sm font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
          >
            <span>Re-shop a renewal or non-renewal</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <a
            href={SMS_TEMPLATES.wildfire}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-4 py-2 text-[13.5px] font-medium text-[#0f1e33] hover:border-[#0f1e33] tabular t-surface"
          >
            <MessageSquare className="h-4 w-4 text-[#9a7438]" />
            <span>Text a photo of your notice to {AGENCY.smsDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
