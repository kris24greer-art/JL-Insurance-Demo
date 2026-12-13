import { useState } from 'react';
import { ChevronDown, ExternalLink, Star } from 'lucide-react';
import { AGENCY, CLIENT_REVIEWS, GUIDE_FAQS } from '../data/agencyData';

export function ReviewsAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-[#0f1e33]/[0.08] bg-[#f2efe8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Verified 5.0-Star Client Stories */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 id="reviews-heading" className="type-heading text-[#0f1e33]">
              5.0-star service across Southern Oregon.
            </h2>
            <p className="mt-4 type-body text-[#505b69]">
              Our Grants Pass agency grows primarily through neighbors, dealerships, realtors, and
              contractors referring friends and family across Josephine and Jackson County.
            </p>
          </div>

          <a
            href={AGENCY.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start rounded-md border border-[#0f1e33]/[0.12] bg-[#faf9f6] px-4 py-2.5 type-sm font-medium text-[#0f1e33] hover:border-[#9a7438] t-surface md:self-auto"
          >
            <span className="flex items-center gap-0.5 text-[#9a7438]" aria-label="5 out of 5 stars">
              <Star className="h-4 w-4 fill-[#9a7438]" />
              <Star className="h-4 w-4 fill-[#9a7438]" />
              <Star className="h-4 w-4 fill-[#9a7438]" />
              <Star className="h-4 w-4 fill-[#9a7438]" />
              <Star className="h-4 w-4 fill-[#9a7438]" />
            </span>
            <span className="tabular">5.0 on Google</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#505b69]" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLIENT_REVIEWS.map((review) => (
            <figure
              key={review.contextLabel}
              className="flex flex-col justify-between rounded-lg border border-[#0f1e33]/[0.1] bg-[#faf9f6] p-7"
            >
              <div>
                <p className="text-[13px] font-medium text-[#9a7438]">{review.contextLabel}</p>
                <blockquote className="mt-3 font-serif-editorial text-[19px] leading-[1.52] text-[#17212e]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#0f1e33]/[0.08] pt-4 type-sm">
                <span className="font-semibold text-[#0f1e33]">
                  {review.author}{' '}
                  <span className="font-normal text-[#505b69]">· {review.town}</span>
                </span>
                <span className="text-[#505b69]">{review.policyMix}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Plain-English FAQs */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#0f1e33]/[0.1] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-heading text-[#0f1e33]">Common questions.</h2>
            <p className="mt-3 type-body text-[#505b69]">
              Honest answers on how independent multi-carrier quoting works in Josephine County.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#0f1e33]/[0.12] border-t border-b border-[#0f1e33]/[0.12]">
            {GUIDE_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152d4f]"
                  >
                    <span className="type-body font-medium text-[#0f1e33]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#505b69] t-transform ${
                        isOpen ? 'rotate-180 text-[#9a7438]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 type-sm text-[#505b69] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
