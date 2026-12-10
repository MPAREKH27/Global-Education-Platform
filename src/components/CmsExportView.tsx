import React, { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { CMS_TEMPLATE_FILES, CmsTemplateFile } from '../data/cmsTemplates';

export const CmsExportView: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState<'All' | 'Shopify' | 'WordPress'>('All');
  const [selectedFileId, setSelectedFileId] = useState<string>(CMS_TEMPLATE_FILES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleFiles = useMemo(() => {
    if (platformFilter === 'All') return CMS_TEMPLATE_FILES;
    return CMS_TEMPLATE_FILES.filter((f) => f.platform === platformFilter);
  }, [platformFilter]);

  const activeFile: CmsTemplateFile =
    visibleFiles.find((f) => f.id === selectedFileId) ?? visibleFiles[0];

  const handleCopy = async (file: CmsTemplateFile) => {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopiedId(file.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownload = (file: CmsTemplateFile) => {
    const blob = new Blob([file.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename.split('/').pop() || 'template.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold text-blue-700">
            Shopify Liquid &amp; WordPress LMS Source Templates
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Deploy Meridian Academy on Shopify or WordPress.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Inspect, copy, or download production Shopify Online Store 2.0 Liquid sections and
            WordPress WooCommerce LMS plugin files mirroring this platform’s storefront, student
            dashboard, subscriptions, and certificates.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter CMS templates by platform"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          {(['All', 'Shopify', 'WordPress'] as const).map((plat) => {
            const active = platformFilter === plat;
            return (
              <button
                key={plat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPlatformFilter(plat);
                  const first = CMS_TEMPLATE_FILES.find(
                    (f) => plat === 'All' || f.platform === plat
                  );
                  if (first) setSelectedFileId(first.id);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {plat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {visibleFiles.map((file) => {
            const isSelected = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedFileId(file.id)}
                className={`w-full text-left p-5 space-y-1.5 transition-colors cursor-pointer ${
                  isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  {file.platform} · <span className="font-mono">{file.language}</span>
                </p>
                <p className="font-display text-sm font-semibold text-slate-900">
                  {file.title}
                </p>
                <p className="font-mono text-xs text-slate-500 truncate">{file.filename}</p>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 bg-slate-900 text-slate-100 rounded-xl overflow-hidden border border-slate-800">
          <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="font-mono text-xs text-slate-300">{activeFile.filename}</p>
              <p className="text-xs text-slate-400">{activeFile.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(activeFile)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 rounded-lg hover:bg-slate-700 cursor-pointer"
              >
                {copiedId === activeFile.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Code
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleDownload(activeFile)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download
              </button>
            </div>
          </div>

          <pre className="p-6 overflow-x-auto text-xs font-mono leading-relaxed text-slate-200 max-h-[600px]">
            <code>{activeFile.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
