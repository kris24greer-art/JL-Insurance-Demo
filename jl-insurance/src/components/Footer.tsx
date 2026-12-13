import { AGENCY, SMS_TEMPLATES } from '../data/agencyData';

interface FooterProps {
  onNavigateSection: (id: string) => void;
  onOpenPortal: () => void;
  onOpenGuide: () => void;
}

export function Footer({ onNavigateSection, onOpenPortal, onOpenGuide }: FooterProps) {
  return (
    <footer className="bg-[#0f1e33] text-[#c6cfdb] pt-14 pb-24 border-t border-[#d6b67d]/20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.12] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-serif-editorial text-xl font-medium text-[#f7f5f0]">{AGENCY.name}</p>
            <p className="mt-2 type-sm text-[#c6cfdb]">
              {AGENCY.fullAddress} · Phone{' '}
              <a
                href={AGENCY.phoneHref}
                className="text-[#f7f5f0] hover:text-[#d6b67d] tabular t-surface"
              >
                {AGENCY.phoneDisplay}
              </a>{' '}
              · Text{' '}
              <a
                href={SMS_TEMPLATES.general}
                className="text-[#d6b67d] hover:text-[#f7f5f0] tabular t-surface"
              >
                {AGENCY.smsDisplay}
              </a>{' '}
              · Fax <span className="tabular">{AGENCY.faxDisplay}</span>
            </p>
            <p className="mt-1 text-[13.5px] text-[#c6cfdb]/80">{AGENCY.hoursSummary}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 type-sm">
            {[
              { id: 'coverage', label: 'Coverage' },
              { id: 'carriers', label: '25+ carriers' },
              { id: 'team', label: 'Team & office' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'quote', label: 'Request a quote' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="text-[#c6cfdb] hover:text-[#f7f5f0] t-surface"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenGuide}
              className="text-[#c6cfdb] hover:text-[#f7f5f0] t-surface cursor-pointer"
            >
              Wildfire &amp; renewal guide
            </button>
            <button
              type="button"
              onClick={onOpenPortal}
              className="font-medium text-[#d6b67d] hover:text-[#f7f5f0] t-surface cursor-pointer"
            >
              Policyholder portal
            </button>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[13px] text-[#c6cfdb]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {AGENCY.name} · Grants Pass, Oregon. Independent Insurance
            Agency since {AGENCY.experienceSince}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={AGENCY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c6cfdb] hover:text-[#f7f5f0] t-surface"
            >
              Facebook
            </a>
            <a
              href={AGENCY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c6cfdb] hover:text-[#f7f5f0] t-surface"
            >
              LinkedIn
            </a>
            <span className="hidden sm:inline text-white/25">·</span>
            <span>Coverage subject to carrier underwriting approval.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
