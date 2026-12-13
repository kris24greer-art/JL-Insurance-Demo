import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  ClipboardEdit,
  ExternalLink,
  FileBadge2,
  FileCheck2,
  Home,
  Lock,
  LogOut,
  MessageSquare,
  Phone,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AGENCY, CLAIMS_DIRECTORY, SMS_TEMPLATES, TEAM_ADVISORS } from '../data/agencyData';

interface PolicyholderPortalModalProps {
  open: boolean;
  onClose: () => void;
}

type PortalTab = 'policies' | 'changes' | 'coi' | 'claims';

interface CoiTicket {
  id: string;
  holder: string;
  address: string;
  recipientEmail: string;
  ccbNumber?: string;
  additionalInsured?: boolean;
  timestamp: string;
}

interface PolicyChangeTicket {
  id: string;
  policyLabel: string;
  changeType: string;
  effectiveDate: string;
  details: string;
  timestamp: string;
}

const CHANGE_TYPES = [
  'Add or swap a vehicle',
  'Update mortgage lender / escrow clause',
  'Add or remove a driver',
  'Request declarations page PDF',
  'Update mailing address or billing plan',
];

const ACTIVE_POLICY_OPTIONS = [
  'Personal Auto · Travelers (#OR-TRV-884120)',
  'Homeowners HO-3 · Oregon Mutual (#OM-GP-552910)',
  'Commercial GL · The Hartford (#OR-HTF-441092)',
];

export function PolicyholderPortalModal({ open, onClose }: PolicyholderPortalModalProps) {
  const [signedIn, setSignedIn] = useState(false);
  const [clientName, setClientName] = useState('Marcus & Elena Reid');
  const [emailInput, setEmailInput] = useState('');
  const [activeTab, setActiveTab] = useState<PortalTab>('policies');
  const [showIdCard, setShowIdCard] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Policy change form state
  const [changePolicy, setChangePolicy] = useState(ACTIVE_POLICY_OPTIONS[0]);
  const [changeType, setChangeType] = useState(CHANGE_TYPES[0]);
  const [changeEffectiveDate, setChangeEffectiveDate] = useState('');
  const [changeDetails, setChangeDetails] = useState('');
  const [changeTickets, setChangeTickets] = useState<PolicyChangeTicket[]>([
    {
      id: 'CHG-2026-208',
      policyLabel: 'Homeowners HO-3 · Oregon Mutual (#OM-GP-552910)',
      changeType: 'Update mortgage lender / escrow clause',
      effectiveDate: 'Nov 19, 2026',
      details: 'Updated mortgagee clause after Rogue Credit Union refinance and emailed binder to escrow.',
      timestamp: 'Completed Nov 19, 2026 · Handled by Renee Andrews',
    },
  ]);

  // COI form state
  const [coiHolder, setCoiHolder] = useState('');
  const [coiAddress, setCoiAddress] = useState('');
  const [coiEmail, setCoiEmail] = useState('');
  const [coiCcbNumber, setCoiCcbNumber] = useState('');
  const [coiAdditionalInsured, setCoiAdditionalInsured] = useState(true);
  const [coiTickets, setCoiTickets] = useState<CoiTicket[]>([
    {
      id: 'COI-2026-114',
      holder: 'Rogue Valley Custom Builders, Inc.',
      address: '410 SE H St, Grants Pass, OR 97526',
      recipientEmail: 'compliance@rvcustombuilders.example',
      ccbNumber: 'OR CCB #234891',
      additionalInsured: true,
      timestamp: 'Issued Dec 6, 2026 · Sent by Renee Andrews',
    },
  ]);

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

  const enterDemoPortal = (nameOverride?: string) => {
    setClientName(nameOverride || 'Marcus & Elena Reid');
    setSignedIn(true);
    setActiveTab('policies');
    setShowIdCard(false);
    setStatusBanner(null);
  };

  const handleSignIn = (e: FormEvent) => {
    e.preventDefault();
    const raw = emailInput.trim();
    if (raw) {
      const pretty = raw
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .split(' ')
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      enterDemoPortal(pretty || 'Marcus & Elena Reid');
    } else {
      enterDemoPortal('Marcus & Elena Reid');
    }
  };

  const openChangeForPolicy = (policyLabel: string, defaultChangeType: string) => {
    setChangePolicy(policyLabel);
    setChangeType(defaultChangeType);
    setActiveTab('changes');
    setStatusBanner(null);
  };

  const handlePolicyChangeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!changeDetails.trim()) {
      setStatusBanner('Please add a brief note (such as vehicle VIN, lender name, or driver details) so our desk can process your update.');
      return;
    }
    const ticket: PolicyChangeTicket = {
      id: `CHG-2026-${Math.floor(215 + Math.random() * 80)}`,
      policyLabel: changePolicy,
      changeType,
      effectiveDate: changeEffectiveDate.trim() || 'As soon as confirmed',
      details: changeDetails.trim(),
      timestamp: 'Queued just now · Same-business-day confirmation from Grants Pass desk',
    };
    setChangeTickets((prev) => [ticket, ...prev]);
    setChangeEffectiveDate('');
    setChangeDetails('');
    setStatusBanner(
      `Policy update ${ticket.id} (${ticket.changeType}) has been queued for our Grants Pass desk. No coverage change takes effect until a licensed producer confirms.`
    );
  };

  const fillSamplePolicyChange = () => {
    setChangePolicy(ACTIVE_POLICY_OPTIONS[0]);
    setChangeType(CHANGE_TYPES[0]);
    setChangeEffectiveDate('Today (dealership pickup)');
    setChangeDetails(
      'Adding 2025 Toyota Tacoma TRD Off-Road (VIN 3TYLB5JN5ST014822), lienholder Rogue Credit Union. Keeping 250/500/100 limits and $500 comp/collision deductibles.'
    );
  };

  const handleCoiSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!coiHolder.trim() || !coiEmail.trim()) {
      setStatusBanner('Please enter the Certificate Holder name and recipient email address.');
      return;
    }
    const ticket: CoiTicket = {
      id: `COI-2026-${Math.floor(120 + Math.random() * 80)}`,
      holder: coiHolder.trim(),
      address: coiAddress.trim() || 'Grants Pass, OR',
      recipientEmail: coiEmail.trim(),
      ccbNumber: coiCcbNumber.trim() || undefined,
      additionalInsured: coiAdditionalInsured,
      timestamp: 'Queued just now · Same-morning turnaround by Grants Pass desk',
    };
    setCoiTickets((prev) => [ticket, ...prev]);
    setCoiHolder('');
    setCoiAddress('');
    setCoiEmail('');
    setCoiCcbNumber('');
    setStatusBanner(
      `Certificate request ${ticket.id} for ${ticket.holder} has been routed to our Grants Pass desk for same-morning issue.`
    );
  };

  const fillSampleCoi = () => {
    setCoiHolder('Siskiyou Timber & Framing LLC');
    setCoiAddress('1900 Redwood Hwy, Grants Pass, OR 97527');
    setCoiEmail('subcontracts@siskiyouframing.example');
    setCoiCcbNumber('OR CCB #234891');
    setCoiAdditionalInsured(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policyholder-portal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1e33]/65 p-3 sm:p-6 backdrop-blur-xs"
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-xl border border-[#0f1e33]/[0.16] bg-[#faf9f6] shadow-2xl ${
          signedIn ? 'max-w-4xl' : 'max-w-xl'
        }`}
      >
        {/* Top Portal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.12] bg-[#0f1e33] px-5 py-4 text-[#f7f5f0] sm:px-8">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#d6b67d] whitespace-nowrap">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Encrypted · 256-bit TLS</span>
              <span className="hidden sm:inline">Encrypted Policyholder Portal · 256-bit TLS</span>
            </p>
            <h2
              id="policyholder-portal-title"
              className="mt-0.5 font-serif-editorial text-xl font-medium text-[#f7f5f0]"
            >
              <span className="hidden sm:inline">{AGENCY.shortName} </span>
              {signedIn ? 'Client Service Hub' : 'Policyholder Portal'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {signedIn && (
              <button
                type="button"
                aria-label="Sign out"
                onClick={() => {
                  setSignedIn(false);
                  setStatusBanner(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-[13px] font-medium text-[#dfe5ee] hover:bg-white/10 t-surface cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            )}
            <button
              type="button"
              aria-label="Close policyholder portal"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-[#dfe5ee] hover:bg-white/10 t-surface cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {!signedIn ? (
            /* VIEW 1: Calm Policyholder Sign-In */
            <div>
              <p className="type-body text-[#505b69]">
                Access your auto ID cards, submit vehicle or mortgage-lender policy updates, request
                same-morning Oregon CCB &amp; jobsite Certificates of Insurance (COIs), or find 24/7
                carrier claims numbers anytime.
              </p>

              <form onSubmit={handleSignIn} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="portal-email" className="block type-sm font-medium text-[#0f1e33]">
                    Policyholder email address
                  </label>
                  <input
                    id="portal-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="marcus.reid@example.com"
                    className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-white px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                  />
                  <p className="mt-1.5 text-[13px] text-[#505b69]">
                    Passwordless sign-in: existing JL Insurance policyholders receive a one-time
                    access link.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#152d4f] px-5 py-2.5 type-body font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
                  >
                    <span>Sign in to portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => enterDemoPortal('Marcus & Elena Reid')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#152d4f]/35 bg-[#f2efe8] px-5 py-2.5 type-sm font-medium text-[#0f1e33] hover:border-[#152d4f] hover:bg-[#eae5db] t-surface cursor-pointer"
                  >
                    Explore demo account
                  </button>
                </div>
              </form>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#0f1e33]/[0.1] pt-6 sm:grid-cols-3">
                <div className="rounded-md border border-[#0f1e33]/[0.09] bg-[#f2efe8] p-4">
                  <Car className="h-4 w-4 text-[#9a7438]" />
                  <p className="mt-2 type-sm font-semibold text-[#0f1e33]">ID cards &amp; updates</p>
                  <p className="mt-1 text-[13px] text-[#505b69]">
                    View Oregon auto ID cards or submit vehicle &amp; mortgage lender changes.
                  </p>
                </div>
                <div className="rounded-md border border-[#0f1e33]/[0.09] bg-[#f2efe8] p-4">
                  <FileBadge2 className="h-4 w-4 text-[#9a7438]" />
                  <p className="mt-2 type-sm font-semibold text-[#0f1e33]">CCB &amp; jobsite COIs</p>
                  <p className="mt-1 text-[13px] text-[#505b69]">
                    Submit Certificate of Insurance requests straight to our Grants Pass desk.
                  </p>
                </div>
                <div className="rounded-md border border-[#0f1e33]/[0.09] bg-[#f2efe8] p-4">
                  <ShieldAlert className="h-4 w-4 text-[#9a7438]" />
                  <p className="mt-2 type-sm font-semibold text-[#0f1e33]">24/7 claims help</p>
                  <p className="mt-1 text-[13px] text-[#505b69]">
                    Direct carrier claims numbers plus Grants Pass advisor guidance.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* VIEW 2: Inside the Policyholder Service Hub */
            <div className="space-y-6">
              {/* Welcome & Local Advisor Card */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#0f1e33]/[0.1] bg-[#f2efe8] p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[13px] font-medium text-[#9a7438]">
                    Interactive policyholder portal preview
                  </p>
                  <h3 className="mt-0.5 font-serif-editorial text-2xl font-medium text-[#0f1e33]">
                    Welcome back, {clientName}
                  </h3>
                  <p className="mt-1 type-sm text-[#505b69]">
                    Grants Pass Household &amp; Small Business Bundle · Annual 25-carrier review active
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-md border border-[#0f1e33]/[0.1] bg-[#faf9f6] px-4 py-3 shrink-0">
                  <img
                    src={TEAM_ADVISORS[0].photo}
                    alt="Jeff Fogelquist"
                    width={42}
                    height={42}
                    className="h-10 w-10 rounded-full object-cover object-center border border-[#9a7438]/40"
                  />
                  <div className="text-[13px]">
                    <p className="font-semibold text-[#0f1e33]">Jeff Fogelquist</p>
                    <p className="text-[#505b69] tabular">Grants Pass · {AGENCY.phoneDisplay}</p>
                  </div>
                </div>
              </div>

              {/* 4-Card Active Policy Summary */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {[
                  { label: 'Personal Auto', carrier: 'Travelers · Active' },
                  { label: 'Homeowners', carrier: 'Oregon Mutual · Active' },
                  { label: 'Commercial GL', carrier: 'The Hartford · Active' },
                  { label: 'Market Check', carrier: 'Scheduled · Feb 2027' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md border border-[#0f1e33]/[0.1] bg-white px-3 py-2.5 text-[13px]"
                  >
                    <p className="font-semibold text-[#0f1e33]">{item.label}</p>
                    <p className="mt-0.5 text-[12px] text-[#505b69]">{item.carrier}</p>
                  </div>
                ))}
              </div>

              {statusBanner && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-[#1e5645]/30 bg-[#1e5645]/[0.08] px-4 py-3 type-sm text-[#0f1e33]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                  <p>{statusBanner}</p>
                </div>
              )}

              {/* 4 Clean Self-Service Tabs */}
              <div
                role="tablist"
                aria-label="Policyholder portal tools"
                className="flex flex-wrap gap-2 border-b border-[#0f1e33]/[0.12] pb-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'policies'}
                  onClick={() => setActiveTab('policies')}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'policies'
                      ? 'bg-[#0f1e33] text-[#faf9f6]'
                      : 'bg-[#f2efe8] text-[#505b69] hover:text-[#0f1e33]'
                  }`}
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Policies &amp; ID cards</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'changes'}
                  onClick={() => setActiveTab('changes')}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'changes'
                      ? 'bg-[#0f1e33] text-[#faf9f6]'
                      : 'bg-[#f2efe8] text-[#505b69] hover:text-[#0f1e33]'
                  }`}
                >
                  <ClipboardEdit className="h-4 w-4" />
                  <span>Policy changes ({changeTickets.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'coi'}
                  onClick={() => setActiveTab('coi')}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'coi'
                      ? 'bg-[#0f1e33] text-[#faf9f6]'
                      : 'bg-[#f2efe8] text-[#505b69] hover:text-[#0f1e33]'
                  }`}
                >
                  <FileBadge2 className="h-4 w-4" />
                  <span>CCB &amp; COIs ({coiTickets.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'claims'}
                  onClick={() => setActiveTab('claims')}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'claims'
                      ? 'bg-[#0f1e33] text-[#faf9f6]'
                      : 'bg-[#f2efe8] text-[#505b69] hover:text-[#0f1e33]'
                  }`}
                >
                  <ShieldAlert className="h-4 w-4" />
                  <span>24/7 claims</span>
                </button>
              </div>

              {/* TAB 1: Policies & Auto ID Card */}
              {activeTab === 'policies' && (
                <div className="space-y-4">
                  <ul className="divide-y divide-[#0f1e33]/[0.09] rounded-lg border border-[#0f1e33]/[0.1] bg-white">
                    <li className="px-5 py-4">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-3">
                          <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7438]" />
                          <div>
                            <p className="type-sm font-semibold text-[#0f1e33]">
                              Personal Auto · Travelers (#OR-TRV-884120)
                            </p>
                            <p className="text-[13px] text-[#505b69]">
                              2023 Ford F-150 XLT &amp; 2022 Subaru Outback · 250/500/100 · Renews Mar 15, 2027
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              openChangeForPolicy(ACTIVE_POLICY_OPTIONS[0], CHANGE_TYPES[0])
                            }
                            className="text-[13px] font-medium text-[#505b69] underline underline-offset-4 hover:text-[#0f1e33] t-surface cursor-pointer"
                          >
                            Add / swap vehicle
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowIdCard((prev) => !prev)}
                            className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-[#152d4f] px-4 py-1.5 text-[13px] font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
                          >
                            {showIdCard ? 'Hide ID card' : 'View Oregon ID card'}
                          </button>
                        </div>
                      </div>

                      {showIdCard && (
                        <div className="mt-4 rounded-md border border-[#0f1e33]/[0.18] bg-[#f2efe8] p-4 text-[13px]">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0f1e33]/[0.12] pb-2.5">
                            <span className="font-semibold text-[#0f1e33]">
                              OREGON AUTOMOBILE LIABILITY INSURANCE ID CARD (SAMPLE)
                            </span>
                            <span className="font-medium text-[#9a7438] tabular">
                              NAIC #25658 · Travelers
                            </span>
                          </div>
                          <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <div>
                              <dt className="text-[#505b69]">Named insured</dt>
                              <dd className="font-medium text-[#0f1e33]">{clientName}</dd>
                            </div>
                            <div>
                              <dt className="text-[#505b69]">Policy number &amp; term</dt>
                              <dd className="font-medium tabular text-[#0f1e33]">
                                OR-TRV-884120 · 09/15/2026 to 03/15/2027
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#505b69]">Covered vehicles</dt>
                              <dd className="font-medium text-[#0f1e33]">
                                2023 Ford F-150 XLT · 2022 Subaru Outback
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#505b69]">Local agency</dt>
                              <dd className="font-medium tabular text-[#0f1e33]">
                                JL Insurance, LLC · Grants Pass · {AGENCY.phoneDisplay}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      )}
                    </li>

                    <li className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3">
                        <Home className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7438]" />
                        <div>
                          <p className="type-sm font-semibold text-[#0f1e33]">
                            Homeowners HO-3 · Oregon Mutual (#OM-GP-552910)
                          </p>
                          <p className="text-[13px] text-[#505b69]">
                            Grants Pass primary residence · Replacement cost + extended dwelling · Renews Mar 15, 2027
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openChangeForPolicy(ACTIVE_POLICY_OPTIONS[1], CHANGE_TYPES[1])
                        }
                        className="text-[13px] font-medium text-[#152d4f] underline underline-offset-4 hover:text-[#9a7438] t-surface cursor-pointer shrink-0 self-start sm:self-auto"
                      >
                        Request policy update
                      </button>
                    </li>
                  </ul>

                  {/* Direct Partner Self-Service Portals */}
                  <div className="rounded-lg border border-[#0f1e33]/[0.1] bg-[#f2efe8] px-5 py-4">
                    <p className="text-[12.5px] font-semibold text-[#0f1e33]">
                      Direct JL Insurance partner quote portals
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                      <a
                        href={AGENCY.healthSherpaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#152d4f] underline decoration-[#152d4f]/35 underline-offset-4 hover:text-[#9a7438] t-surface"
                      >
                        <span>HealthSherpa ACA health</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={AGENCY.nextQuickQuoteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#152d4f] underline decoration-[#152d4f]/35 underline-offset-4 hover:text-[#9a7438] t-surface"
                      >
                        <span>Instant commercial quote (NEXT)</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={AGENCY.eventHelperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#152d4f] underline decoration-[#152d4f]/35 underline-offset-4 hover:text-[#9a7438] t-surface"
                      >
                        <span>Event &amp; wedding insurance</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Interactive Policy Change Request */}
              {activeTab === 'changes' && (
                <div className="space-y-5">
                  <form
                    onSubmit={handlePolicyChangeSubmit}
                    className="rounded-lg border border-[#0f1e33]/[0.12] bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="type-sm font-semibold text-[#0f1e33]">
                          Submit a policy change or lender update
                        </p>
                        <p className="text-[13px] text-[#505b69]">
                          Add a vehicle, update a mortgage escrow clause, or request a declarations PDF.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={fillSamplePolicyChange}
                        className="text-[13px] font-medium text-[#9a7438] underline underline-offset-4 hover:text-[#0f1e33] t-surface cursor-pointer"
                      >
                        Fill sample vehicle swap
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="changePolicy" className="block text-[13px] font-medium text-[#0f1e33]">
                          Policy to update
                        </label>
                        <select
                          id="changePolicy"
                          value={changePolicy}
                          onChange={(e) => setChangePolicy(e.target.value)}
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        >
                          {ACTIVE_POLICY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="changeType" className="block text-[13px] font-medium text-[#0f1e33]">
                          Type of update
                        </label>
                        <select
                          id="changeType"
                          value={changeType}
                          onChange={(e) => setChangeType(e.target.value)}
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        >
                          {CHANGE_TYPES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="changeEffective" className="block text-[13px] font-medium text-[#0f1e33]">
                          Requested effective date <span className="font-normal text-[#505b69]">(optional)</span>
                        </label>
                        <input
                          id="changeEffective"
                          type="text"
                          value={changeEffectiveDate}
                          onChange={(e) => setChangeEffectiveDate(e.target.value)}
                          placeholder="e.g. Today (dealership pickup) or Jan 1, 2027"
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="changeDetails" className="block text-[13px] font-medium text-[#0f1e33]">
                          Details (VIN, lienholder / mortgage clause, driver, or note) *
                        </label>
                        <textarea
                          id="changeDetails"
                          rows={3}
                          value={changeDetails}
                          onChange={(e) => setChangeDetails(e.target.value)}
                          placeholder="Share the vehicle year/make/model & VIN, new mortgage lender address, or update needed."
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#152d4f] px-5 py-2 type-sm font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
                      >
                        Queue policy change request
                      </button>
                      <span className="text-[12.5px] text-[#505b69]">
                        Coverage changes are never bound until confirmed by a licensed producer.
                      </span>
                    </div>
                  </form>

                  <ul className="divide-y divide-[#0f1e33]/[0.09] rounded-lg border border-[#0f1e33]/[0.1] bg-white">
                    {changeTickets.map((ticket) => (
                      <li key={ticket.id} className="px-5 py-3.5 text-[13.5px]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-[#0f1e33]">
                            {ticket.changeType}{' '}
                            <span className="font-normal text-[#505b69] tabular">({ticket.id})</span>
                          </span>
                          <span className="text-[12.5px] font-medium text-[#1e5645]">
                            {ticket.timestamp}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#9a7438]">
                          {ticket.policyLabel} · Effective: {ticket.effectiveDate}
                        </p>
                        <p className="mt-1 text-[13px] text-[#505b69]">{ticket.details}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* TAB 3: Same-Morning Certificate of Insurance (COI) & Oregon CCB Request */}
              {activeTab === 'coi' && (
                <div className="space-y-5">
                  <form
                    onSubmit={handleCoiSubmit}
                    className="rounded-lg border border-[#0f1e33]/[0.12] bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="type-sm font-semibold text-[#0f1e33]">
                          Request a Certificate of Insurance (COI) or Oregon CCB filing
                        </p>
                        <p className="text-[13px] text-[#505b69]">
                          Routed straight to our Grants Pass desk for same-morning jobsite or CCB delivery.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={fillSampleCoi}
                        className="text-[13px] font-medium text-[#9a7438] underline underline-offset-4 hover:text-[#0f1e33] t-surface cursor-pointer"
                      >
                        Fill sample GC request
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="coiHolder" className="block text-[13px] font-medium text-[#0f1e33]">
                          Certificate holder name *
                        </label>
                        <input
                          id="coiHolder"
                          type="text"
                          value={coiHolder}
                          onChange={(e) => setCoiHolder(e.target.value)}
                          placeholder="General Contractor, Property Manager, or Oregon CCB"
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="coiEmail" className="block text-[13px] font-medium text-[#0f1e33]">
                          Send certificate to email *
                        </label>
                        <input
                          id="coiEmail"
                          type="email"
                          value={coiEmail}
                          onChange={(e) => setCoiEmail(e.target.value)}
                          placeholder="compliance@contractor.com"
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="coiAddress" className="block text-[13px] font-medium text-[#0f1e33]">
                          Holder address or jobsite notes
                        </label>
                        <input
                          id="coiAddress"
                          type="text"
                          value={coiAddress}
                          onChange={(e) => setCoiAddress(e.target.value)}
                          placeholder="1900 Redwood Hwy, Grants Pass, OR 97527"
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="coiCcb" className="block text-[13px] font-medium text-[#0f1e33]">
                          Oregon CCB # <span className="font-normal text-[#505b69]">(if contractor)</span>
                        </label>
                        <input
                          id="coiCcb"
                          type="text"
                          value={coiCcbNumber}
                          onChange={(e) => setCoiCcbNumber(e.target.value)}
                          placeholder="e.g. OR CCB #234891"
                          className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3 py-2 text-[14px] text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 text-[13px] text-[#17212e] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={coiAdditionalInsured}
                        onChange={(e) => setCoiAdditionalInsured(e.target.checked)}
                        className="h-4 w-4 accent-[#152d4f]"
                      />
                      <span>Include Additional Insured / Oregon CCB renewal wording if eligible on policy</span>
                    </label>

                    <button
                      type="submit"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#152d4f] px-5 py-2 type-sm font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer"
                    >
                      Submit COI request
                    </button>
                  </form>

                  <ul className="divide-y divide-[#0f1e33]/[0.09] rounded-lg border border-[#0f1e33]/[0.1] bg-white">
                    {coiTickets.map((ticket) => (
                      <li key={ticket.id} className="px-5 py-3.5 text-[13.5px]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-[#0f1e33]">
                            {ticket.holder}{' '}
                            <span className="font-normal text-[#505b69] tabular">({ticket.id})</span>
                          </span>
                          <span className="text-[12.5px] font-medium text-[#1e5645]">
                            {ticket.timestamp}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#505b69]">
                          {ticket.address} · Copy to {ticket.recipientEmail}
                          {ticket.ccbNumber ? ` · ${ticket.ccbNumber}` : ''}
                          {ticket.additionalInsured ? ' · Additional Insured requested' : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* TAB 4: 24/7 Direct Carrier Claims Directory */}
              {activeTab === 'claims' && (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#9a7438]/30 bg-[#f2efe8] p-4 type-sm text-[#17212e]">
                    <p>
                      <strong className="font-semibold text-[#0f1e33]">Not sure whether to file a claim?</strong>{' '}
                      Call Jeff&apos;s Grants Pass office first at{' '}
                      <a href={AGENCY.phoneHref} className="font-semibold text-[#152d4f] underline tabular">
                        {AGENCY.phoneDisplay}
                      </a>{' '}
                      during business hours to talk through your deductible and claim impact before opening a file.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CLAIMS_DIRECTORY.map((item) => (
                      <div
                        key={item.carrier}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#0f1e33]/[0.1] bg-white p-4"
                      >
                        <div>
                          <p className="type-sm font-semibold text-[#0f1e33]">{item.carrier}</p>
                          <p className="text-[12.5px] text-[#505b69]">{item.note}</p>
                        </div>
                        <a
                          href={item.href}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#0f1e33]/[0.16] bg-[#faf9f6] px-3 py-1.5 text-[13px] font-semibold text-[#0f1e33] hover:border-[#9a7438] tabular whitespace-nowrap t-surface"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#9a7438]" />
                          <span>{item.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Calm Security Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0f1e33]/[0.1] bg-[#f2efe8] px-5 py-3.5 text-[13px] text-[#505b69] sm:px-8">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#9a7438]" />
            <span>Encrypted policyholder access · Grants Pass, Oregon</span>
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={AGENCY.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#0f1e33] hover:text-[#9a7438] tabular t-surface"
            >
              <Phone className="h-3.5 w-3.5 text-[#9a7438]" />
              <span>{AGENCY.phoneDisplay}</span>
            </a>
            <a
              href={SMS_TEMPLATES.office}
              className="inline-flex items-center gap-1.5 font-medium text-[#505b69] hover:text-[#0f1e33] tabular t-surface"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#9a7438]" />
              <span>Text {AGENCY.smsDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
