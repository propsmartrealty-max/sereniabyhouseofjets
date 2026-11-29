import { useState } from 'react';
import { ArrowUpRight, Building2, CarFront, Layers, Trees, Sparkles, Calculator } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { Reveal } from './Reveal';

interface HighlightsAndPricingProps {
  onOpenEnquiry: (interest?: string) => void;
}

const ICON_MAP = {
  tower: Building2,
  layers: Layers,
  parking: CarFront,
  garden: Trees,
};

export function HighlightsAndPricing({ onOpenEnquiry }: HighlightsAndPricingProps) {
  const { highlightsSection, pricingSection } = useSiteContent();
  const [selectedUnitPriceLakhs, setSelectedUnitPriceLakhs] = useState(95);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);

  const totalPrice = selectedUnitPriceLakhs * 100000;
  const downPaymentAmount = Math.round((totalPrice * downPaymentPct) / 100);
  const principal = totalPrice - downPaymentAmount;
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : Math.round(principal / totalMonths);

  return (
    <>
      <section id="highlights" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                  {highlightsSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                  {highlightsSection.title}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-[#142021]/75 leading-relaxed">
                  {highlightsSection.summary}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlightsSection.items.map((item, idx) => {
              const Icon = ICON_MAP[item.iconKey] || Building2;
              return (
                <Reveal key={item.title} delayMs={idx * 90}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-[#0B3B3F]/10 bg-white p-7 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#C8A464]/50 transition-all duration-300">
                    <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#0B3B3F] via-[#C8A464] to-[#0B3B3F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3B3F]/6 text-[#0B3B3F] group-hover:bg-[#0B3B3F] group-hover:text-[#E2CB9E] group-hover:rotate-3 transition-all duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#C8A464] font-medium">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#142021]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#142021]/70">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="configurations" className="py-20 sm:py-28 bg-[#F3EDE2] border-y border-[#0B3B3F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                  {pricingSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                  {pricingSection.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#142021]/75">
                  {pricingSection.subtitle}
                </p>
              </div>
              <button
                onClick={() => onOpenEnquiry()}
                className="btn-shimmer self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#0B3B3F] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:bg-[#145055] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>{pricingSection.downloadCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#C8A464]" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {pricingSection.items.map((cfg, idx) => (
              <Reveal key={cfg.id} delayMs={idx * 90}>
                <div
                  className={`relative h-full flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    cfg.exclusive
                      ? 'bg-[#07272A] text-[#FAF7F2] border border-[#C8A464]/45 shadow-xl hover:shadow-2xl hover:border-[#E2CB9E]'
                      : 'bg-white text-[#142021] border border-[#0B3B3F]/10 shadow-sm hover:shadow-xl hover:border-[#C8A464]/50'
                  }`}
                >
                  <div>
                    {cfg.exclusive && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A464]/15 border border-[#C8A464]/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E2CB9E] mb-4">
                        <Sparkles className="h-3 w-3 animate-pulse" />
                        {pricingSection.exclusiveBadge}
                      </span>
                    )}
                    <h3 className="font-serif text-3xl font-medium">{cfg.type}</h3>
                    <p
                      className={`mt-1 text-xs ${
                        cfg.exclusive ? 'text-[#FAF7F2]/70' : 'text-[#142021]/65'
                      }`}
                    >
                      {cfg.subtitle}
                    </p>

                    <div
                      className={`my-6 h-px ${
                        cfg.exclusive ? 'bg-white/15' : 'bg-[#142021]/10'
                      }`}
                    />

                    <dl className="space-y-3.5 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className={cfg.exclusive ? 'text-[#FAF7F2]/65' : 'text-[#142021]/60'}>
                          {pricingSection.carpetLabel}
                        </dt>
                        <dd className="font-medium text-right">{cfg.carpetArea}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className={cfg.exclusive ? 'text-[#FAF7F2]/65' : 'text-[#142021]/60'}>
                          {pricingSection.formatLabel}
                        </dt>
                        <dd className="font-medium text-right">{cfg.totalArea}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className={cfg.exclusive ? 'text-[#FAF7F2]/65' : 'text-[#142021]/60'}>
                          {pricingSection.parkingLabel}
                        </dt>
                        <dd className="font-medium text-right">{cfg.parking}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 pt-5 border-t border-current/10">
                    <p
                      className={`text-[11px] uppercase tracking-[0.16em] ${
                        cfg.exclusive ? 'text-[#C8A464]' : 'text-[#0B3B3F]'
                      }`}
                    >
                      {pricingSection.packageLabel}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold">{cfg.priceRange}</p>
                    <button
                      onClick={() => onOpenEnquiry(cfg.type)}
                      className={`btn-shimmer mt-5 w-full rounded-full py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                        cfg.exclusive
                          ? 'bg-[#C8A464] text-[#07272A] hover:bg-[#E2CB9E]'
                          : 'bg-[#0B3B3F] text-[#FAF7F2] hover:bg-[#145055]'
                      }`}
                    >
                      {cfg.ctaLabel}
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-12 rounded-3xl border border-[#0B3B3F]/12 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="lg:max-w-sm">
                  <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#0B3B3F]">
                    <Calculator className="h-4 w-4 text-[#C8A464]" />
                    <span>Dynamic EMI Estimator</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#142021]">
                    Plan Your Monthly Outflow
                  </h3>
                  <p className="mt-2 text-xs text-[#142021]/65 leading-relaxed">
                    Adjust residence value, down payment, tenure, and interest rate for an instant indicative estimate.
                  </p>
                  <div className="mt-5 rounded-2xl bg-[#07272A] px-5 py-4 text-[#FAF7F2]">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A464]">
                      Estimated Monthly EMI
                    </p>
                    <p className="mt-1 font-serif text-3xl font-semibold text-[#FAF7F2] transition-all">
                      ₹{emi.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-sans font-normal text-[#FAF7F2]/70">/ month</span>
                    </p>
                    {/* Visual Equity vs Loan Split Bar */}
                    <div className="mt-3">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15 flex">
                        <div
                          className="h-full bg-[#C8A464] transition-all duration-300"
                          style={{ width: `${downPaymentPct}%` }}
                        />
                      </div>
                      <div className="mt-1.5 flex justify-between text-[10px] text-[#FAF7F2]/65">
                        <span>Down: {downPaymentPct}%</span>
                        <span>Loan: {100 - downPaymentPct}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 grid sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-[#142021] mb-2">
                      <span>Residence Package</span>
                      <span className="text-[#0B3B3F] font-semibold">₹{selectedUnitPriceLakhs} Lakh</span>
                    </div>
                    <input
                      type="range"
                      min={95}
                      max={140}
                      step={1}
                      value={selectedUnitPriceLakhs}
                      onChange={(e) => setSelectedUnitPriceLakhs(Number(e.target.value))}
                      className="w-full accent-[#0B3B3F] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#142021]/50 mt-1">
                      <span>₹95 L (2 BHK)</span>
                      <span>₹1.40 Cr (3 BHK)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-[#142021] mb-2">
                      <span>Down Payment</span>
                      <span className="text-[#0B3B3F] font-semibold">{downPaymentPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={50}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-[#0B3B3F] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#142021]/50 mt-1">
                      <span>10%</span>
                      <span>50%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-[#142021] mb-2">
                      <span>Loan Tenure</span>
                      <span className="text-[#0B3B3F] font-semibold">{tenureYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-[#0B3B3F] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#142021]/50 mt-1">
                      <span>5 Yrs</span>
                      <span>30 Yrs</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-[#142021] mb-2">
                      <span>Interest Rate (p.a.)</span>
                      <span className="text-[#0B3B3F] font-semibold">{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min={7.5}
                      max={11}
                      step={0.1}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#0B3B3F] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#142021]/50 mt-1">
                      <span>7.5%</span>
                      <span>11.0%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="mt-6 text-xs text-[#142021]/60">{pricingSection.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
