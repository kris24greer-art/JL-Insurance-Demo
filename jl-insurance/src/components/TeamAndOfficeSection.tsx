import { ArrowRight, ExternalLink, MapPin, MessageSquare, Phone, Printer } from 'lucide-react';
import {
  AGENCY,
  SMS_TEMPLATES,
  TEAM_ADVISORS,
  TEAM_GROUP_PHOTO,
  type OfficeStatus,
} from '../data/agencyData';

interface TeamAndOfficeSectionProps {
  officeStatus: OfficeStatus;
  onSelectAdvisor: (advisorName: string) => void;
}

function GrantsPassOfficeMap() {
  return (
    <div className="overflow-hidden rounded-lg border border-white/[0.14] bg-[#172b47]">
      <svg
        viewBox="0 0 480 225"
        role="img"
        aria-label="Map showing JL Insurance at 820 NE 7th Street, Suite 1 in Grants Pass, Oregon"
        className="w-full h-auto block"
      >
        <rect width="480" height="225" fill="#13243b" />
        {/* Clean Grants Pass street grid */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1.2">
          <line x1="0" y1="54" x2="480" y2="54" />
          <line x1="0" y1="108" x2="480" y2="108" />
          <line x1="0" y1="162" x2="480" y2="162" />
          <line x1="92" y1="0" x2="92" y2="225" />
          <line x1="196" y1="0" x2="196" y2="225" />
          <line x1="304" y1="0" x2="304" y2="225" />
          <line x1="398" y1="0" x2="398" y2="225" />
        </g>

        {/* Rogue River curve */}
        <path
          d="M 0 198 C 120 180, 260 212, 480 184"
          fill="none"
          stroke="rgba(128, 178, 214, 0.28)"
          strokeWidth="14"
        />

        {/* NE 7th St (north-south corridor) & NE E St / Hwy 199 */}
        <line x1="248" y1="0" x2="248" y2="225" stroke="rgba(214, 182, 125, 0.55)" strokeWidth="6" />
        <line x1="0" y1="108" x2="480" y2="108" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="4.5" />

        {/* Street labels */}
        <text x="16" y="100" fill="#c6cfdb" fontSize="11" fontFamily="Inter, sans-serif">
          NE E St
        </text>
        <text x="258" y="26" fill="#d6b67d" fontSize="11" fontWeight="500" fontFamily="Inter, sans-serif">
          NE 7th St
        </text>
        <text x="382" y="210" fill="#a8c3da" fontSize="10.5" fontFamily="Inter, sans-serif">
          Rogue River
        </text>

        {/* Office Marker */}
        <circle cx="248" cy="108" r="15" fill="#d6b67d" fillOpacity="0.22" />
        <circle cx="248" cy="108" r="6" fill="#d6b67d" stroke="#0f1e33" strokeWidth="2" />
        <rect x="148" y="128" width="200" height="32" rx="5" fill="#091322" stroke="rgba(214,182,125,0.45)" />
        <text
          x="248"
          y="148"
          textAnchor="middle"
          fill="#faf9f6"
          fontSize="11.5"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          820 NE 7th St · Suite 1
        </text>
      </svg>
    </div>
  );
}

export function TeamAndOfficeSection({
  officeStatus,
  onSelectAdvisor,
}: TeamAndOfficeSectionProps) {
  const producers = TEAM_ADVISORS.filter((member) => member.isProducer);
  const supportTeam = TEAM_ADVISORS.filter((member) => !member.isProducer);

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[#0f1e33] text-[#f7f5f0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Intro + Real Grants Pass Team Group Photo */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="type-sm font-medium text-[#d6b67d]">
              Grants Pass team · Serving Oregon since {AGENCY.experienceSince}
            </p>
            <h2 id="team-heading" className="mt-2.5 type-heading text-[#f7f5f0]">
              Local people in Grants Pass who answer the phone.
            </h2>
            <p className="mt-4 type-body text-[#c6cfdb]">
              Speak directly with Jeff, Austin, Ashton, or Renee right here on NE 7th Street,
              supported in-house by Jordan keeping our office systems and client records secure.
              Never a national call-center queue.
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-white/[0.14] bg-[#172b47]">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img
                  src={TEAM_GROUP_PHOTO}
                  alt="The JL Insurance Grants Pass team: Jeff Fogelquist, Ashton Thompson, Jordan Farmer, Renee Andrews, and Austin Milligan"
                  width={900}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.1] px-4 py-2.5 text-[13px] text-[#c6cfdb]">
                <span>JL Insurance team in Grants Pass, OR</span>
                <span className="text-[#d6b67d]">Jeff · Ashton · Jordan · Renee · Austin</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 4 Licensed Producers Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {producers.map((advisor) => (
            <article
              key={advisor.name}
              className="flex flex-col justify-between rounded-lg border border-white/[0.12] bg-[#172b47] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-5">
                  <div className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-full border border-[#d6b67d]/50 bg-[#0f1e33]">
                    <img
                      src={advisor.photo}
                      alt={`${advisor.name}, ${advisor.role} at JL Insurance`}
                      width={76}
                      height={76}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif-editorial text-[22px] font-medium text-[#f7f5f0]">
                      {advisor.name}
                    </h3>
                    <p className="type-sm font-medium text-[#d6b67d]">{advisor.role}</p>
                    <p className="text-[13px] text-[#c6cfdb]">{advisor.credential}</p>
                  </div>
                </div>

                <p className="mt-5 type-sm text-[#c6cfdb] leading-relaxed">{advisor.bio}</p>
              </div>

              <div className="mt-6 border-t border-white/[0.1] pt-4">
                <button
                  type="button"
                  onClick={() => onSelectAdvisor(advisor.name)}
                  className="inline-flex items-center gap-2 type-sm font-medium text-[#f7f5f0] hover:text-[#d6b67d] t-surface cursor-pointer"
                >
                  <span>Request quote with {advisor.firstName}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* In-House IT & Operations Member (Jordan Farmer) */}
        {supportTeam.map((member) => (
          <article
            key={member.name}
            className="mt-6 flex flex-col gap-5 rounded-lg border border-white/[0.12] bg-[#172b47] p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div className="flex items-center gap-5 sm:shrink-0">
              <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full border border-[#d6b67d]/50 bg-[#0f1e33]">
                <img
                  src={member.photo}
                  alt={`${member.name}, ${member.role} at JL Insurance`}
                  width={72}
                  height={72}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div>
                <h3 className="font-serif-editorial text-[21px] font-medium text-[#f7f5f0]">
                  {member.name}
                </h3>
                <p className="type-sm font-medium text-[#d6b67d]">{member.role}</p>
                <p className="text-[13px] text-[#c6cfdb]">{member.credential}</p>
              </div>
            </div>
            <p className="type-sm text-[#c6cfdb] leading-relaxed sm:border-l sm:border-white/[0.1] sm:pl-6">
              {member.bio}
            </p>
          </article>
        ))}

        {/* Grants Pass Headquarters, Live Hours & Offline Map */}
        <div className="mt-14 grid grid-cols-1 gap-10 rounded-lg border border-white/[0.12] bg-[#172b47] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="inline-flex items-center gap-2 type-sm font-medium text-[#d6b67d]">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    officeStatus.isOpen ? 'bg-[#4dc28a]' : 'bg-[#d6b67d]'
                  }`}
                />
                <span>{officeStatus.detailLabel}</span>
              </p>
              <h3 className="mt-2 font-serif-editorial text-2xl sm:text-3xl font-medium text-[#f7f5f0]">
                Grants Pass headquarters
              </h3>
              <p className="mt-2.5 type-sm text-[#c6cfdb]">
                Conveniently located on NE 7th Street, serving families, property owners, and
                businesses across Josephine County, Jackson County, and statewide across Oregon.
              </p>
            </div>

            <div className="space-y-2.5 type-sm">
              <p className="flex items-start gap-2.5 text-[#f7f5f0]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d6b67d]" />
                <span>{AGENCY.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#d6b67d]" />
                <span className="text-[#c6cfdb]">Phone:</span>
                <a
                  href={AGENCY.phoneHref}
                  className="font-medium text-[#f7f5f0] hover:text-[#d6b67d] tabular t-surface"
                >
                  {AGENCY.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#d6b67d]" />
                <span className="text-[#c6cfdb]">Text:</span>
                <a
                  href={SMS_TEMPLATES.office}
                  className="font-medium text-[#f7f5f0] hover:text-[#d6b67d] tabular t-surface"
                >
                  {AGENCY.smsDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-[#c6cfdb]">
                <Printer className="h-4 w-4 shrink-0 text-[#d6b67d]" />
                <span>Fax:</span>
                <span className="font-medium text-[#f7f5f0] tabular">{AGENCY.faxDisplay}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={AGENCY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#faf9f6] px-4 py-2 type-sm font-semibold text-[#0f1e33] hover:bg-[#f2efe8] t-surface"
              >
                <span>Get directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SMS_TEMPLATES.office}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/25 px-4 py-2 type-sm font-medium text-[#f7f5f0] hover:border-[#d6b67d] hover:text-[#d6b67d] t-surface"
              >
                <span>Text Grants Pass desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <GrantsPassOfficeMap />

            <dl className="divide-y divide-white/[0.09] border-t border-b border-white/[0.09] text-[13.5px]">
              {AGENCY.hoursList.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 py-2">
                  <dt className="text-[#c6cfdb]">{row.day}</dt>
                  <dd className="font-medium tabular text-[#f7f5f0]">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
