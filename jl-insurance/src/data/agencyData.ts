import ashtonPhoto from '../assets/team-ashton-thompson.webp';
import austinPhoto from '../assets/team-austin-milligan.webp';
import teamGroupPhoto from '../assets/team-group.webp';
import jeffPhoto from '../assets/team-jeff-fogelquist.webp';
import jordanPhoto from '../assets/team-jordan-farmer.webp';
import reneePhoto from '../assets/team-renee-andrews.webp';

export type CoverageCategory = 'All' | 'Personal' | 'Commercial' | 'Recreation' | 'Excess';
export type CarrierCategory = 'All' | 'Personal' | 'Commercial' | 'Regional' | 'Specialty';
export type QuoteCoverageKey = 'auto' | 'home' | 'commercial' | 'recreation' | 'umbrella';

export interface ExternalPartnerLink {
  label: string;
  href: string;
}

export interface CoverageLine {
  id: string;
  category: Exclude<CoverageCategory, 'All'>;
  groupLabel: string;
  title: string;
  summary: string;
  bullets: string[];
  quoteKey: QuoteCoverageKey;
  checkboxValue: string;
  externalLinks?: ExternalPartnerLink[];
}

export interface CarrierPartner {
  name: string;
  category: Exclude<CarrierCategory, 'All'>;
  flagship?: boolean;
  note: string;
}

export interface TeamAdvisor {
  initials: string;
  photo: string;
  name: string;
  firstName: string;
  role: string;
  credential: string;
  bio: string;
  isProducer: boolean;
}

export interface ClientReview {
  contextLabel: string;
  quote: string;
  author: string;
  town: string;
  policyMix: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface ClaimsLine {
  carrier: string;
  phone: string;
  href: string;
  note: string;
}

export interface UrgentFastLane {
  id: 'dealership' | 'wildfire' | 'contractor';
  title: string;
  detail: string;
  actionLabel: string;
}

export const TEAM_GROUP_PHOTO = teamGroupPhoto;

export const AGENCY = {
  name: 'JL Insurance, LLC',
  shortName: 'JL Insurance',
  tagline: 'We do the shopping, you do the saving.',
  experienceSince: '2002',
  locationShort: 'Grants Pass, Oregon',
  addressLine1: '820 NE 7th St, Suite 1',
  addressLine2: 'Grants Pass, OR 97526',
  fullAddress: '820 NE 7th St, Suite 1, Grants Pass, OR 97526',
  mapsUrl: 'https://maps.google.com/?q=820+NE+7th+St+Ste+1+Grants+Pass+OR+97526',
  googleReviewsUrl:
    'https://www.google.com/search?q=JL+Insurance+LLC+Grants+Pass+Oregon+reviews',
  phoneDisplay: '(541) 295-8880',
  phoneHref: 'tel:+15412958880',
  smsDisplay: '(541) 631-4393',
  smsHref: 'sms:+15416314393',
  faxDisplay: '(541) 291-4586',
  email: 'quotes@jlinsurancellc.com',
  facebookUrl: 'https://www.facebook.com/jefffogelquistinsurance/',
  linkedinUrl: 'https://www.linkedin.com/in/jeff-fogelquist-3832b97',
  healthSherpaUrl: 'https://www.healthsherpa.com/?_agent_id=jeff-fogelquist',
  healthcareGovUrl: 'https://www.healthcare.gov/',
  eventHelperUrl: 'https://www.theeventhelper.com/#uLa5ss',
  nextQuickQuoteUrl:
    'https://track.nextinsurance.com/links?agent_affiliation=AKwI9qxSRIPfXtP8&serial=992855993&channel=affiliation',
  hoursSummary: 'Mon to Wed & Fri: 9:00 AM to 5:00 PM · Thu: 10:30 AM to 5:00 PM PT',
  hoursList: [
    { day: 'Monday', hours: '9:00 AM to 5:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM to 5:00 PM' },
    { day: 'Wednesday', hours: '9:00 AM to 5:00 PM' },
    { day: 'Thursday', hours: '10:30 AM to 5:00 PM' },
    { day: 'Friday', hours: '9:00 AM to 5:00 PM' },
    { day: 'Saturday & Sunday', hours: 'Closed (Online intake 24/7)' },
  ],
  serviceArea:
    'Grants Pass, Merlin, Rogue River, Cave Junction, Medford, and statewide across Oregon',
};

function buildSmsHref(message: string): string {
  return `sms:+15416314393?body=${encodeURIComponent(message)}`;
}

export const SMS_TEMPLATES = {
  general: buildSmsHref(
    "Hi JL Insurance, I'd like to compare insurance quotes across your Oregon carriers."
  ),
  dealership: buildSmsHref(
    "Hi JL Insurance, I'm at a dealership or closing today and need a same-day binder. Sending a photo of the VIN or renewal page now."
  ),
  wildfire: buildSmsHref(
    'Hi JL Insurance, I received a homeowners renewal increase or Oregon wildfire notice (ORS 742.277). Sending a photo of the notice now.'
  ),
  office: buildSmsHref(
    'Hi JL Insurance Grants Pass desk, I have a quick insurance question or policy update.'
  ),
};

export const SWITCHING_STEPS = [
  {
    step: '01',
    title: 'Real bindable numbers first',
    detail:
      'Nothing changes on your current policies until you review clear side-by-side carrier options and tell us to move forward.',
  },
  {
    step: '02',
    title: 'We update your mortgage escrow',
    detail:
      'Switching homeowners? Our Grants Pass desk sends updated evidence of insurance directly to your mortgage lender or escrow officer.',
  },
  {
    step: '03',
    title: 'Zero-gap cancellation & refund',
    detail:
      'We align effective dates to the minute and prepare your old-carrier cancellation notice so any unearned premium refund comes back cleanly.',
  },
];

export const URGENT_FAST_LANES: UrgentFastLane[] = [
  {
    id: 'dealership',
    title: 'At a dealership or closing today?',
    detail: 'Same-day auto binders, ID cards, and lender proof.',
    actionLabel: 'Start urgent binder',
  },
  {
    id: 'wildfire',
    title: 'Wildfire non-renewal or rate hike?',
    detail: 'ORS 742.277 options & 25-carrier property re-shop.',
    actionLabel: 'See Oregon options',
  },
  {
    id: 'contractor',
    title: 'Need a jobsite COI or SAIF quote?',
    detail: "General liability, work trucks, and Oregon workers' comp.",
    actionLabel: 'Commercial fast lane',
  },
];

export const WILDFIRE_GUIDE = {
  intro:
    'In Josephine and Jackson County, keeping strong homeowners coverage is less about whether fire is covered (Oregon is a standard-fire state) and more about navigating carrier non-renewals and mitigation credits before your deadline.',
  nonRenewalSteps: [
    {
      title: '1. Read your ORS 742.277 wildfire notice',
      detail:
        'Under Oregon law (ORS 742.277), insurers non-renewing or raising rates for wildfire risk must explain the property-specific factors and mitigation credits available. Keep that letter handy.',
    },
    {
      title: '2. Document your home hardening before re-shopping',
      detail:
        'Carriers reward Class A roofing, 1/8-inch ember-resistant vents, cleared 50-foot defensible space, and updated heating or plumbing. Even a few photos from your phone can reopen standard Oregon markets.',
    },
    {
      title: '3. Shop standard + specialty markets before the FAIR Plan',
      detail:
        'The Oregon FAIR Plan is a last-resort basic fire policy that settles at actual cash value and excludes personal liability. We check Pacific NW admitted and surplus markets first so you keep real replacement-cost protection.',
    },
  ],
  dealershipChecklist: [
    'Vehicle VIN (a quick phone photo of the window sticker works)',
    'Dealership finance fax/email and lienholder name',
    'Driver names and current declarations page if switching carriers',
  ],
};

export const AI_CONCIERGE_CONFIG = {
  enabled: true,
  name: 'JL Coverage Concierge',
  launcherLabel: 'Ask JL Concierge',
  mobileLabel: 'Ask JL',
  workerEndpoint: 'https://kcg-agent.kris24greer.workers.dev',
  welcomeMessage:
    'Welcome to JL Insurance in Grants Pass. Ask about auto, wildfire non-renewals, life, ACA health, commercial, or SAIF coverage, or share your details and I can pre-fill your quote intake for our team.',
  quickPrompts: [
    "I'm buying a vehicle at a dealership today. How fast can you bind coverage?",
    'My homeowners renewal jumped or got non-renewed for wildfire. What are my options?',
    "We're a Southern Oregon contractor needing GL and SAIF workers' comp.",
  ],
  knowledgeBase: [
    'Agency: JL Insurance, LLC ("We do the shopping, you do the saving."). Independent business and personal insurance agency serving all of Oregon from 820 NE 7th St, Suite 1, Grants Pass, OR 97526. Call: (541) 295-8880. Dedicated Text Line: (541) 631-4393. Fax: (541) 291-4586.',
    'Office Hours (Pacific Time): Mon-Wed & Fri 9:00 AM - 5:00 PM; Thursday 10:30 AM - 5:00 PM; Closed Saturday & Sunday. Online quote intake is open 24/7.',
    'Grants Pass Team: Jeff Fogelquist (Owner, Licensed Oregon Producer, NPN #7401892, in insurance since 2002, Grants Pass High School & SOU accounting graduate), Austin Milligan (Producer, joined Jan 2025), Ashton Thompson (Producer, joined Dec 2025), Renee Andrews (Producer, joined Apr 2026), and Jordan Farmer (IT & Systems, 13 years IT experience).',
    'Independent Advantage: Represents 25+ national, Pacific Northwest regional, and specialty carriers including Travelers, Liberty Mutual, The Hartford, SAIF Corporation, Safeco, Oregon Mutual, Mutual of Enumclaw, Progressive, Berkshire Hathaway GUARD, Bristol West Insurance Group, AmTrust, Nationwide, Chubb, Foremost, Hagerty, Grange, Kemper, Encompass, Markel, Hiscox, Employers, National General, Stillwater, CNA, and MetLife Auto & Home.',
    'Oregon Wildfire & Renewal Help: Helps Josephine & Jackson County homeowners facing wildfire non-renewals or rate hikes under ORS 742.277, reviews mitigation credits (Class A roofs, ember vents, 50ft defensible space), and checks standard & specialty markets before the Oregon FAIR Plan.',
    "Coverage Lines: Personal Auto & Multi-Vehicle (including same-day dealership binders), Homeowners / Condo / Renters (including rural Josephine County & wildfire-zone underwriting options), Landlord & Rental Properties, Commercial General Liability / BOP / Commercial Auto / Certificates of Insurance (COIs) + instant commercial quote option via NEXT Insurance & special event/wedding insurance via The Event Helper, Oregon SAIF & private Workers' Compensation, Boat / RV / Motorcycle / Off-Road, Personal & Commercial Umbrella ($1M-$5M+), Life Insurance (term, whole & family income protection), and Individual/Family Health (ACA via HealthSherpa & Healthcare.gov, recognized in the Healthcare.gov Marketplace Circle of Champions).",
    'Quoting Process: JL Insurance intentionally does not show inaccurate automated ballparks. Visitors submit their contact details (and optionally attach a photo or PDF of their current declarations page) on the #quote section; the structured Quote Intake Dossier routes directly to the Grants Pass team so a licensed producer can compare 25+ carriers and follow up with real bindable numbers.',
    'Available Website Sections for suggestedAction.tab: #top, #coverage, #carriers, #team, #reviews, #quote.',
  ].join('\n'),
};

export const COVERAGE_LINES: CoverageLine[] = [
  {
    id: 'auto',
    category: 'Personal',
    groupLabel: 'Personal auto · Same-day binders',
    title: 'Auto & multi-vehicle insurance',
    summary:
      'Straightforward coverage for daily I-5 commutes, family vehicles, teen drivers, and same-day dealership pickups across Grants Pass and Medford.',
    bullets: [
      'Liability, collision, comprehensive & Oregon PIP',
      'Uninsured & underinsured motorist protection',
      'Same-day dealership binders & Oregon ID cards',
      'Multi-car and home-auto bundle credits',
    ],
    quoteKey: 'auto',
    checkboxValue: 'Auto',
  },
  {
    id: 'home',
    category: 'Personal',
    groupLabel: 'Rural & wildfire-zone property',
    title: 'Homeowners, condo & renters',
    summary:
      'Replacement-cost policies tailored for Josephine County homes, rural acreage, older roofs, and wildfire non-renewal recoveries.',
    bullets: [
      'Dwelling replacement cost & extended coverage',
      'Wildfire mitigation & defensible-space credit review',
      'Water backup, earthquake & scheduled valuables',
      'HO-3 homeowners, HO-6 condo & HO-4 renters',
    ],
    quoteKey: 'home',
    checkboxValue: 'Home / Property / Landlord',
  },
  {
    id: 'landlord',
    category: 'Personal',
    groupLabel: 'Investment property',
    title: 'Landlord & rental properties',
    summary:
      'Dedicated landlord dwelling forms for single-family rentals, duplexes, and residential portfolios across Southern Oregon.',
    bullets: [
      'Dwelling & premises liability protection',
      'Loss of rental income after covered claims',
      'Multi-property scheduling under one advisor',
      'Options for vacant or remodeling properties',
    ],
    quoteKey: 'home',
    checkboxValue: 'Home / Property / Landlord',
  },
  {
    id: 'commercial',
    category: 'Commercial',
    groupLabel: 'Contractors, business & events',
    title: 'Commercial liability, BOP & fleet',
    summary:
      'Practical commercial programs for Grants Pass contractors, trades, retail storefronts, offices, fleets, and one-day special events.',
    bullets: [
      'General liability & Business Owners Policies (BOP)',
      'Commercial auto, work trucks & contractor tools',
      'Same-morning Certificates of Insurance (COIs)',
      'Special event & wedding coverage via The Event Helper',
    ],
    quoteKey: 'commercial',
    checkboxValue: "Commercial & SAIF Workers' Comp",
    externalLinks: [
      { label: 'Instant commercial quote (NEXT)', href: AGENCY.nextQuickQuoteUrl },
      { label: 'Event & wedding insurance', href: AGENCY.eventHelperUrl },
    ],
  },
  {
    id: 'saif',
    category: 'Commercial',
    groupLabel: 'Oregon employers',
    title: "Workers' compensation & SAIF",
    summary:
      "Direct access to Oregon's SAIF Corporation alongside private commercial workers' compensation carriers to keep your crew compliant.",
    bullets: [
      'SAIF Corporation & private market comparisons',
      'Class code review & payroll audit guidance',
      'Experience modification (E-Mod) review',
      'Coordinated under one roof with commercial auto & GL',
    ],
    quoteKey: 'commercial',
    checkboxValue: "Commercial & SAIF Workers' Comp",
  },
  {
    id: 'recreation',
    category: 'Recreation',
    groupLabel: 'Rogue River & backcountry',
    title: 'Boat, RV, motorcycle & off-road',
    summary:
      'Built for Rogue River jet boats, fifth-wheels, motorhomes, cruisers, and Southern Oregon trail gear.',
    bullets: [
      'Agreed-value hull, trailer & personal gear coverage',
      'Full-timer & seasonal RV options with roadside help',
      'Motorcycle, ATV & side-by-side protection',
      'Specialty underwriting via Foremost, Progressive & Hagerty',
    ],
    quoteKey: 'recreation',
    checkboxValue: 'Boat, RV & Motorcycle',
  },
  {
    id: 'umbrella',
    category: 'Excess',
    groupLabel: 'Asset protection',
    title: 'Personal & commercial umbrella',
    summary:
      'An extra $1M to $5M+ layer of liability protection above your underlying auto, home, landlord, or business policies.',
    bullets: [
      'Protects savings, home equity & future earnings',
      'Broad excess liability & legal defense coverage',
      'Coordinated underlying limit verification',
      'Affordable annual premiums across bundled carriers',
    ],
    quoteKey: 'umbrella',
    checkboxValue: 'Umbrella, Life & Health / ACA',
  },
  {
    id: 'life',
    category: 'Excess',
    groupLabel: 'Family protection',
    title: 'Life insurance',
    summary:
      'Your life insurance gives your family choices by helping pay off debts, meet housing payments and ongoing living expenses, and fund college educations.',
    bullets: [
      'Term life options for mortgage & income protection',
      'Permanent & whole life planning for long-term goals',
      'Key-person & buy-sell coverage for business owners',
      'Clear side-by-side carrier comparisons without pressure',
    ],
    quoteKey: 'umbrella',
    checkboxValue: 'Umbrella, Life & Health / ACA',
  },
  {
    id: 'health',
    category: 'Excess',
    groupLabel: 'Healthcare.gov Marketplace Circle of Champions',
    title: 'Health, ACA & supplemental plans',
    summary:
      'Clear local guidance navigating individual and family ACA health plans, Open Enrollment, and qualifying life events through HealthSherpa and Healthcare.gov.',
    bullets: [
      'Plan network & deductible side-by-side comparisons',
      'Direct online enrollment via Jeff’s HealthSherpa portal',
      'Self-employed & small business owner support',
      'Year-round help from our Grants Pass desk',
    ],
    quoteKey: 'umbrella',
    checkboxValue: 'Umbrella, Life & Health / ACA',
    externalLinks: [
      { label: 'HealthSherpa ACA quote', href: AGENCY.healthSherpaUrl },
      { label: 'Healthcare.gov', href: AGENCY.healthcareGovUrl },
    ],
  },
];

export const CARRIERS: CarrierPartner[] = [
  { name: 'Travelers', category: 'Personal', flagship: true, note: 'Home, auto, valuable items & commercial packages.' },
  { name: 'Oregon Mutual', category: 'Regional', flagship: true, note: 'Northwest-rooted carrier built for Oregon homes, farms & businesses.' },
  { name: 'Safeco Insurance', category: 'Personal', flagship: true, note: 'Strong Pacific Northwest personal lines, landlord & bundle credits.' },
  { name: 'The Hartford', category: 'Commercial', flagship: true, note: 'Small business BOP, commercial auto & personal lines.' },
  { name: 'SAIF Corporation', category: 'Regional', flagship: true, note: "Oregon's leading workers' compensation carrier for local employers." },
  { name: 'Mutual of Enumclaw', category: 'Regional', flagship: true, note: 'Member-focused insurer for PNW properties and commercial risks.' },
  { name: 'Progressive', category: 'Personal', flagship: true, note: 'Personal auto, commercial auto, boat, RV & motorcycle.' },
  { name: 'Chubb', category: 'Personal', flagship: true, note: 'High-value homes, custom estates, collections & executive umbrella.' },
  { name: 'Liberty Mutual', category: 'Personal', note: 'Flexible multi-policy personal auto, home & umbrella.' },
  { name: 'Bristol West Insurance Group', category: 'Personal', note: 'Flexible personal auto coverage for a wide range of Oregon drivers.' },
  { name: 'Berkshire Hathaway GUARD', category: 'Commercial', note: "Commercial packages, workers' comp & business liability." },
  { name: 'AmTrust Financial', category: 'Commercial', note: "Small-to-midsize commercial liability & workers' comp." },
  { name: 'Nationwide', category: 'Commercial', note: 'Personal, agribusiness, commercial fleet & specialty solutions.' },
  { name: 'Foremost Insurance', category: 'Specialty', note: 'Manufactured homes, landlords, vacant properties & RVs.' },
  { name: 'Hagerty', category: 'Specialty', note: 'Agreed-value protection for classic cars, collectors & vintage boats.' },
  { name: 'Grange Insurance Assoc.', category: 'Regional', note: 'Northwest carrier serving Oregon families, farms & rural properties.' },
  { name: 'Kemper', category: 'Personal', note: 'Flexible auto and personal lines underwriting across driver profiles.' },
  { name: 'Encompass', category: 'Personal', note: 'Unified single-deductible package policies for home and auto.' },
  { name: 'Markel', category: 'Specialty', note: 'Specialty marine, boats, equine, events & niche commercial risks.' },
  { name: 'Hiscox', category: 'Commercial', note: 'Professional liability (E&O) and general liability for small firms.' },
  { name: 'Employers', category: 'Commercial', note: "Dedicated workers' compensation for low-to-medium hazard trades." },
  { name: 'National General', category: 'Specialty', note: 'RV, specialty auto, collector & flexible personal coverage.' },
  { name: 'Stillwater Insurance', category: 'Personal', note: 'Homeowners, condo, renters & landlord property markets.' },
  { name: 'CNA Insurance', category: 'Commercial', note: 'Commercial property, professional & excess umbrella coverage.' },
  { name: 'MetLife Auto & Home', category: 'Personal', note: 'Established household protection with broad endorsement options.' },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Carrier options',
    captive: "Locked into 1 insurance company's pricing and rules.",
    independent: 'We shop 25+ national & Pacific NW carriers so you do not have to.',
  },
  {
    feature: 'Renewal rate increases',
    captive: 'Can only raise deductibles or trim coverage limits.',
    independent: 'Re-shops your policies across 20+ markets while keeping your local advisor.',
  },
  {
    feature: 'Oregon wildfire & rural rules',
    captive: 'One non-renewal letter leaves you starting over elsewhere.',
    independent: 'Access to regional, standard, and specialty markets built for Josephine County.',
  },
  {
    feature: 'Business + personal coordination',
    captive: "Often requires separate agencies for commercial fleets or SAIF workers' comp.",
    independent: 'Coordinates home, auto, commercial liability, fleet, and SAIF under one Grants Pass roof.',
  },
  {
    feature: 'Who they represent',
    captive: 'Primarily the parent insurance corporation.',
    independent: 'You, our Grants Pass and Southern Oregon policyholders.',
  },
];

export const TEAM_ADVISORS: TeamAdvisor[] = [
  {
    initials: 'JF',
    photo: jeffPhoto,
    name: 'Jeff Fogelquist',
    firstName: 'Jeff',
    role: 'Owner',
    credential: 'Licensed Oregon Producer · NPN #7401892 · Since 2002',
    bio: 'Jeff grew up in Southern Oregon, graduating from Grants Pass High School and Southern Oregon University with a degree in accounting. Married to Lisa since 1996 with three Grants Pass High School graduates, Jeff has been working in the insurance industry since 2002.',
    isProducer: true,
  },
  {
    initials: 'AM',
    photo: austinPhoto,
    name: 'Austin Milligan',
    firstName: 'Austin',
    role: 'Producer',
    credential: 'Licensed Oregon Producer · Joined Jan 2025',
    bio: 'Born in Southern Oregon, Austin grew up in Tucson, Arizona and moved back to Oregon in 2017. After serving a two-year church mission in Iowa, he returned home, earned his insurance license, and joined the JL Insurance team in January 2025.',
    isProducer: true,
  },
  {
    initials: 'AT',
    photo: ashtonPhoto,
    name: 'Ashton Thompson',
    firstName: 'Ashton',
    role: 'Producer',
    credential: 'Licensed Oregon Producer · Joined Dec 2025',
    bio: 'Licensed Grants Pass producer helping Southern Oregon households and local businesses compare auto, homeowners, and specialty options across our independent carrier roster. Ashton joined the JL Insurance team in December 2025.',
    isProducer: true,
  },
  {
    initials: 'RA',
    photo: reneePhoto,
    name: 'Renee Andrews',
    firstName: 'Renee',
    role: 'Producer',
    credential: 'Licensed Oregon Producer · Joined Apr 2026',
    bio: 'Renee moved to Grants Pass in 2026 to be closer to family. After 28 years in the restaurant industry, she brought her responsive, people-first service mindset to insurance and joined the JL Insurance team in April 2026.',
    isProducer: true,
  },
  {
    initials: 'JF',
    photo: jordanPhoto,
    name: 'Jordan Farmer',
    firstName: 'Jordan',
    role: 'IT & Systems',
    credential: 'Network & Systems Administration · Grants Pass',
    bio: "Jordan grew up in Grants Pass, Oregon and has worked in the IT industry for 13 years with a focus on network and systems administration, keeping JL Insurance's client data and office technology running smoothly.",
    isProducer: false,
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    contextLabel: 'Same-day dealership binder',
    quote:
      'We were sitting at the dealership late on a Friday afternoon needing immediate proof of insurance. Jeff answered right away, compared carriers, and had our new policy bound before the finance office finished paperwork.',
    author: 'David R.',
    town: 'Grants Pass, OR',
    policyMix: 'Auto & Multi-Policy Bundle',
  },
  {
    contextLabel: 'Home & auto renewal savings',
    quote:
      'After our previous insurer raised rates two years in a row, JL Insurance shopped our home and vehicles across multiple companies. They improved our liability limits and still saved our family meaningful money every year.',
    author: 'Sarah & Tom K.',
    town: 'Merlin, OR',
    policyMix: 'Homeowners & Auto',
  },
  {
    contextLabel: 'Clear, no-pressure advice',
    quote:
      'Nobody pushed unnecessary add-ons. The team walked us line-by-line through our landlord and umbrella policies in everyday language so we actually understood what was covered.',
    author: 'Linda M.',
    town: 'Rogue River, OR',
    policyMix: 'Landlord & Umbrella',
  },
  {
    contextLabel: 'Local commercial partner',
    quote:
      "Having one local Grants Pass office handle our commercial liability, work trucks, and SAIF workers' comp saves us hours every quarter, especially when a general contractor needs a certificate the same morning.",
    author: 'Mike B.',
    town: 'Cave Junction, OR',
    policyMix: "Commercial & SAIF Workers' Comp",
  },
];

export const GUIDE_FAQS: GuideFaq[] = [
  {
    q: "Why don't you show an instant online price estimate?",
    a: 'Automated web estimators rarely pull accurate Oregon property, roof, or carrier-specific bundle credits, which leads to bait-and-switch pricing. Submitting our form (or attaching your current renewal page) lets a licensed producer run real bindable quotes across 25+ carriers before calling you.',
  },
  {
    q: 'What helps your team quote the fastest?',
    a: 'Snapping a quick photo or PDF of your current declarations page or renewal bill (or texting it to (541) 631-4393) is the fastest shortcut. Otherwise, share what you know about your vehicles, address, or renewal date and we will take care of the rest.',
  },
  {
    q: 'Does using an independent agency cost extra?',
    a: 'No. Carriers build agent compensation into their standard rates whether you buy direct or work with JL Insurance, except with us you get 25+ markets and a dedicated Grants Pass office at no extra cost.',
  },
  {
    q: 'Can you help if I received a wildfire non-renewal notice in Josephine County?',
    a: 'Yes. Oregon law (ORS 742.277) requires carriers to explain wildfire decisions and mitigation credits. We document your roof and defensible-space updates and shop admitted Pacific NW and specialty carriers before you ever consider the limited Oregon FAIR Plan.',
  },
  {
    q: "Do you handle commercial insurance, special events, and Oregon SAIF workers' comp?",
    a: "Yes. We quote commercial general liability, Business Owners Policies (BOP), commercial auto fleets, special event insurance via The Event Helper, and Oregon SAIF or private workers' compensation, with same-morning jobsite COIs.",
  },
  {
    q: 'Can I pick which producer handles my quote?',
    a: 'Absolutely. Select Jeff, Austin, Ashton, or Renee in the Team section or inside the Request a Quote form, and your intake dossier will route directly to their desk.',
  },
];

export const QUOTE_CHECKBOX_OPTIONS: {
  key: QuoteCoverageKey;
  value: string;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'auto',
    value: 'Auto',
    title: 'Auto insurance',
    subtitle: 'Personal vehicles, multi-car & new purchases',
  },
  {
    key: 'home',
    value: 'Home / Property / Landlord',
    title: 'Home, renters & landlord',
    subtitle: 'Primary residences, wildfire zones, rentals & condos',
  },
  {
    key: 'commercial',
    value: "Commercial & SAIF Workers' Comp",
    title: 'Commercial & SAIF',
    subtitle: "General liability, BOP, fleet, events & workers' comp",
  },
  {
    key: 'recreation',
    value: 'Boat, RV & Motorcycle',
    title: 'Boat, RV & motorcycle',
    subtitle: 'Watercraft, motorhomes, trailers & bikes',
  },
  {
    key: 'umbrella',
    value: 'Umbrella, Life & Health / ACA',
    title: 'Umbrella, life & health / ACA',
    subtitle: 'Excess liability, family life insurance or ACA health',
  },
];

export const CALLBACK_WINDOWS: string[] = [
  'Morning · 9:00 to 11:30 AM PT',
  'Midday · 11:30 AM to 2:00 PM PT',
  'Afternoon · 2:00 to 4:45 PM PT',
  'Same-day dealership / closing',
];

export const CLAIMS_DIRECTORY: ClaimsLine[] = [
  { carrier: 'Travelers', phone: '(800) 252-4633', href: 'tel:+18002524633', note: '24/7 Personal & Commercial Claims' },
  { carrier: 'Safeco Insurance', phone: '(800) 332-3226', href: 'tel:+18003323226', note: '24/7 Auto, Home & Landlord Claims' },
  { carrier: 'Oregon Mutual', phone: '(800) 934-3809', href: 'tel:+18009343809', note: '24/7 Regional Oregon Claims' },
  { carrier: 'The Hartford', phone: '(800) 243-5860', href: 'tel:+18002435860', note: '24/7 Business & Auto Claims' },
  { carrier: 'Progressive', phone: '(800) 776-4737', href: 'tel:+18007764737', note: '24/7 Auto, Boat, RV & Commercial' },
  { carrier: 'SAIF Corporation', phone: '(888) 373-8689', href: 'tel:+18883738689', note: "Oregon Workers' Comp Claim Reporting" },
];

export interface OfficeStatus {
  isOpen: boolean;
  shortLabel: string;
  detailLabel: string;
}

export function getPacificOfficeStatus(now: Date = new Date()): OfficeStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const day = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10);
    const minute = parseInt(parts.find((p) => p.type === 'minute')?.value ?? '0', 10);
    const mins = hour * 60 + minute;

    if (['Mon', 'Tue', 'Wed', 'Fri'].includes(day)) {
      const isOpen = mins >= 540 && mins < 1020;
      return {
        isOpen,
        shortLabel: isOpen ? 'Open now · Until 5:00 PM PT' : 'After hours · Quote intake open 24/7',
        detailLabel: isOpen ? 'Open now in Grants Pass' : 'After hours · Online intake active',
      };
    }

    if (day === 'Thu') {
      const isOpen = mins >= 630 && mins < 1020;
      return {
        isOpen,
        shortLabel: isOpen
          ? 'Open now · Until 5:00 PM PT'
          : mins < 630
            ? 'Opens today at 10:30 AM PT'
            : 'After hours · Quote intake open 24/7',
        detailLabel: isOpen
          ? 'Open now in Grants Pass'
          : mins < 630
            ? 'Opens at 10:30 AM PT today'
            : 'After hours · Online intake active',
      };
    }

    return {
      isOpen: false,
      shortLabel: 'Weekend · Online quote intake active',
      detailLabel: 'Closed for weekend · Online intake active',
    };
  } catch {
    return {
      isOpen: false,
      shortLabel: 'Mon to Fri · Grants Pass, OR',
      detailLabel: 'Grants Pass office (Pacific Time)',
    };
  }
}
