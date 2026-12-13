import { useState } from 'react';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  COVERAGE_LINES,
  type CoverageCategory,
  type QuoteCoverageKey,
} from '../data/agencyData';

interface CoverageSectionProps {
  onQuoteCoverage: (key: QuoteCoverageKey) => void;
}

const FILTERS: { id: CoverageCategory; label: string }[] = [
  { id: 'All', label: 'All coverage' },
  { id: 'Personal', label: 'Personal & home' },
  { id: 'Commercial', label: 'Commercial & SAIF' },
  { id: 'Recreation', label: 'Boat, RV & specialty' },
  { id: 'Excess', label: 'Umbrella, life & health' },
];

export function CoverageSection({ onQuoteCoverage }: CoverageSectionProps) {
  const [filter, setFilter] = useState<CoverageCategory>('All');

  const visibleLines =
    filter === 'All'
      ? COVERAGE_LINES
      : COVERAGE_LINES.filter((line) => line.category === filter);

  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="border-t border-[#0f1e33]/[0.08] bg-[#f2efe8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="coverage-heading" className="type-heading text-[#0f1e33]">
              Coverage tailored to Southern Oregon.
            </h2>
            <p className="mt-4 type-body text-[#505b69]">
              Every policy is shopped across our independent carrier roster and explained in plain
              English. Select any line to start your underwriting intake with that coverage
              pre-selected.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter coverage lines"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:gap-2"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[38px] rounded-md border px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    active
                      ? 'border-[#0f1e33] bg-[#0f1e33] text-[#faf9f6]'
                      : 'border-[#0f1e33]/[0.14] bg-[#faf9f6] text-[#505b69] hover:border-[#0f1e33]/40 hover:text-[#0f1e33]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleLines.map((line) => (
            <article
              key={line.id}
              className="flex flex-col justify-between rounded-lg border border-[#0f1e33]/[0.1] bg-[#faf9f6] p-7 sm:p-8"
            >
              <div>
                <p className="type-sm font-medium text-[#9a7438]">{line.groupLabel}</p>
                <h3 className="mt-1.5 type-subhead text-[#0f1e33]">{line.title}</h3>
                <p className="mt-3 type-sm text-[#505b69]">{line.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-[#0f1e33]/[0.08] pt-5">
                  {line.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 type-sm text-[#17212e]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7438]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 border-t border-[#0f1e33]/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => onQuoteCoverage(line.quoteKey)}
                  className="inline-flex items-center gap-2 type-sm font-semibold text-[#152d4f] hover:text-[#9a7438] t-surface cursor-pointer"
                >
                  <span>Quote this coverage</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {line.externalLinks && line.externalLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    {line.externalLinks.map((ext) => (
                      <a
                        key={ext.href}
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#505b69] underline decoration-[#505b69]/35 underline-offset-4 hover:text-[#0f1e33] t-surface"
                      >
                        <span>{ext.label}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
