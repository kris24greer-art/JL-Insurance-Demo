import { ArrowRight, MapPin, MessageSquare, Phone, Star } from 'lucide-react';
import {
  AGENCY,
  SMS_TEMPLATES,
  URGENT_FAST_LANES,
  type UrgentFastLane,
} from '../data/agencyData';

interface HeroProps {
  onStartQuote: () => void;
  onSelectFastLane: (laneId: UrgentFastLane['id']) => void;
}

export function Hero({ onStartQuote, onSelectFastLane }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#faf9f6] pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 type-sm font-medium text-[#9a7438]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>Grants Pass, Oregon · Serving Oregon Since {AGENCY.experienceSince} · 25+ Carriers</span>
            </p>

            <h1 id="hero-heading" className="mt-5 type-display text-[#0f1e33]">
              We do the shopping, you do the saving.
            </h1>

            <p className="mt-6 max-w-[54ch] type-body text-[#505b69]">
              Independent business and personal insurance serving Grants Pass and all of Oregon. We
              compare 25+ respected national and Pacific Northwest carriers to bring you real
              bindable numbers for your auto, home, life, health, rentals, and commercial coverage.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={onStartQuote}
                className="inline-flex min-h-[50px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-md bg-[#152d4f] px-6 py-3 type-body font-medium text-[#faf9f6] hover:bg-[#0b192c] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152d4f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6]"
              >
                <span>Request a quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:flex-col sm:items-start sm:gap-y-0.5">
                <a
                  href={AGENCY.phoneHref}
                  className="inline-flex items-center gap-2 type-body font-medium text-[#0f1e33] hover:text-[#9a7438] tabular whitespace-nowrap t-surface"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9a7438]" />
                  <span>{AGENCY.phoneDisplay}</span>
                </a>
                <a
                  href={SMS_TEMPLATES.general}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#505b69] hover:text-[#0f1e33] tabular whitespace-nowrap t-surface"
                >
                  <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#9a7438]" />
                  <span>Text {AGENCY.smsDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-9 border-t border-[#0f1e33]/[0.1] pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 type-sm text-[#505b69]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#17212e]">
                  <Star className="h-4 w-4 fill-[#9a7438] text-[#9a7438]" />
                  <span>5.0 on Google in Grants Pass</span>
                </span>
                <span>Marketplace Circle of Champions</span>
                <span>No extra fee to use an independent agent</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-[#0f1e33]/[0.1] bg-[#f2efe8]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/hero-oregon.webp"
                  alt="Pacific Northwest riverfront homes nestled under evergreens in Southern Oregon"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0f1e33]/[0.08] px-5 py-3.5 type-sm text-[#505b69]">
                <span className="font-medium text-[#17212e]">{AGENCY.addressLine1}, Grants Pass</span>
                <span>Same-day dealership binders &amp; COIs</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3 Quiet Southern Oregon Urgent Fast Lanes */}
        <div className="mt-14 border-t border-[#0f1e33]/[0.1] pt-8">
          <div className="grid grid-cols-1 divide-y divide-[#0f1e33]/[0.1] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {URGENT_FAST_LANES.map((lane, idx) => (
              <div
                key={lane.id}
                className={`py-4 md:py-1 ${
                  idx === 0
                    ? 'md:pr-7'
                    : idx === 1
                      ? 'md:px-7'
                      : 'md:pl-7'
                }`}
              >
                <p className="type-sm font-semibold text-[#0f1e33]">{lane.title}</p>
                <p className="mt-1 text-[13.5px] text-[#505b69]">{lane.detail}</p>
                <button
                  type="button"
                  onClick={() => onSelectFastLane(lane.id)}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#152d4f] hover:text-[#9a7438] t-surface cursor-pointer"
                >
                  <span>{lane.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
