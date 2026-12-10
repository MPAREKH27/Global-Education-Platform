import React, { useState } from 'react';
import { Award, CheckCircle2, Search, ShieldAlert } from 'lucide-react';
import { IssuedCertificate, ViewRoute } from '../types/education';
import { AcademySealSvg } from './Diagrams';

interface CertificatesViewProps {
  certificates: IssuedCertificate[];
  onPreviewCertificate: (cert: IssuedCertificate) => void;
  onNavigate: (view: ViewRoute) => void;
}

export const CertificatesView: React.FC<CertificatesViewProps> = ({
  certificates,
  onPreviewCertificate,
  onNavigate
}) => {
  const [lookupCode, setLookupCode] = useState(
    certificates[0]?.verificationCode ?? 'MA-2026-8410'
  );
  const [verifiedResult, setVerifiedResult] = useState<IssuedCertificate | null>(
    certificates[0] ?? null
  );
  const [lookupAttempted, setLookupAttempted] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupCode.trim().toUpperCase();
    const match = certificates.find(
      (c) => c.verificationCode.toUpperCase() === cleaned
    );
    setVerifiedResult(match ?? null);
    setLookupAttempted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold text-blue-700">
          Academic Credentials &amp; Verification Registry
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-bold text-slate-900"
          style={{ textWrap: 'balance' }}
        >
          Earned certificates and instant serial verification.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Certificates are issued automatically when you complete every lesson in an accredited
          track. Share your verification code with employers or print an archival PDF copy.
        </p>
      </div>

      {/* Earned Certificates Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Your Issued Credentials
          </h2>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {certificates.length} Issued
          </span>
        </div>

        {certificates.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <Award className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="text-sm text-slate-600">
              Complete any enrolled course to earn your first verified certificate.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              Return to Dashboard
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 font-medium tabular-nums">
                      {cert.discipline} · {cert.creditHours} Credit Hours · Issued {cert.issuedAt}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {cert.courseTitle}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Awarded to <span className="font-semibold text-slate-900">{cert.studentName}</span>
                    </p>
                  </div>
                  <AcademySealSvg className="w-14 h-14 shrink-0" />
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs">
                    <span className="text-slate-500">Serial ID: </span>
                    <span className="font-mono font-medium text-slate-900">
                      {cert.verificationCode}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPreviewCertificate(cert)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Preview &amp; Print PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Public Certificate Verification Lookup */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Public Credential Verification Registry
          </h2>
          <p className="text-sm text-slate-600">
            Enter a Meridian Academy serial code to confirm authenticity and credit hours.
          </p>
        </div>

        <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3 max-w-xl">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="e.g. MA-2026-8410"
              aria-label="Certificate verification code"
              className="w-full pl-9 pr-3 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Verify Serial
          </button>
        </form>

        {verifiedResult ? (
          <div className="border border-emerald-200 bg-emerald-50/70 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Verified Credential · {verifiedResult.verificationCode}</span>
              </div>
              <p className="text-sm text-slate-800">
                {verifiedResult.studentName} completed{' '}
                <span className="font-semibold">{verifiedResult.courseTitle}</span> (
                {verifiedResult.creditHours} credit hours) on {verifiedResult.issuedAt}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPreviewCertificate(verifiedResult)}
              className="px-4 py-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inspect Record
            </button>
          </div>
        ) : (
          lookupAttempted && (
            <div className="border border-red-200 bg-red-50 rounded-xl p-4 flex items-center gap-3 text-sm text-red-800">
              <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>No active certificate found matching serial code &ldquo;{lookupCode}&rdquo;.</span>
            </div>
          )
        )}
      </section>
    </div>
  );
};
