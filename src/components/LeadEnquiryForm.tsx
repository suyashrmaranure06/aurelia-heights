import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { safeLocalStorageGet, safeLocalStorageSet } from '../utils/formatters';

interface LeadRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  configuration: string;
  preferredDate: string;
  createdAt: string;
}

export function LeadEnquiryForm({ defaultConfig = '2 BHK' }: { defaultConfig?: string }) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [configuration, setConfiguration] = useState(defaultConfig);
  const [preferredDate, setPreferredDate] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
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

    const existing = safeLocalStorageGet<LeadRecord[]>('aurelia_demo_leads', []);
    const newRecord: LeadRecord = {
      id: `lead-${Date.now()}`,
      fullName: fullName.trim(),
      phone: cleanPhone,
      email: email.trim(),
      configuration,
      preferredDate,
      createdAt: new Date().toISOString(),
    };
    safeLocalStorageSet('aurelia_demo_leads', [newRecord, ...existing]);
    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setConsent(false);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-[#F7F5F0] border border-[#B89B62]/40 space-y-4">
        <div className="w-11 h-11 rounded-full bg-[#777B65]/15 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-[#777B65]" />
        </div>
        <h3 className="text-xl font-semibold text-[#242424]">{t.forms.successTitle}</h3>
        <p className="text-sm text-[#242424]/75 leading-relaxed">{t.forms.successBody}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-4 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
        >
          Submit Another Sample Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div role="alert" className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-name" className="block text-xs font-medium text-[#242424] mb-1.5">
            {t.forms.fullName} *
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Priya Nair"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-white text-sm focus:outline-none focus:border-[#B89B62]"
          />
        </div>

        <div>
          <label htmlFor="lead-phone" className="block text-xs font-medium text-[#242424] mb-1.5">
            {t.forms.phone} *
          </label>
          <input
            id="lead-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., 9820000000"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-white text-sm focus:outline-none focus:border-[#B89B62]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="lead-email" className="block text-xs font-medium text-[#242424] mb-1.5">
            {t.forms.email} *
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-white text-sm focus:outline-none focus:border-[#B89B62]"
          />
        </div>

        <div>
          <label htmlFor="lead-config" className="block text-xs font-medium text-[#242424] mb-1.5">
            {t.forms.configuration}
          </label>
          <select
            id="lead-config"
            value={configuration}
            onChange={(e) => setConfiguration(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-white text-sm focus:outline-none focus:border-[#B89B62]"
          >
            <option value="1 BHK">1 BHK (485 sq.ft.)</option>
            <option value="2 BHK">2 BHK (745 sq.ft.)</option>
            <option value="3 BHK">3 BHK (1,065 sq.ft.)</option>
          </select>
        </div>

        <div>
          <label htmlFor="lead-date" className="block text-xs font-medium text-[#242424] mb-1.5">
            {t.forms.preferredDate}
          </label>
          <input
            id="lead-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-white text-sm focus:outline-none focus:border-[#B89B62]"
          />
        </div>
      </div>

      <label className="flex items-start gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 w-4 h-4 accent-[#242424] rounded"
        />
        <span className="text-xs text-[#777B65] leading-relaxed">{t.common.consentLabel}</span>
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium hover:bg-[#242424]/90 transition-colors"
      >
        {t.common.submit}
      </button>
    </form>
  );
}
