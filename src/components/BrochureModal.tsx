import { useState } from 'react';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';
import { downloadTextOrHtmlFile } from '../utils/formatters';
import { generateProjectBrochureHtml, generateCostSheetHtml } from '../utils/brochureGenerator';

interface BrochureModalProps {
  open: boolean;
  onClose: () => void;
}

export function BrochureModal({ open, onClose }: BrochureModalProps) {
  const [name, setName] = useState('');
  const [downloaded, setDownloaded] = useState<string | null>(null);

  if (!open) return null;

  const handleDownloadBrochure = () => {
    const html = generateProjectBrochureHtml(name.trim() || undefined);
    downloadTextOrHtmlFile('Aurelia-Heights-Concept-Brochure.html', html);
    setDownloaded('Concept Brochure downloaded');
  };

  const handleDownloadCostSheet = () => {
    const html = generateCostSheetHtml();
    downloadTextOrHtmlFile('Aurelia-Heights-Sample-Cost-Sheet.html', html);
    setDownloaded('Sample Cost Sheet downloaded');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#242424]/50 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Download Concept Documents">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#EAE8E2] p-6 space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#B89B62] font-semibold">
              Concept Demo Documents
            </span>
            <h2 className="text-xl font-semibold text-[#242424] mt-1">Brochure & Sample Sheets</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close download modal" className="p-1.5 rounded-lg hover:bg-[#F7F5F0]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#777B65] leading-relaxed">
          Download real, printable HTML documents generated on-the-fly for this portfolio demo. Optionally enter a name to personalize the brochure header.
        </p>

        <div>
          <label htmlFor="brochure-name" className="block text-xs font-medium text-[#242424] mb-1.5">
            Your Name (Optional)
          </label>
          <input
            id="brochure-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0]/50 text-sm focus:outline-none focus:border-[#B89B62]"
          />
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleDownloadBrochure}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#242424] text-[#F7F5F0] text-sm font-medium hover:bg-[#242424]/90 transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#B89B62]" />
              <span>Project Concept Brochure</span>
            </span>
            <Download className="w-4 h-4 text-[#B89B62]" />
          </button>

          <button
            type="button"
            onClick={handleDownloadCostSheet}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#F7F5F0] text-[#242424] border border-[#EAE8E2] text-sm font-medium hover:border-[#B89B62] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#777B65]" />
              <span>Sample Cost Sheet & Payment Plan</span>
            </span>
            <Download className="w-4 h-4 text-[#242424]" />
          </button>
        </div>

        {downloaded && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-[#777B65]/10 text-[#242424] text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#777B65] shrink-0" />
            <span>{downloaded}. Open the downloaded file in any browser to view or print as PDF.</span>
          </div>
        )}
      </div>
    </div>
  );
}
