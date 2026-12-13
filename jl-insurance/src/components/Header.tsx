import { useState } from 'react';
import { Flame, Lock, Menu, MessageSquare, Phone, X } from 'lucide-react';
import { AGENCY, SMS_TEMPLATES, type OfficeStatus } from '../data/agencyData';

interface HeaderProps {
  officeStatus: OfficeStatus;
  onNavigateSection: (id: string) => void;
  onOpenPortal: () => void;
  onOpenGuide: () => void;
}

const NAV_LINKS = [
  { id: 'coverage', label: 'Coverage' },
  { id: 'carriers', label: '25+ carriers' },
  { id: 'team', label: 'Team & office' },
  { id: 'reviews', label: 'Reviews' },
];

export function Header({
  officeStatus,
  onNavigateSection,
  onOpenPortal,
  onOpenGuide,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Whisper-quiet top bar with live Pacific Time office status, Wildfire Guide & Policyholder Portal */}
      <div className="bg-[#0f1e33] text-[#dfe5ee]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8 text-[13px] leading-snug">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full shrink-0 ${
                  officeStatus.isOpen ? 'bg-[#4dc28a]' : 'bg-[#d6b67d]'
                }`}
              />
              <span className="truncate">{officeStatus.shortLabel}</span>
            </span>
            <span className="hidden md:inline text-white/30">·</span>
            <span className="hidden md:inline truncate text-[#c6cfdb]">{AGENCY.fullAddress}</span>
          </div>

          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 text-[#c6cfdb] hover:text-[#faf9f6] whitespace-nowrap t-surface cursor-pointer"
            >
              <Flame className="h-3.5 w-3.5 text-[#d6b67d]" />
              <span>Wildfire &amp; renewal guide</span>
            </button>

            <button
              type="button"
              onClick={onOpenPortal}
              className="inline-flex items-center gap-1.5 font-medium text-[#d6b67d] hover:text-[#faf9f6] whitespace-nowrap t-surface cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Policyholder portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky light editorial header */}
      <header className="border-b border-[#0f1e33]/[0.09] bg-[#faf9f6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink('top');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152d4f]"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#c8a464] bg-[#0f1e33] font-serif-editorial text-[17px] font-semibold tracking-wide text-[#f7f5f0]"
            >
              JL
            </span>
            <span className="font-serif-editorial text-[21px] font-medium tracking-[-0.015em] text-[#0f1e33]">
              {AGENCY.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="type-sm font-medium text-[#505b69] hover:text-[#0f1e33] whitespace-nowrap t-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex shrink-0">
            <a
              href={AGENCY.phoneHref}
              className="inline-flex items-center gap-2 type-sm tabular font-medium text-[#17212e] hover:text-[#9a7438] whitespace-nowrap t-surface"
            >
              <Phone className="h-3.5 w-3.5 text-[#9a7438]" />
              <span>{AGENCY.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleLink('quote')}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#152d4f] px-4 py-2 type-sm font-medium text-[#faf9f6] hover:bg-[#0b192c] whitespace-nowrap t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152d4f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6]"
            >
              Request a quote
            </button>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href={AGENCY.phoneHref}
              aria-label={`Call ${AGENCY.phoneDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0f1e33]/[0.16] text-[#0f1e33] hover:bg-[#f2efe8] t-surface"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#0f1e33]/[0.16] text-[#0f1e33] hover:bg-[#f2efe8] t-surface cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#0f1e33]/[0.09] bg-[#faf9f6] px-5 py-6 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(link.id);
                  }}
                  className="rounded-md px-2 py-3 type-body font-medium text-[#17212e] hover:bg-[#f2efe8] t-surface"
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGuide();
                }}
                className="flex items-center gap-2 rounded-md px-2 py-3 type-body font-medium text-[#505b69] hover:bg-[#f2efe8] text-left t-surface cursor-pointer"
              >
                <Flame className="h-4 w-4 text-[#9a7438]" />
                <span>Wildfire &amp; renewal guide</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortal();
                }}
                className="flex items-center gap-2 rounded-md px-2 py-3 type-body font-medium text-[#152d4f] hover:bg-[#f2efe8] text-left t-surface cursor-pointer"
              >
                <Lock className="h-4 w-4 text-[#9a7438]" />
                <span>Policyholder portal &amp; COIs</span>
              </button>
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#0f1e33]/[0.09] pt-5">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={AGENCY.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0f1e33]/[0.18] px-3 py-2 type-sm font-medium text-[#0f1e33] tabular"
                >
                  <Phone className="h-4 w-4 text-[#9a7438]" />
                  <span>Call us</span>
                </a>
                <a
                  href={SMS_TEMPLATES.general}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0f1e33]/[0.18] px-3 py-2 type-sm font-medium text-[#0f1e33]"
                >
                  <MessageSquare className="h-4 w-4 text-[#9a7438]" />
                  <span>Text us</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleLink('quote')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#152d4f] px-4 py-2.5 type-body font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
              >
                Request a quote
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
