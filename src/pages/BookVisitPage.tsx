import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, AlertCircle, MessageCircle, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROJECT_CONFIG, buildWhatsAppUrl } from '../config/project';
import { useLanguage } from '../context/LanguageContext';
import { safeLocalStorageGet, safeLocalStorageSet } from '../utils/formatters';
import { usePageMeta } from '../hooks/usePageMeta';

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  configuration: string;
  date: string;
  timeSlot: string;
  message: string;
  createdAt: string;
}

const TIME_SLOTS = [
  '10:30 AM – 11:30 AM',
  '12:00 PM – 01:00 PM',
  '03:00 PM – 04:00 PM',
  '05:00 PM – 06:00 PM',
];

export function BookVisitPage() {
  const { t } = useLanguage();
  usePageMeta(
    'Book a Site Visit',
    'Schedule a conceptual site visit demo at Aurelia Heights, Wakad, Pune. Stored locally in browser localStorage.'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [configuration, setConfiguration] = useState('2 BHK Residence');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !email.trim() || !date) {
      setError(t.forms.validationRequired);
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setError(t.forms.validationPhone);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.forms.validationEmail);
      return;
    }

    if (!consent) {
      setError(t.forms.validationConsent);
      return;
    }

    const record: BookingRecord = {
      id: `visit-${Date.now()}`,
      name: name.trim(),
      phone: cleanPhone,
      email: email.trim(),
      configuration,
      date,
      timeSlot,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    const existing = safeLocalStorageGet<BookingRecord[]>('aurelia_site_visits', []);
    safeLocalStorageSet('aurelia_site_visits', [record, ...existing]);
    setSubmittedRecord(record);
  };

  const whatsappPrefill = buildWhatsAppUrl(
    `Hello, I am testing the ${PROJECT_CONFIG.name} (Wakad, Pune) site visit demo for ${configuration}${
      date ? ` on ${date} (${timeSlot})` : ''
    }.`
  );

  return (
    <div>
      <PageHeader
        eyebrow="Experience Lounge Demo"
        title="Book a Site Visit"
        subtitle="Select your preferred residence configuration, date, and sample time slot. Demo submissions are stored locally in your browser."
        breadcrumb="Book a Site Visit"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8">
            {submittedRecord ? (
              <div className="space-y-5 py-4">
                <div className="w-12 h-12 rounded-full bg-[#777B65]/15 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#777B65]" />
                </div>
                <h2 className="text-2xl font-semibold text-[#242424]">{t.forms.successTitle}</h2>
                <p className="text-sm text-[#242424]/75 leading-relaxed">{t.forms.successBody}</p>
                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#EAE8E2] text-xs space-y-1.5">
                  <p><strong>Name:</strong> {submittedRecord.name}</p>
                  <p><strong>Configuration:</strong> {submittedRecord.configuration}</p>
                  <p><strong>Date & Slot:</strong> {submittedRecord.date} • {submittedRecord.timeSlot}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                  >
                    Book Another Demo Slot
                  </button>
                  <a
                    href={whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-xs font-medium"
                  >
                    <MessageCircle className="w-4 h-4 text-[#777B65]" />
                    <span>Open Prefilled WhatsApp Demo</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <div role="alert" className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-name" className="block text-xs font-medium text-[#242424] mb-1.5">
                      {t.forms.fullName} *
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Siddharth Joshi"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm focus:outline-none focus:border-[#B89B62]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-phone" className="block text-xs font-medium text-[#242424] mb-1.5">
                      {t.forms.phone} *
                    </label>
                    <input
                      id="visit-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 9820000000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm focus:outline-none focus:border-[#B89B62]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-email" className="block text-xs font-medium text-[#242424] mb-1.5">
                      {t.forms.email} *
                    </label>
                    <input
                      id="visit-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm focus:outline-none focus:border-[#B89B62]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visit-config" className="block text-xs font-medium text-[#242424] mb-1.5">
                      {t.forms.configuration}
                    </label>
                    <select
                      id="visit-config"
                      value={configuration}
                      onChange={(e) => setConfiguration(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm bg-white focus:outline-none focus:border-[#B89B62]"
                    >
                      <option value="1 BHK Residence">1 BHK Residence (485 sq.ft.)</option>
                      <option value="2 BHK Residence">2 BHK Residence (745 sq.ft.)</option>
                      <option value="3 BHK Signature">3 BHK Signature (1,065 sq.ft.)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-date" className="block text-xs font-medium text-[#242424] mb-1.5">
                      {t.forms.preferredDate} *
                    </label>
                    <input
                      id="visit-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm focus:outline-none focus:border-[#B89B62]"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-[#242424] mb-1.5">{t.forms.timeSlot}</span>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-medium border transition-colors ${
                            timeSlot === slot
                              ? 'bg-[#242424] text-[#F7F5F0] border-[#242424]'
                              : 'bg-[#F7F5F0] text-[#242424] border-[#EAE8E2]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="visit-msg" className="block text-xs font-medium text-[#242424] mb-1.5">
                    {t.forms.message}
                  </label>
                  <textarea
                    id="visit-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any specific floor or orientation preferences..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] text-sm focus:outline-none focus:border-[#B89B62]"
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#242424]"
                  />
                  <span className="text-xs text-[#777B65] leading-relaxed">{t.common.consentLabel}</span>
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium hover:bg-[#242424]/90"
                >
                  <CalendarCheck className="w-4 h-4 text-[#B89B62]" />
                  <span>Confirm Demo Visit Request</span>
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 space-y-4">
              <h3 className="text-base font-semibold text-[#242424]">Sales Lounge (Illustrative)</h3>
              <p className="text-xs text-[#777B65] leading-relaxed">{PROJECT_CONFIG.location.fullAddress}</p>
              <div className="flex items-center gap-2 text-xs text-[#242424]">
                <Clock className="w-4 h-4 text-[#B89B62]" />
                <span>{PROJECT_CONFIG.contact.salesLoungeHours}</span>
              </div>
              <a
                href={whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F7F5F0] border border-[#EAE8E2] text-xs font-medium text-[#242424] hover:border-[#B89B62]"
              >
                <MessageCircle className="w-4 h-4 text-[#777B65]" />
                <span>Enquire via WhatsApp Demo</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
