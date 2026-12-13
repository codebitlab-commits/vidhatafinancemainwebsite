import { useMemo, useState } from 'react';
import { IndianRupee, Percent, CalendarClock, Info } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import FinalCTA from '../components/ui/FinalCTA';

const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function EMICalculatorPage() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(9);
  const [tenure, setTenure] = useState(20);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    if (monthlyRate === 0) {
      const emi = amount / months;
      return { emi, totalInterest: 0, totalPayment: amount };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (amount * monthlyRate * factor) / (factor - 1);
    const totalPayment = emi * months;
    return { emi, totalInterest: totalPayment - amount, totalPayment };
  }, [amount, rate, tenure]);

  return (
    <>
      <SEO title="EMI Calculator | Vidhata Finance – Indicative Loan EMI Estimates" description="Use the Vidhata Finance EMI calculator to get indicative monthly EMI, total interest and total payment estimates for your loan planning." path="/emi-calculator" />
      <PageHero title="EMI Calculator" subtitle="Plan your loan with indicative estimates for monthly EMI, total interest and total payment." breadcrumb="EMI Calculator" image="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600" />

      <section className="bg-cloud py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Plan Your Loan" title="Interactive EMI Calculator" description="Adjust the sliders to explore indicative repayment figures. Results update instantly — no page refresh needed." />
          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            <div className="reveal rounded-2xl border border-slate-200 bg-white p-8 shadow-card lg:col-span-3">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="amount" className="flex items-center gap-2 text-sm font-medium text-navy-800"><IndianRupee className="h-4 w-4 text-gold-500" /> Loan Amount</label>
                    <span className="rounded-full bg-cloud px-4 py-1.5 text-sm font-semibold text-navy-800">{formatINR(amount)}</span>
                  </div>
                  <input id="amount" type="range" min={100000} max={20000000} step={50000} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="mt-4" />
                  <div className="mt-1 flex justify-between text-xs text-slate-400"><span>₹1 Lakh</span><span>₹2 Crore</span></div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="rate" className="flex items-center gap-2 text-sm font-medium text-navy-800"><Percent className="h-4 w-4 text-gold-500" /> Interest Rate (per annum)</label>
                    <span className="rounded-full bg-cloud px-4 py-1.5 text-sm font-semibold text-navy-800">{rate}%</span>
                  </div>
                  <input id="rate" type="range" min={6} max={20} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-4" />
                  <div className="mt-1 flex justify-between text-xs text-slate-400"><span>6%</span><span>20%</span></div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="tenure" className="flex items-center gap-2 text-sm font-medium text-navy-800"><CalendarClock className="h-4 w-4 text-gold-500" /> Loan Tenure</label>
                    <span className="rounded-full bg-cloud px-4 py-1.5 text-sm font-semibold text-navy-800">{tenure} years</span>
                  </div>
                  <input id="tenure" type="range" min={1} max={30} step={1} value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="mt-4" />
                  <div className="mt-1 flex justify-between text-xs text-slate-400"><span>1 year</span><span>30 years</span></div>
                </div>
              </div>
              <div className="mt-8 flex gap-2 rounded-xl bg-gold-50 p-4 ring-1 ring-gold-200">
                <Info className="h-4 w-4 shrink-0 text-gold-600" />
                <p className="text-xs leading-relaxed text-slate-700">These results are indicative estimates only. Actual EMI, interest rates and eligibility are subject to the respective lender's current terms.</p>
              </div>
            </div>

            <div className="reveal lg:col-span-2">
              <div className="flex h-full flex-col rounded-2xl bg-navy-800 p-8 text-white shadow-soft">
                <p className="text-sm text-slate-400">Monthly EMI</p>
                <p className="mt-2 text-4xl font-bold text-gold-400">{formatINR(emi)}</p>
                <div className="mt-8 space-y-5">
                  <div className="rounded-xl bg-navy-900 p-5">
                    <p className="text-xs uppercase tracking-wider text-slate-400">Principal Amount</p>
                    <p className="mt-1 text-xl font-semibold text-white">{formatINR(amount)}</p>
                  </div>
                  <div className="rounded-xl bg-navy-900 p-5">
                    <p className="text-xs uppercase tracking-wider text-slate-400">Total Interest</p>
                    <p className="mt-1 text-xl font-semibold text-white">{formatINR(totalInterest)}</p>
                  </div>
                  <div className="rounded-xl bg-navy-900 p-5">
                    <p className="text-xs uppercase tracking-wider text-slate-400">Total Payment</p>
                    <p className="mt-1 text-xl font-semibold text-white">{formatINR(totalPayment)}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <div className="flex justify-between text-xs text-slate-400"><span>Principal</span><span>Interest</span></div>
                  <div className="mt-2 flex h-3 overflow-hidden rounded-full">
                    <div className="bg-gold-500" style={{ width: `${(amount / totalPayment) * 100}%` }} />
                    <div className="bg-navy-600" style={{ width: `${(totalInterest / totalPayment) * 100}%` }} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs">
                    <span className="text-gold-400">{Math.round((amount / totalPayment) * 100)}%</span>
                    <span className="text-slate-400">{Math.round((totalInterest / totalPayment) * 100)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
