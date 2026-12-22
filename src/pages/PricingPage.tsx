import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Download, Building, Info, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  SAMPLE_COST_COMPONENTS,
  SAMPLE_PAYMENT_PLAN,
  generateSampleUnits,
  type SampleUnit,
} from '../data/pricing';
import { formatINR, formatIndianCompact, downloadTextOrHtmlFile } from '../utils/formatters';
import { generateCostSheetHtml } from '../utils/brochureGenerator';
import { usePageMeta } from '../hooks/usePageMeta';

export function PricingPage() {
  usePageMeta(
    'Price, Payment Plan & Calculators',
    'Illustrative pricing, construction-linked payment plan, EMI calculator, property cost estimator, and sample unit explorer.'
  );

  // EMI Calculator State
  const [propertyValue, setPropertyValue] = useState(8250000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.6);
  const [tenureYears, setTenureYears] = useState(20);

  const downPaymentAmount = Math.round((propertyValue * downPaymentPercent) / 100);
  const loanAmount = Math.max(0, propertyValue - downPaymentAmount);

  const emiResult = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (loanAmount <= 0 || months <= 0) {
      return { emi: 0, totalInterest: 0, totalPayable: 0 };
    }
    if (monthlyRate === 0) {
      const emi = loanAmount / months;
      return { emi, totalInterest: 0, totalPayable: loanAmount };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (loanAmount * monthlyRate * factor) / (factor - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - loanAmount;
    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
    };
  }, [loanAmount, interestRate, tenureYears]);

  // Property Cost Estimator State
  const [selectedConfigId, setSelectedConfigId] = useState<'1bhk' | '2bhk' | '3bhk'>('2bhk');
  const [selectedFloor, setSelectedFloor] = useState(6);
  const [includeParking, setIncludeParking] = useState(true);

  const costSpec = SAMPLE_COST_COMPONENTS.find((c) => c.id === selectedConfigId) ?? SAMPLE_COST_COMPONENTS[1];
  const floorRiseCharge = Math.max(0, selectedFloor - 1) * costSpec.floorRisePerFloor;
  const parkingCharge = includeParking ? costSpec.coveredParking : 0;
  const estimatedSubtotal = costSpec.basePrice + floorRiseCharge + parkingCharge + costSpec.clubAndInfra;

  // Building & Unit Explorer State
  const [tower, setTower] = useState<'Tower A' | 'Tower B' | 'Tower C'>('Tower A');
  const [explorerFloor, setExplorerFloor] = useState(5);
  const units = useMemo(() => generateSampleUnits(tower, explorerFloor), [tower, explorerFloor]);
  const [selectedUnit, setSelectedUnit] = useState<SampleUnit | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Illustrative Pricing & Financial Tools"
        title="Price, Payment Plan & Calculators"
        subtitle="Explore sample starting prices, a construction-linked payment schedule, interactive EMI & cost estimators, and a conceptual tower unit explorer."
        breadcrumb="Pricing & EMI"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Disclaimer Banner */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#B89B62]/40 text-xs text-[#242424]/80">
            <Info className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
            <span>
              <strong>Sample Financial Estimates Only:</strong> All prices, floor-rise charges, parking figures, and EMI
              calculations are illustrative demonstration data. Government taxes, GST, stamp duty, and registration
              charges are NOT assumed or included.
            </span>
          </div>

          {/* 1. Configuration Pricing & Payment Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-[#242424]">Sample Starting Prices</h2>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextOrHtmlFile('Aurelia-Heights-Sample-Cost-Sheet.html', generateCostSheetHtml())
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5 text-[#B89B62]" />
                  <span>Download Sample Cost Sheet</span>
                </button>
              </div>

              <div className="space-y-3">
                {SAMPLE_COST_COMPONENTS.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#F7F5F0] border border-[#EAE8E2] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-sm text-[#242424]">{item.label}</p>
                      <p className="text-xs text-[#777B65]">
                        Floor rise: {formatINR(item.floorRisePerFloor)}/floor • Parking: {formatINR(item.coveredParking)}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-lg font-semibold text-[#242424]">{formatIndianCompact(item.basePrice)}*</p>
                      <p className="text-[11px] text-[#777B65]">Illustrative Base Value</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-[#242424]">Sample Payment Plan</h2>
              <div className="divide-y divide-[#EAE8E2] text-xs sm:text-sm">
                {SAMPLE_PAYMENT_PLAN.map((p) => (
                  <div key={p.stage} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#242424]">{p.stage}</p>
                      <p className="text-xs text-[#777B65]">{p.illustrativeNote}</p>
                    </div>
                    <span className="font-semibold text-[#B89B62] shrink-0">{p.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Interactive EMI Calculator & Property Cost Estimator */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* EMI Calculator */}
            <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-[#B89B62]" />
                <h2 className="text-xl font-semibold text-[#242424]">Interactive EMI Calculator (Sample)</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="emi-prop-val" className="font-medium text-[#242424]">
                      Property Value (Illustrative)
                    </label>
                    <span className="font-semibold">{formatIndianCompact(propertyValue)}</span>
                  </div>
                  <input
                    id="emi-prop-val"
                    type="range"
                    min={4500000}
                    max={18000000}
                    step={100000}
                    value={propertyValue}
                    onChange={(e) => setPropertyValue(Number(e.target.value))}
                    className="w-full accent-[#242424]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="emi-down-pct" className="font-medium text-[#242424]">
                      Down Payment ({downPaymentPercent}%)
                    </label>
                    <span className="font-semibold">{formatIndianCompact(downPaymentAmount)}</span>
                  </div>
                  <input
                    id="emi-down-pct"
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-[#242424]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="emi-rate" className="font-medium text-[#242424]">
                        Interest Rate (% p.a.)
                      </label>
                      <span className="font-semibold">{interestRate}%</span>
                    </div>
                    <input
                      id="emi-rate"
                      type="range"
                      min={7.0}
                      max={12.0}
                      step={0.1}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#242424]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="emi-tenure" className="font-medium text-[#242424]">
                        Loan Tenure (Years)
                      </label>
                      <span className="font-semibold">{tenureYears} yrs</span>
                    </div>
                    <input
                      id="emi-tenure"
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-[#242424]"
                    />
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#242424] text-[#F7F5F0] space-y-4">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <span className="text-xs text-white/70">Estimated Monthly EMI</span>
                  <span className="text-2xl font-semibold text-[#B89B62]">{formatINR(emiResult.emi)}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-white/60">Loan Amount</p>
                    <p className="font-semibold mt-0.5">{formatIndianCompact(loanAmount)}</p>
                  </div>
                  <div>
                    <p className="text-white/60">Total Interest</p>
                    <p className="font-semibold mt-0.5">{formatIndianCompact(emiResult.totalInterest)}</p>
                  </div>
                  <div>
                    <p className="text-white/60">Total Payable</p>
                    <p className="font-semibold mt-0.5">{formatIndianCompact(emiResult.totalPayable)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Property Cost Estimator */}
            <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-semibold text-[#242424]">Property Cost Estimator (Illustrative)</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cost-config" className="block text-xs font-medium text-[#242424] mb-1.5">
                    Configuration
                  </label>
                  <select
                    id="cost-config"
                    value={selectedConfigId}
                    onChange={(e) => setSelectedConfigId(e.target.value as '1bhk' | '2bhk' | '3bhk')}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0]/50 text-sm"
                  >
                    <option value="1bhk">1 BHK (485 sq.ft.)</option>
                    <option value="2bhk">2 BHK (745 sq.ft.)</option>
                    <option value="3bhk">3 BHK (1,065 sq.ft.)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cost-floor" className="block text-xs font-medium text-[#242424] mb-1.5">
                    Preferred Floor (1–15)
                  </label>
                  <input
                    id="cost-floor"
                    type="number"
                    min={1}
                    max={15}
                    value={selectedFloor}
                    onChange={(e) => setSelectedFloor(Math.max(1, Math.min(15, Number(e.target.value) || 1)))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0]/50 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#242424]">
                <input
                  type="checkbox"
                  checked={includeParking}
                  onChange={(e) => setIncludeParking(e.target.checked)}
                  className="w-4 h-4 accent-[#242424]"
                />
                <span>Include Covered Parking Allocation (Illustrative)</span>
              </label>

              <dl className="divide-y divide-[#EAE8E2] text-sm">
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#777B65]">Illustrative Base Price</dt>
                  <dd className="font-medium">{formatINR(costSpec.basePrice)}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#777B65]">Floor-Rise (Floor {selectedFloor})</dt>
                  <dd className="font-medium">{formatINR(floorRiseCharge)}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#777B65]">Covered Parking</dt>
                  <dd className="font-medium">{formatINR(parkingCharge)}</dd>
                </div>
                <div className="py-2.5 flex justify-between">
                  <dt className="text-[#777B65]">Clubhouse & Infra (Sample)</dt>
                  <dd className="font-medium">{formatINR(costSpec.clubAndInfra)}</dd>
                </div>
                <div className="py-3 flex justify-between text-base font-semibold text-[#242424]">
                  <dt>Estimated Total (Excl. Govt. Taxes)</dt>
                  <dd className="text-[#B89B62]">{formatIndianCompact(estimatedSubtotal)}</dd>
                </div>
              </dl>
              <p className="text-[11px] text-[#777B65]">
                *Excludes GST, Stamp Duty, Registration & statutory levies which are governed by prevailing regulations.
              </p>
            </div>
          </div>

          {/* 3. Building & Unit Explorer */}
          <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
                  <Building className="w-4 h-4" />
                  <span>Conceptual Tower & Unit Selector</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#242424]">Building & Sample Unit Explorer</h2>
                <p className="text-xs text-[#777B65]">
                  Display-only sample status demonstration — does not represent live inventory or real availability.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex gap-2">
                {(['Tower A', 'Tower B', 'Tower C'] as const).map((tName) => (
                  <button
                    key={tName}
                    type="button"
                    onClick={() => {
                      setTower(tName);
                      setSelectedUnit(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                      tower === tName
                        ? 'bg-[#242424] text-[#F7F5F0]'
                        : 'bg-[#F7F5F0] text-[#242424] hover:bg-[#EAE8E2]'
                    }`}
                  >
                    {tName}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="explorer-floor" className="text-xs font-medium text-[#777B65]">
                  Floor:
                </label>
                <select
                  id="explorer-floor"
                  value={explorerFloor}
                  onChange={(e) => {
                    setExplorerFloor(Number(e.target.value));
                    setSelectedUnit(null);
                  }}
                  className="px-3 py-2 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-xs font-medium"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((f) => (
                    <option key={f} value={f}>
                      Floor {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {units.map((u) => {
                const isSelected = selectedUnit?.unitNumber === u.unitNumber;
                const badgeClass =
                  u.status === 'Available (Sample)'
                    ? 'bg-[#777B65]/15 text-[#242424]'
                    : u.status === 'Sample Reserved'
                    ? 'bg-[#B89B62]/20 text-[#242424]'
                    : 'bg-[#EAE8E2] text-[#777B65]';

                return (
                  <button
                    key={u.unitNumber}
                    type="button"
                    onClick={() => setSelectedUnit(u)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-[#B89B62] bg-[#F7F5F0] shadow-sm'
                        : 'border-[#EAE8E2] bg-white hover:border-[#B89B62]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm text-[#242424]">Unit {u.unitNumber}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${badgeClass}`}>
                        {u.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#777B65]">
                      {u.configId.toUpperCase()} • {u.facing} Facing
                    </p>
                  </button>
                );
              })}
            </div>

            {selectedUnit && (
              <div className="p-5 rounded-xl bg-[#F7F5F0] border border-[#B89B62]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#B89B62] font-semibold">
                    Selected Sample Unit
                  </p>
                  <p className="text-base font-semibold text-[#242424] mt-0.5">
                    {selectedUnit.tower} • Unit {selectedUnit.unitNumber} ({selectedUnit.configId.toUpperCase()},{' '}
                    {selectedUnit.facing} Facing)
                  </p>
                  <p className="text-xs text-[#777B65]">Status: {selectedUnit.status}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/floor-plans?config=${selectedUnit.configId}`}
                    className="px-4 py-2 rounded-lg border border-[#EAE8E2] bg-white text-xs font-medium text-[#242424]"
                  >
                    View Layout
                  </Link>
                  <Link
                    to="/book-visit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                  >
                    <span>Enquire About Sample Unit</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B89B62]" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
