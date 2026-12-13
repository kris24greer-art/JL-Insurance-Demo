import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  FileUp,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  AGENCY,
  CALLBACK_WINDOWS,
  QUOTE_CHECKBOX_OPTIONS,
  SMS_TEMPLATES,
  SWITCHING_STEPS,
  TEAM_ADVISORS,
  type QuoteCoverageKey,
} from '../data/agencyData';

export interface QuotePrefillPayload {
  name?: string;
  phone?: string;
  email?: string;
  advisor?: string;
  callbackWindow?: string;
  coverages?: QuoteCoverageKey[];
  notes?: string;
  nonce: number;
}

interface QuoteIntakeSectionProps {
  prefill?: QuotePrefillPayload;
}

interface AttachedFile {
  id: string;
  name: string;
  sizeLabel: string;
}

interface DossierOutput {
  name: string;
  phone: string;
  email: string;
  advisor: string;
  selectedLabels: string;
  text: string;
  sentViaAjax: boolean;
  isSample?: boolean;
}

export function QuoteIntakeSection({ prefill }: QuoteIntakeSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contactPref, setContactPref] = useState('Phone Call');
  const [advisor, setAdvisor] = useState('First Available Advisor');
  const [currentCarrier, setCurrentCarrier] = useState('');
  const [callbackWindow, setCallbackWindow] = useState(CALLBACK_WINDOWS[0]);
  const [selectedCoverages, setSelectedCoverages] = useState<QuoteCoverageKey[]>(['auto', 'home']);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

  // Dynamic underwriting fields
  const [autoDrivers, setAutoDrivers] = useState('');
  const [autoLimits, setAutoLimits] = useState('Full Coverage (100/300/100 Recommended)');
  const [autoVehicles, setAutoVehicles] = useState('');
  const [autoGarage, setAutoGarage] = useState('');

  const [homeAddress, setHomeAddress] = useState('');
  const [homeOccupancy, setHomeOccupancy] = useState('Primary Homeowners');
  const [homeYearBuilt, setHomeYearBuilt] = useState('');
  const [homeRoof, setHomeRoof] = useState('');
  const [homeUpdates, setHomeUpdates] = useState('');

  const [bizName, setBizName] = useState('');
  const [bizIndustry, setBizIndustry] = useState('');
  const [bizRevenue, setBizRevenue] = useState('');
  const [bizEmployees, setBizEmployees] = useState('');

  const [recType, setRecType] = useState('Boat / Watercraft');
  const [recValue, setRecValue] = useState('');
  const [recDesc, setRecDesc] = useState('');

  const [umbType, setUmbType] = useState('Personal Umbrella ($1M to $5M)');
  const [umbDetails, setUmbDetails] = useState('');

  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dossier, setDossier] = useState<DossierOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.name) setName(prefill.name);
    if (prefill.phone) setPhone(prefill.phone);
    if (prefill.email) setEmail(prefill.email);
    if (prefill.advisor) setAdvisor(prefill.advisor);
    if (prefill.callbackWindow) setCallbackWindow(prefill.callbackWindow);
    if (prefill.coverages && prefill.coverages.length > 0) {
      setSelectedCoverages((prev) => Array.from(new Set([...prev, ...prefill.coverages!])));
    }
    if (prefill.notes) {
      setNotes((prev) =>
        prev && !prev.includes(prefill.notes!) ? `${prev}\n${prefill.notes}` : prefill.notes!
      );
    }
    setDossier(null);
    setError('');
  }, [prefill]);

  const toggleCoverage = (key: QuoteCoverageKey) => {
    setSelectedCoverages((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const has = (key: QuoteCoverageKey) => selectedCoverages.includes(key);

  const handleFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length === 0) return;
    setAttachedFiles((prev) => {
      const next = [...prev];
      for (const file of picked) {
        if (next.length >= 3) break;
        const kb = Math.max(1, Math.round(file.size / 1024));
        next.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          name: file.name,
          sizeLabel: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`,
        });
      }
      return next;
    });
    e.target.value = '';
  };

  const handleAttachSampleDecPage = () => {
    setAttachedFiles((prev) => {
      if (prev.some((f) => f.name === '2026-Home-Auto-Renewal-Dec-Page.pdf')) return prev;
      return [
        ...prev.slice(0, 2),
        {
          id: `sample-${Date.now()}`,
          name: '2026-Home-Auto-Renewal-Dec-Page.pdf',
          sizeLabel: '412 KB',
        },
      ];
    });
  };

  const removeFile = (id: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const buildDossierText = (
    overrides?: Partial<{
      name: string;
      phone: string;
      email: string;
      advisor: string;
      currentCarrier: string;
      callbackWindow: string;
      coverages: QuoteCoverageKey[];
      attachedNames: string[];
      autoDrivers: string;
      autoVehicles: string;
      autoGarage: string;
      homeAddress: string;
      homeYearBuilt: string;
      homeRoof: string;
      homeUpdates: string;
      notes: string;
    }>
  ) => {
    const covs = overrides?.coverages ?? selectedCoverages;
    const covLabels = QUOTE_CHECKBOX_OPTIONS.filter((o) => covs.includes(o.key))
      .map((o) => o.value)
      .join(', ');

    const cName = overrides?.name ?? name.trim();
    const cPhone = overrides?.phone ?? phone.trim();
    const cEmail = overrides?.email ?? email.trim();
    const cAdvisor = overrides?.advisor ?? advisor;
    const cCarrier = overrides?.currentCarrier ?? (currentCarrier.trim() || 'Not provided');
    const cCallback = overrides?.callbackWindow ?? callbackWindow;
    const cNotes = overrides?.notes ?? (notes.trim() || 'None');
    const fileNames = overrides?.attachedNames ?? attachedFiles.map((f) => f.name);

    const lines: string[] = [
      'JL INSURANCE, LLC | NEW QUOTE INTAKE DOSSIER',
      '==================================================',
      `Submitted: ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })} PT`,
      `Client Name: ${cName}`,
      `Phone: ${cPhone}`,
      `Email: ${cEmail}`,
      `Preferred Contact: ${contactPref}`,
      `Preferred Callback Window: ${cCallback}`,
      `Preferred Advisor: ${cAdvisor}`,
      `Current Carrier / Renewal: ${cCarrier}`,
      `Requested Lines: ${covLabels}`,
      `Attached Dec Page / Renewal Files: ${fileNames.length > 0 ? fileNames.join(', ') : 'None'}`,
      '',
    ];

    if (covs.includes('auto')) {
      lines.push('--- AUTO DETAILS ---');
      lines.push(`Drivers: ${overrides?.autoDrivers ?? (autoDrivers.trim() || 'See attached dec page / not provided')}`);
      lines.push(`Desired Limits: ${autoLimits}`);
      lines.push(`Vehicles / VINs: ${overrides?.autoVehicles ?? (autoVehicles.trim() || 'See attached dec page / not provided')}`);
      lines.push(`Garaging Address: ${overrides?.autoGarage ?? (autoGarage.trim() || 'Not provided')}`);
      lines.push('');
    }

    if (covs.includes('home')) {
      lines.push('--- HOME / PROPERTY / LANDLORD DETAILS ---');
      lines.push(`Property Address: ${overrides?.homeAddress ?? (homeAddress.trim() || 'Not provided')}`);
      lines.push(`Occupancy / Form: ${homeOccupancy}`);
      lines.push(`Year Built / Sq Ft: ${overrides?.homeYearBuilt ?? (homeYearBuilt.trim() || 'Not provided')}`);
      lines.push(`Roof Material & Age: ${overrides?.homeRoof ?? (homeRoof.trim() || 'Not provided')}`);
      lines.push(`Updates / Heating / Wildfire Notes: ${overrides?.homeUpdates ?? (homeUpdates.trim() || 'Not provided')}`);
      lines.push('');
    }

    if (covs.includes('commercial')) {
      lines.push("--- COMMERCIAL & SAIF WORKERS' COMP DETAILS ---");
      lines.push(`Business Legal Name: ${bizName.trim() || 'Not provided'}`);
      lines.push(`Industry / Operations: ${bizIndustry.trim() || 'Not provided'}`);
      lines.push(`Est. Revenue / Payroll: ${bizRevenue.trim() || 'Not provided'}`);
      lines.push(`Staff Count & Lines Needed: ${bizEmployees.trim() || 'Not provided'}`);
      lines.push('');
    }

    if (covs.includes('recreation')) {
      lines.push('--- BOAT, RV & MOTORCYCLE DETAILS ---');
      lines.push(`Type: ${recType}`);
      lines.push(`Estimated Value: ${recValue.trim() || 'Not provided'}`);
      lines.push(`Description & Storage: ${recDesc.trim() || 'Not provided'}`);
      lines.push('');
    }

    if (covs.includes('umbrella')) {
      lines.push('--- UMBRELLA, LIFE & HEALTH / ACA DETAILS ---');
      lines.push(`Specific Need: ${umbType}`);
      lines.push(`Limits / Household Details: ${umbDetails.trim() || 'Not provided'}`);
      lines.push('');
    }

    lines.push('--- ADDITIONAL NOTES ---');
    lines.push(cNotes);

    return {
      name: cName,
      phone: cPhone,
      email: cEmail,
      advisor: cAdvisor,
      selectedLabels: covLabels,
      text: lines.join('\n'),
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your full name, phone number, and email address so an advisor can reach you.');
      return;
    }
    if (selectedCoverages.length === 0) {
      setError('Please select at least one coverage type you would like quoted.');
      return;
    }

    const built = buildDossierText();
    setIsSubmitting(true);

    let sentViaAjax = false;
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(AGENCY.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Quote Intake: ${built.name} (${built.selectedLabels})`,
            _replyto: built.email,
            _template: 'box',
            client_name: built.name,
            phone: built.phone,
            email: built.email,
            preferred_advisor: built.advisor,
            preferred_callback: callbackWindow,
            requested_coverage: built.selectedLabels,
            attached_files: attachedFiles.map((f) => f.name).join(', ') || 'None',
            intake_dossier: built.text,
          }),
        }
      );
      if (response.ok) sentViaAjax = true;
    } catch {
      sentViaAjax = false;
    } finally {
      setIsSubmitting(false);
    }

    setDossier({ ...built, sentViaAjax });
  };

  const handlePreviewSample = () => {
    setError('');
    const sample = buildDossierText({
      name: 'Jordan & Taylor Hayes',
      phone: '(541) 555-0148',
      email: 'jordan.hayes@example.com',
      advisor: advisor === 'First Available Advisor' ? 'Jeff Fogelquist' : advisor,
      currentCarrier: 'State Farm, renews Feb 18',
      callbackWindow,
      coverages: ['auto', 'home'],
      attachedNames:
        attachedFiles.length > 0
          ? attachedFiles.map((f) => f.name)
          : ['2026-Home-Auto-Renewal-Dec-Page.pdf'],
      autoDrivers: '2 drivers (ages 41 & 39, clean records)',
      autoVehicles: '2023 Ford F-150 XLT, 2022 Subaru Outback Limited',
      autoGarage: '1420 NW Hawthorne Ave, Grants Pass, OR 97526',
      homeAddress: '1420 NW Hawthorne Ave, Grants Pass, OR 97526',
      homeYearBuilt: '2004, 2,340 sq ft',
      homeRoof: 'Class A comp shingle, replaced 2021',
      homeUpdates: 'Heat pump, ember vents, 50ft cleared defensible space, no wood stove',
      notes:
        'Renewal increased 24% this year. Attached our current dec page to compare Oregon Mutual, Safeco, and Travelers.',
    });

    setDossier({
      ...sample,
      sentViaAjax: false,
      isSample: true,
    });
  };

  const handleCopy = async () => {
    if (!dossier) return;
    try {
      await navigator.clipboard.writeText(dossier.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setCurrentCarrier('');
    setAttachedFiles([]);
    setAutoDrivers('');
    setAutoVehicles('');
    setAutoGarage('');
    setHomeAddress('');
    setHomeYearBuilt('');
    setHomeRoof('');
    setHomeUpdates('');
    setBizName('');
    setBizIndustry('');
    setBizRevenue('');
    setBizEmployees('');
    setRecValue('');
    setRecDesc('');
    setUmbDetails('');
    setNotes('');
    setError('');
    setDossier(null);
  };

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="border-t border-[#0f1e33]/[0.08] bg-[#faf9f6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="quote-heading" className="type-heading text-[#0f1e33]">
            Contact us for a quote.
          </h2>
          <p className="mt-4 type-body text-[#505b69]">
            Share your details once, or snap a quick photo of your current renewal bill to skip
            typing VINs and limits. Your dossier goes straight to our Grants Pass desk so we can
            shop 25+ carriers before calling you back.
          </p>
        </div>

        {/* Zero-Gap Switching & Mortgage Escrow Reassurance Band */}
        <div className="mt-10 rounded-lg border border-[#0f1e33]/[0.1] bg-white px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0f1e33]/[0.08] pb-3.5">
            <p className="type-sm font-semibold text-[#0f1e33]">
              How switching works with zero coverage gap
            </p>
            <p className="text-[13px] text-[#9a7438] font-medium">
              We handle mortgage escrow &amp; prior-carrier cancellation paperwork for you
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3 md:divide-x md:divide-[#0f1e33]/[0.08]">
            {SWITCHING_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={idx === 0 ? 'md:pr-5' : idx === 1 ? 'md:px-5' : 'md:pl-5'}
              >
                <p className="text-[12px] font-semibold tracking-wider text-[#9a7438] tabular">
                  STEP {item.step}
                </p>
                <p className="mt-1 type-sm font-semibold text-[#0f1e33]">{item.title}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#505b69]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Full Dynamic Underwriting Intake Form */}
          <div className="lg:col-span-8 rounded-lg border border-[#0f1e33]/[0.12] bg-[#f2efe8] p-6 sm:p-9">
            {dossier ? (
              <div>
                <div className="flex items-start gap-3 text-[#1e5645]">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                  <div>
                    <h3 className="type-subhead text-[#0f1e33]">
                      {dossier.isSample
                        ? 'Sample Quote Intake Dossier Preview'
                        : dossier.sentViaAjax
                          ? 'Quote request sent to JL Insurance'
                          : 'Quote intake dossier ready to send'}
                    </h3>
                    <p className="mt-1.5 type-sm text-[#505b69]">
                      {dossier.isSample
                        ? `This is the exact underwriting summary routed to ${AGENCY.email} when a prospect submits their intake.`
                        : dossier.sentViaAjax
                          ? `Your underwriting intake dossier has been routed to ${AGENCY.email}. A licensed producer will begin quoting across our 25+ carriers and follow up during your requested window.`
                          : `Click "Open in email app" below to send this formatted dossier directly to ${AGENCY.email}, or copy the summary for your records.`}
                    </p>
                  </div>
                </div>

                <pre className="mt-6 max-h-[380px] overflow-auto rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5 text-[13px] leading-relaxed text-[#17212e] whitespace-pre-wrap font-sans tabular">
                  {dossier.text}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${AGENCY.email}?subject=${encodeURIComponent(
                      `Quote Request: ${dossier.name} (${dossier.selectedLabels})`
                    )}&body=${encodeURIComponent(dossier.text)}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#152d4f] px-4 py-2 type-sm font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in email app</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#0f1e33]/[0.2] bg-[#faf9f6] px-4 py-2 type-sm font-medium text-[#0f1e33] hover:border-[#0f1e33] t-surface cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#1e5645]" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Copied summary' : 'Copy intake summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 type-sm font-medium text-[#505b69] hover:text-[#0f1e33] t-surface cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Back to form</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Step 1: Contact Information */}
                <div>
                  <h3 className="type-subhead text-[#0f1e33]">1. Your contact information</h3>
                  <p className="mt-1 type-sm text-[#505b69]">
                    So a licensed Grants Pass advisor can prepare your carrier comparisons and reach
                    out your preferred way.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="qName" className="block type-sm font-medium text-[#0f1e33]">
                        Full name *
                      </label>
                      <input
                        id="qName"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Miller"
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="qPhone" className="block type-sm font-medium text-[#0f1e33]">
                        Phone number *
                      </label>
                      <input
                        id="qPhone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(541) 555-0192"
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="qEmail" className="block type-sm font-medium text-[#0f1e33]">
                        Email address *
                      </label>
                      <input
                        id="qEmail"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="qContactPref" className="block type-sm font-medium text-[#0f1e33]">
                        Preferred contact method
                      </label>
                      <select
                        id="qContactPref"
                        value={contactPref}
                        onChange={(e) => setContactPref(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      >
                        <option value="Phone Call">Phone call</option>
                        <option value="Text Message">Text message</option>
                        <option value="Email First">Email first</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="qAdvisor" className="block type-sm font-medium text-[#0f1e33]">
                        Preferred advisor
                      </label>
                      <select
                        id="qAdvisor"
                        value={advisor}
                        onChange={(e) => setAdvisor(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      >
                        <option value="First Available Advisor">First available producer</option>
                        {TEAM_ADVISORS.filter((member) => member.isProducer).map((member) => (
                          <option key={member.name} value={member.name}>
                            {member.name} ({member.role})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="qCarrier" className="block type-sm font-medium text-[#0f1e33]">
                        Current carrier &amp; renewal <span className="font-normal text-[#505b69]">(optional)</span>
                      </label>
                      <input
                        id="qCarrier"
                        type="text"
                        value={currentCarrier}
                        onChange={(e) => setCurrentCarrier(e.target.value)}
                        placeholder="e.g. State Farm, renews May 15"
                        className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                      />
                    </div>
                  </div>

                  {/* Callback Window Picker */}
                  <div className="mt-5 rounded-md border border-[#0f1e33]/[0.1] bg-[#faf9f6] p-4">
                    <p className="inline-flex items-center gap-1.5 type-sm font-medium text-[#0f1e33]">
                      <Calendar className="h-4 w-4 text-[#9a7438]" />
                      <span>Preferred callback window</span>
                    </p>
                    <div
                      role="radiogroup"
                      aria-label="Preferred callback window"
                      className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      {CALLBACK_WINDOWS.map((slot) => {
                        const active = callbackWindow === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setCallbackWindow(slot)}
                            className={`rounded-md border px-3 py-2 text-left text-[13.5px] font-medium tabular t-surface cursor-pointer ${
                              active
                                ? 'border-[#152d4f] bg-[#152d4f]/[0.08] text-[#0f1e33]'
                                : 'border-[#0f1e33]/[0.12] bg-white text-[#505b69] hover:border-[#0f1e33]/35 hover:text-[#0f1e33]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Shortcut: Attach Current Declarations Page / Renewal Notice */}
                <div className="border-t border-[#0f1e33]/[0.1] pt-7">
                  <div className="rounded-md border border-dashed border-[#0f1e33]/30 bg-[#faf9f6] p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3">
                        <FileUp className="mt-0.5 h-5 w-5 shrink-0 text-[#9a7438]" />
                        <div>
                          <p className="type-sm font-semibold text-[#0f1e33]">
                            Shortcut: attach your current renewal bill or dec page{' '}
                            <span className="font-normal text-[#505b69]">(optional)</span>
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#505b69]">
                            Snap a phone photo or upload a PDF (up to 3 files) and skip typing VINs,
                            limits, or wildfire notice details below.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,image/*"
                          multiple
                          onChange={handleFilePick}
                          className="sr-only"
                          aria-label="Upload declarations page or renewal notice"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-[#0f1e33]/[0.2] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#0f1e33] hover:border-[#0f1e33] t-surface cursor-pointer"
                        >
                          Choose photo or PDF
                        </button>
                        <button
                          type="button"
                          onClick={handleAttachSampleDecPage}
                          className="text-[13px] font-medium text-[#9a7438] underline underline-offset-4 hover:text-[#0f1e33] t-surface cursor-pointer"
                        >
                          Attach sample PDF
                        </button>
                      </div>
                    </div>

                    {attachedFiles.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-[#0f1e33]/[0.08] pt-3">
                        {attachedFiles.map((file) => (
                          <li
                            key={file.id}
                            className="flex items-center justify-between gap-3 rounded border border-[#0f1e33]/[0.1] bg-white px-3 py-2 text-[13px]"
                          >
                            <span className="inline-flex min-w-0 items-center gap-2 text-[#0f1e33]">
                              <FileText className="h-4 w-4 shrink-0 text-[#9a7438]" />
                              <span className="truncate font-medium">{file.name}</span>
                              <span className="text-[#505b69] tabular shrink-0">({file.sizeLabel})</span>
                            </span>
                            <button
                              type="button"
                              aria-label={`Remove ${file.name}`}
                              onClick={() => removeFile(file.id)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded text-[#505b69] hover:bg-[#f2efe8] hover:text-[#0f1e33] cursor-pointer shrink-0"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Step 2: Coverage Types & Conditional Underwriting Fields */}
                <div className="border-t border-[#0f1e33]/[0.1] pt-7">
                  <h3 className="type-subhead text-[#0f1e33]">2. Coverage lines requesting *</h3>
                  <p className="mt-1 type-sm text-[#505b69]">
                    Check all that apply. Only the questions relevant to your selections appear
                    below.
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {QUOTE_CHECKBOX_OPTIONS.map((opt) => {
                      const checked = has(opt.key);
                      return (
                        <label
                          key={opt.key}
                          className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3.5 t-surface ${
                            checked
                              ? 'border-[#152d4f] bg-white'
                              : 'border-[#0f1e33]/[0.12] bg-[#faf9f6] hover:border-[#0f1e33]/30'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCoverage(opt.key)}
                            className="mt-1 h-4 w-4 accent-[#152d4f] shrink-0"
                          />
                          <div>
                            <p className="type-sm font-semibold text-[#0f1e33]">{opt.title}</p>
                            <p className="text-[13px] text-[#505b69]">{opt.subtitle}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {/* Conditional Underwriting Blocks */}
                  <div className="mt-6 space-y-5">
                    {has('auto') && (
                      <div className="rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5">
                        <h4 className="font-serif-editorial text-lg font-medium text-[#0f1e33]">
                          Auto quoting details
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="autoDrivers" className="block type-sm font-medium text-[#0f1e33]">
                              Number of drivers &amp; ages
                            </label>
                            <input
                              id="autoDrivers"
                              type="text"
                              value={autoDrivers}
                              onChange={(e) => setAutoDrivers(e.target.value)}
                              placeholder="e.g. 2 drivers (ages 34 & 32)"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="autoLimits" className="block type-sm font-medium text-[#0f1e33]">
                              Desired coverage level
                            </label>
                            <select
                              id="autoLimits"
                              value={autoLimits}
                              onChange={(e) => setAutoLimits(e.target.value)}
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            >
                              <option value="Full Coverage (100/300/100 Recommended)">
                                Full coverage (100/300/100 recommended)
                              </option>
                              <option value="Higher Protection (250/500/100)">
                                Higher protection (250/500/100)
                              </option>
                              <option value="Match My Current Coverage">Match my current coverage</option>
                              <option value="Liability Only">Liability only</option>
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="autoVehicles" className="block type-sm font-medium text-[#0f1e33]">
                              Vehicles (Year, make, model &amp; VIN if handy)
                            </label>
                            <textarea
                              id="autoVehicles"
                              rows={2}
                              value={autoVehicles}
                              onChange={(e) => setAutoVehicles(e.target.value)}
                              placeholder="e.g. 2022 Ford F-150 XLT, 2021 Subaru Outback"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="autoGarage" className="block type-sm font-medium text-[#0f1e33]">
                              Garaging street address &amp; ZIP
                            </label>
                            <input
                              id="autoGarage"
                              type="text"
                              value={autoGarage}
                              onChange={(e) => setAutoGarage(e.target.value)}
                              placeholder="Grants Pass, OR 97526"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {has('home') && (
                      <div className="rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5">
                        <h4 className="font-serif-editorial text-lg font-medium text-[#0f1e33]">
                          Home, landlord &amp; property details
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="sm:col-span-2">
                            <label htmlFor="homeAddress" className="block type-sm font-medium text-[#0f1e33]">
                              Property street address &amp; ZIP
                            </label>
                            <input
                              id="homeAddress"
                              type="text"
                              value={homeAddress}
                              onChange={(e) => setHomeAddress(e.target.value)}
                              placeholder="Street address, City, OR ZIP"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="homeOccupancy" className="block type-sm font-medium text-[#0f1e33]">
                              Occupancy / policy type
                            </label>
                            <select
                              id="homeOccupancy"
                              value={homeOccupancy}
                              onChange={(e) => setHomeOccupancy(e.target.value)}
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            >
                              <option value="Primary Homeowners">Primary homeowners (HO-3)</option>
                              <option value="Landlord / Rental Property">Landlord / rental property</option>
                              <option value="Condo (HO-6)">Condo (HO-6)</option>
                              <option value="Renters (HO-4)">Renters (HO-4)</option>
                              <option value="Secondary / Vacation Home">Secondary / vacation home</option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="homeYearBuilt" className="block type-sm font-medium text-[#0f1e33]">
                              Year built &amp; approx. sq. ft.
                            </label>
                            <input
                              id="homeYearBuilt"
                              type="text"
                              value={homeYearBuilt}
                              onChange={(e) => setHomeYearBuilt(e.target.value)}
                              placeholder="e.g. 1998, 2,150 sq ft"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="homeRoof" className="block type-sm font-medium text-[#0f1e33]">
                              Roof material &amp; approximate age
                            </label>
                            <input
                              id="homeRoof"
                              type="text"
                              value={homeRoof}
                              onChange={(e) => setHomeRoof(e.target.value)}
                              placeholder="e.g. Class A comp shingle, replaced 2020"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="homeUpdates" className="block type-sm font-medium text-[#0f1e33]">
                              Heating / wildfire defensible space
                            </label>
                            <input
                              id="homeUpdates"
                              type="text"
                              value={homeUpdates}
                              onChange={(e) => setHomeUpdates(e.target.value)}
                              placeholder="e.g. Heat pump, ember vents, 50ft cleared perimeter"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {has('commercial') && (
                      <div className="rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5">
                        <h4 className="font-serif-editorial text-lg font-medium text-[#0f1e33]">
                          Commercial &amp; SAIF workers&apos; comp details
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="bizName" className="block type-sm font-medium text-[#0f1e33]">
                              Business legal name
                            </label>
                            <input
                              id="bizName"
                              type="text"
                              value={bizName}
                              onChange={(e) => setBizName(e.target.value)}
                              placeholder="Company LLC"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="bizIndustry" className="block type-sm font-medium text-[#0f1e33]">
                              Industry / operations (CCB# if contractor)
                            </label>
                            <input
                              id="bizIndustry"
                              type="text"
                              value={bizIndustry}
                              onChange={(e) => setBizIndustry(e.target.value)}
                              placeholder="e.g. Electrical contractor, retail, fleet"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="bizRevenue" className="block type-sm font-medium text-[#0f1e33]">
                              Est. annual gross revenue / payroll
                            </label>
                            <input
                              id="bizRevenue"
                              type="text"
                              value={bizRevenue}
                              onChange={(e) => setBizRevenue(e.target.value)}
                              placeholder="e.g. $650k revenue / $180k payroll"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="bizEmployees" className="block type-sm font-medium text-[#0f1e33]">
                              Employee count &amp; needed lines
                            </label>
                            <input
                              id="bizEmployees"
                              type="text"
                              value={bizEmployees}
                              onChange={(e) => setBizEmployees(e.target.value)}
                              placeholder="e.g. 4 staff, GL, commercial auto, SAIF"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {has('recreation') && (
                      <div className="rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5">
                        <h4 className="font-serif-editorial text-lg font-medium text-[#0f1e33]">
                          Boat, RV &amp; motorcycle details
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="recType" className="block type-sm font-medium text-[#0f1e33]">
                              Recreation type
                            </label>
                            <select
                              id="recType"
                              value={recType}
                              onChange={(e) => setRecType(e.target.value)}
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            >
                              <option value="Boat / Watercraft">Boat / watercraft</option>
                              <option value="RV / Motorhome / Travel Trailer">
                                RV / motorhome / travel trailer
                              </option>
                              <option value="Motorcycle / Cruiser">Motorcycle / cruiser</option>
                              <option value="Side-by-Side / ATV / Off-Road">
                                Side-by-side / ATV / off-road
                              </option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="recValue" className="block type-sm font-medium text-[#0f1e33]">
                              Estimated value / purchase price
                            </label>
                            <input
                              id="recValue"
                              type="text"
                              value={recValue}
                              onChange={(e) => setRecValue(e.target.value)}
                              placeholder="e.g. $42,000"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="recDesc" className="block type-sm font-medium text-[#0f1e33]">
                              Year, make, model, length/engine &amp; storage
                            </label>
                            <input
                              id="recDesc"
                              type="text"
                              value={recDesc}
                              onChange={(e) => setRecDesc(e.target.value)}
                              placeholder="e.g. 2020 Willie Predator 21ft, stored in enclosed shop"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {has('umbrella') && (
                      <div className="rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] p-5">
                        <h4 className="font-serif-editorial text-lg font-medium text-[#0f1e33]">
                          Umbrella, life &amp; health / ACA details
                        </h4>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="umbType" className="block type-sm font-medium text-[#0f1e33]">
                              Specific need
                            </label>
                            <select
                              id="umbType"
                              value={umbType}
                              onChange={(e) => setUmbType(e.target.value)}
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            >
                              <option value="Personal Umbrella ($1M to $5M)">
                                Personal umbrella ($1M to $5M)
                              </option>
                              <option value="Commercial Umbrella / Excess">
                                Commercial umbrella / excess
                              </option>
                              <option value="Life Insurance (Term / Permanent)">
                                Life insurance (term / permanent)
                              </option>
                              <option value="Individual / Family Health (ACA)">
                                Individual / family health (ACA)
                              </option>
                              <option value="Multiple (Umbrella, Life & Health)">
                                Multiple (umbrella, life &amp; health)
                              </option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="umbDetails" className="block type-sm font-medium text-[#0f1e33]">
                              Coverage goal or household size
                            </label>
                            <input
                              id="umbDetails"
                              type="text"
                              value={umbDetails}
                              onChange={(e) => setUmbDetails(e.target.value)}
                              placeholder="e.g. $2M umbrella, 20-year term life, or family of 3"
                              className="mt-1 w-full rounded-md border border-[#0f1e33]/[0.16] bg-white px-3 py-2 type-sm text-[#17212e] focus:border-[#152d4f] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="border-t border-[#0f1e33]/[0.1] pt-6">
                  <label htmlFor="qNotes" className="block type-sm font-medium text-[#0f1e33]">
                    Additional notes, deadlines, or goals{' '}
                    <span className="font-normal text-[#505b69]">(optional)</span>
                  </label>
                  <textarea
                    id="qNotes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Closing on a home next week, received a wildfire non-renewal letter, buying a vehicle today, or looking to re-shop an upcoming renewal."
                    className="mt-1.5 w-full rounded-md border border-[#0f1e33]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="type-sm font-medium text-[#9f2c2c]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#152d4f] px-6 py-3 type-body font-medium text-[#faf9f6] hover:bg-[#0b192c] disabled:opacity-60 t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152d4f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
                  >
                    {isSubmitting ? 'Sending to JL Insurance...' : 'Send quote request to JL Insurance'}
                  </button>

                  <button
                    type="button"
                    onClick={handlePreviewSample}
                    className="type-sm font-medium text-[#505b69] underline decoration-[#505b69]/40 underline-offset-4 hover:text-[#0f1e33] t-surface cursor-pointer text-left sm:text-right"
                  >
                    Preview sample dossier
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Calm Process Sidebar & Same-Day Call/Text Direct Line */}
          <aside className="lg:col-span-4 rounded-lg border border-[#0f1e33]/[0.14] bg-[#0f1e33] p-7 text-[#f7f5f0] lg:sticky lg:top-[128px]">
            <p className="text-[13px] font-medium text-[#d6b67d]">What happens next</p>
            <h3 className="mt-1.5 font-serif-editorial text-2xl font-medium text-[#f7f5f0]">
              Real bindable numbers before you switch.
            </h3>
            <p className="mt-3 type-sm text-[#c6cfdb]">
              Instead of an inaccurate automated ballpark, your submission goes straight to a
              licensed producer&apos;s desk in Grants Pass.
            </p>

            <ol className="mt-6 space-y-5 border-t border-white/[0.12] pt-6 type-sm">
              <li className="flex items-start gap-3.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d6b67d]/50 text-[12px] font-semibold text-[#d6b67d] tabular">
                  1
                </span>
                <span className="text-[#c6cfdb]">
                  <strong className="font-medium text-[#f7f5f0]">Direct inbox routing:</strong> Your
                  organized dossier arrives straight in our Grants Pass quoting queue.
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d6b67d]/50 text-[12px] font-semibold text-[#d6b67d] tabular">
                  2
                </span>
                <span className="text-[#c6cfdb]">
                  <strong className="font-medium text-[#f7f5f0]">25-carrier comparison:</strong> A
                  producer runs your profile across national and Pacific NW underwriters.
                </span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d6b67d]/50 text-[12px] font-semibold text-[#d6b67d] tabular">
                  3
                </span>
                <span className="text-[#c6cfdb]">
                  <strong className="font-medium text-[#f7f5f0]">Clear side-by-side review:</strong>{' '}
                  We call, text, or email with real bindable numbers in plain English.
                </span>
              </li>
            </ol>

            <div className="mt-7 border-t border-white/[0.12] pt-6">
              <p className="type-sm font-semibold text-[#d6b67d]">Need a same-day binder?</p>
              <p className="mt-1.5 text-[13.5px] text-[#c6cfdb]">
                At a dealership or closing table right now? Call or text a photo of the VIN to our
                Grants Pass desk.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={AGENCY.phoneHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-white/25 px-4 py-2 type-sm font-medium text-[#f7f5f0] hover:border-[#d6b67d] hover:text-[#d6b67d] tabular t-surface"
                >
                  <Phone className="h-4 w-4 text-[#d6b67d]" />
                  <span>Call {AGENCY.phoneDisplay}</span>
                </a>
                <a
                  href={SMS_TEMPLATES.dealership}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-white/[0.08] px-4 py-2 text-[13.5px] font-medium text-[#f7f5f0] hover:bg-white/[0.14] tabular t-surface"
                >
                  <MessageSquare className="h-4 w-4 text-[#d6b67d]" />
                  <span>Text {AGENCY.smsDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
