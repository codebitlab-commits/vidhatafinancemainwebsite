import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { loanProducts } from '../data/products';
import { SITE_CONFIG, whatsappUrl } from '../config/site';
import SEO from '../components/SEO';
import PageHero from '../components/ui/PageHero';

interface FormState {
  full_name: string;
  mobile: string;
  email: string;
  city: string;
  loan_category: string;
  loan_amount: string;
  message: string;
}

const emptyForm: FormState = {
  full_name: '',
  mobile: '',
  email: '',
  city: '',
  loan_category: '',
  loan_amount: '',
  message: '',
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 transition-colors';

export default function ContactPage() {
  const [params] = useSearchParams();
  const preselected = params.get('product') ?? '';
  const [form, setForm] = useState<FormState>({ ...emptyForm, loan_category: preselected });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!form.full_name.trim() || !form.mobile.trim() || !form.email.trim() || !form.city.trim() || !form.loan_category) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    const { error: insertError } = await supabase.from('loan_enquiries').insert([form]);
    setSubmitting(false);

    if (insertError) {
      setError('We could not submit your enquiry right now. Please try again, or reach us directly by phone, WhatsApp or email.');
      return;
    }
    setSuccess(true);
    setForm({ ...emptyForm });
  };

  return (
    <>
      <SEO title="Contact Us | Vidhata Finance – Loan Enquiry" description="Contact Vidhata Finance for loan enquiries. Submit an enquiry online, call, WhatsApp or email our team for home loan, business loan, mortgage and other loan assistance." path="/contact" />
      <PageHero title="Contact Us" subtitle="Share your requirement and our team will guide you through suitable loan options." breadcrumb="Contact Us" image="https://images.pexels.com/photos/7415129/pexels-photo-7415129.jpeg?auto=compress&cs=tinysrgb&w=1600" />

      <section className="bg-cloud py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-6">
              {[
                { icon: Phone, label: 'Call Us', value: SITE_CONFIG.contact.phone, href: `tel:${SITE_CONFIG.contact.phoneRaw}` },
                { icon: MessageCircle, label: 'WhatsApp Us', value: 'Chat with our team', href: whatsappUrl('Hello Vidhata Finance, I would like to enquire about a loan.') },
                { icon: Mail, label: 'Email Us', value: SITE_CONFIG.contact.email, href: `mailto:${SITE_CONFIG.contact.email}` },
                { icon: MapPin, label: 'Office Address', value: SITE_CONFIG.contact.address },
                { icon: Clock, label: 'Working Hours', value: SITE_CONFIG.contact.hours },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">{item.label}</h3>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="mt-1 block text-sm font-medium text-navy-800 hover:text-gold-600">{item.value}</a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-navy-800">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
                <h2 className="text-2xl font-bold text-navy-800">Submit an Enquiry</h2>
                <p className="mt-2 text-sm text-slate-600">Fill in the details below and our team will get back to you.</p>

                {success && (
                  <div className="mt-6 flex items-start gap-3 rounded-lg bg-emerald-50 p-4 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <p className="text-sm text-emerald-800">Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.</p>
                  </div>
                )}
                {error && (
                  <div className="mt-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 ring-1 ring-red-200">
                    <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="full_name" className="text-sm font-medium text-navy-800">Full Name *</label>
                    <input id="full_name" required value={form.full_name} onChange={set('full_name')} className={`mt-2 ${inputClass}`} placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="mobile" className="text-sm font-medium text-navy-800">Mobile Number *</label>
                    <input id="mobile" required type="tel" value={form.mobile} onChange={set('mobile')} className={`mt-2 ${inputClass}`} placeholder="e.g. +91 98765 43210" />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium text-navy-800">Email Address *</label>
                    <input id="email" required type="email" value={form.email} onChange={set('email')} className={`mt-2 ${inputClass}`} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="city" className="text-sm font-medium text-navy-800">City *</label>
                    <input id="city" required value={form.city} onChange={set('city')} className={`mt-2 ${inputClass}`} placeholder="Your city" />
                  </div>
                  <div>
                    <label htmlFor="loan_category" className="text-sm font-medium text-navy-800">Loan Category *</label>
                    <select id="loan_category" required value={form.loan_category} onChange={set('loan_category')} className={`mt-2 ${inputClass}`}>
                      <option value="">Select a category</option>
                      {loanProducts.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="loan_amount" className="text-sm font-medium text-navy-800">Required Loan Amount</label>
                    <input id="loan_amount" value={form.loan_amount} onChange={set('loan_amount')} className={`mt-2 ${inputClass}`} placeholder="e.g. ₹25,00,000" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="text-sm font-medium text-navy-800">Message</label>
                    <textarea id="message" rows={4} value={form.message} onChange={set('message')} className={`mt-2 ${inputClass}`} placeholder="Tell us briefly about your requirement" />
                  </div>
                </div>

                <button type="submit" disabled={submitting} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-base font-semibold text-navy-900 shadow-gold transition-all hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60">
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting…' : 'Submit Enquiry'}
                </button>
                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  By submitting this enquiry, you consent to Vidhata Finance contacting you regarding your requirement, and to your details being shared with relevant lending institutions for the purpose of loan assistance. Your information is handled in line with our Privacy Policy.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
