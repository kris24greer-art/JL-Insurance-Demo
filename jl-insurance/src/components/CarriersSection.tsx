import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import {
  CARRIERS,
  COMPARISON_ROWS,
  type CarrierCategory,
} from '../data/agencyData';

const CARRIER_FILTERS: { id: CarrierCategory; label: string }[] = [
  { id: 'All', label: `All carriers (${CARRIERS.length})` },
  { id: 'Personal', label: 'Personal' },
  { id: 'Commercial', label: 'Commercial' },
  { id: 'Regional', label: 'Pacific NW regional' },
  { id: 'Specialty', label: 'Specialty & recreation' },
];

export function CarriersSection() {
  const [category, setCategory] = useState<CarrierCategory>('All');
  const [query, setQuery] = useState('');
  const [showAllCarriers, setShowAllCarriers] = useState(false);

  const cleanQuery = query.trim().toLowerCase();
  const isFiltered = category !== 'All' || cleanQuery.length > 0;

  const matchingCarriers = CARRIERS.filter((carrier) => {
    const matchCategory = category === 'All' || carrier.category === category;
    const matchText =
      !cleanQuery ||
      carrier.name.toLowerCase().includes(cleanQuery) ||
      carrier.note.toLowerCase().includes(cleanQuery) ||
      carrier.category.toLowerCase().includes(cleanQuery);
    return matchCategory && matchText;
  });

  const visibleCarriers =
    isFiltered || showAllCarriers
      ? matchingCarriers
      : matchingCarriers.filter((carrier) => carrier.flagship);

  const hiddenCount = matchingCarriers.length - visibleCarriers.length;

  return (
    <section
      id="carriers"
      aria-labelledby="carriers-heading"
      className="border-t border-[#0f1e33]/[0.08] bg-[#faf9f6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="carriers-heading" className="type-heading text-[#0f1e33]">
            25+ trusted carriers competing for your business.
          </h2>
          <p className="mt-4 type-body text-[#505b69]">
            When one insurer raises rates or tightens underwriting in Josephine County, we have more
            than twenty-five national, Pacific Northwest regional, and specialty alternatives ready
            to compare on your behalf.
          </p>
        </div>

        {/* Category Filter + Instant Search */}
        <div className="mt-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter carrier partners"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:gap-2"
          >
            {CARRIER_FILTERS.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={`min-h-[38px] rounded-md border px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    active
                      ? 'border-[#0f1e33] bg-[#0f1e33] text-[#faf9f6]'
                      : 'border-[#0f1e33]/[0.14] bg-white text-[#505b69] hover:border-[#0f1e33]/40 hover:text-[#0f1e33]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#505b69]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all 25 carriers (e.g. SAIF)"
              aria-label="Search insurance carriers"
              className="w-full rounded-md border border-[#0f1e33]/[0.18] bg-white py-2.5 pr-3.5 pl-10 type-sm text-[#17212e] placeholder:text-[#788392] focus:border-[#152d4f] focus:outline-none focus:ring-2 focus:ring-[#152d4f]/20"
            />
          </div>
        </div>

        {/* Carrier Grid (8 Flagship by default, Expandable to all 25) */}
        {visibleCarriers.length === 0 ? (
          <div className="mt-8 rounded-lg border border-[#0f1e33]/[0.12] bg-[#f2efe8] p-7 type-sm text-[#505b69]">
            No carriers matched &ldquo;{query}&rdquo;. Clear your search or send your quote request:
            we also have access to additional regional and excess property markets.
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleCarriers.map((carrier) => (
                <div
                  key={carrier.name}
                  className="rounded-lg border border-[#0f1e33]/[0.1] bg-white p-5"
                >
                  <p className="text-[12px] font-medium text-[#9a7438]">{carrier.category}</p>
                  <h3 className="mt-1 font-serif-editorial text-[19px] font-medium text-[#0f1e33]">
                    {carrier.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#505b69]">
                    {carrier.note}
                  </p>
                </div>
              ))}
            </div>

            {!isFiltered && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0f1e33]/[0.08] pt-5">
                <p className="type-sm text-[#505b69]">
                  {showAllCarriers
                    ? `Showing all ${CARRIERS.length} appointed national, regional, and specialty carriers.`
                    : `Showing 8 flagship Southern Oregon carriers plus ${hiddenCount} more available to compare.`}
                </p>
                <button
                  type="button"
                  onClick={() => setShowAllCarriers((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#0f1e33]/[0.2] bg-white px-4 py-2 type-sm font-medium text-[#0f1e33] hover:border-[#0f1e33] hover:bg-[#f2efe8] t-surface cursor-pointer"
                >
                  <span>
                    {showAllCarriers
                      ? 'Show 8 flagship carriers'
                      : `Show all ${CARRIERS.length} carriers`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 t-transform ${showAllCarriers ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            )}
          </>
        )}

        {/* Independent vs. Captive Plain-English Comparison */}
        <div className="mt-16 border-t border-[#0f1e33]/[0.1] pt-14">
          <div className="max-w-2xl">
            <h3 className="type-heading text-[#0f1e33]">
              Why Grants Pass families choose an independent agency.
            </h3>
            <p className="mt-3 type-body text-[#505b69]">
              Carriers build agent compensation into their standard pricing either way, so working
              with an independent advisor costs no extra while giving you 25+ options.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-[#0f1e33]/[0.12] bg-white">
            <table className="w-full min-w-[620px] border-collapse text-left type-sm">
              <thead>
                <tr className="border-b border-[#0f1e33]/[0.1] bg-[#f2efe8]">
                  <th className="px-5 py-3.5 font-semibold text-[#0f1e33]">Comparison</th>
                  <th className="px-5 py-3.5 font-semibold text-[#505b69]">
                    Captive single-brand agent
                  </th>
                  <th className="px-5 py-3.5 font-semibold text-[#0f1e33] bg-[#0f1e33]/[0.05]">
                    JL Insurance, LLC (Independent)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0f1e33]/[0.08]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-5 py-4 font-semibold text-[#0f1e33] align-top">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4 text-[#505b69] align-top">{row.captive}</td>
                    <td className="px-5 py-4 font-medium text-[#17212e] bg-[#0f1e33]/[0.03] align-top">
                      {row.independent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
