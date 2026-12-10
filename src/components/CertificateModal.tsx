import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import { IssuedCertificate } from '../types/education';
import { AcademySealSvg } from './Diagrams';

interface CertificateModalProps {
  certificate: IssuedCertificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose
}) => {
  if (!certificate) return null;

  const handleDownloadSvg = () => {
    const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="780" viewBox="0 0 1100 780">
      <rect width="1100" height="780" fill="#FFFFFF"/>
      <rect x="28" y="28" width="1044" height="724" fill="none" stroke="#0F172A" stroke-width="3"/>
      <rect x="40" y="40" width="1020" height="700" fill="none" stroke="#1E40AF" stroke-width="1"/>
      <text x="550" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#1E40AF" letter-spacing="4">MERIDIAN ACADEMY</text>
      <text x="550" y="195" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-weight="bold" fill="#0F172A">Certificate of Academic Completion</text>
      <text x="550" y="275" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#475569">This officially certifies that</text>
      <text x="550" y="345" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#0F172A">${certificate.studentName}</text>
      <text x="550" y="415" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#475569">has successfully satisfied all seminar assessments and requirements for</text>
      <text x="550" y="475" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#1E40AF">${certificate.courseTitle}</text>
      <text x="550" y="525" text-anchor="middle" font-family="monospace" font-size="16" fill="#334155">${certificate.discipline} · ${certificate.creditHours} Accredited Hours</text>
      <line x1="140" y1="640" x2="380" y2="640" stroke="#94A3B8" stroke-width="1"/>
      <text x="260" y="665" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0F172A">${certificate.instructorName}</text>
      <text x="260" y="688" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748B">${certificate.instructorRole}</text>
      <line x1="720" y1="640" x2="960" y2="640" stroke="#94A3B8" stroke-width="1"/>
      <text x="840" y="665" text-anchor="middle" font-family="monospace" font-size="15" font-weight="bold" fill="#0F172A">${certificate.verificationCode}</text>
      <text x="840" y="688" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#64748B">Issued ${certificate.issuedAt}</text>
    </svg>`;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${certificate.verificationCode}-${certificate.courseId}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Official certificate preview"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="text-xs font-mono text-slate-600">
            Serial {certificate.verificationCode}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download SVG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 bg-slate-100">
          <div
            id="printable-certificate"
            className="bg-white border-4 border-slate-900 p-2 shadow-sm mx-auto max-w-3xl"
          >
            <div className="border border-blue-800 p-8 sm:p-12 text-center space-y-8">
              <div className="flex flex-col items-center gap-3">
                <AcademySealSvg className="w-16 h-16" />
                <p className="font-mono text-xs font-semibold tracking-[0.25em] text-blue-800 uppercase">
                  Meridian Academy
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                  Certificate of Academic Completion
                </h2>
                <p className="text-sm text-slate-600">This certifies that</p>
                <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 pt-1">
                  {certificate.studentName}
                </p>
              </div>

              <div className="space-y-2 max-w-xl mx-auto">
                <p className="text-sm text-slate-600 leading-relaxed">
                  has fulfilled all seminar requirements, comprehension assessments, and accredited
                  coursework for
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold text-blue-800 pt-1">
                  {certificate.courseTitle}
                </p>
                <p className="font-mono text-xs text-slate-500 pt-1 tabular-nums">
                  {certificate.discipline} · {certificate.creditHours} Accredited Credit Hours
                </p>
              </div>

              <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-200 text-left sm:text-center">
                <div className="space-y-1">
                  <p className="font-display text-base font-semibold text-slate-900">
                    {certificate.instructorName}
                  </p>
                  <p className="text-xs text-slate-500">{certificate.instructorRole}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-sm font-semibold text-slate-900">
                    {certificate.verificationCode}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Issued {certificate.issuedAt} · Global Registry Verified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
