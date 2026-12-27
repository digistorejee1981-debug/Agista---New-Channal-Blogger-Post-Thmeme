import { useState, useEffect } from 'react';
import { Check, Copy, Download, FileCode2, X } from 'lucide-react';
import { BLOGGER_XML_TEMPLATE } from '../data/bloggerXmlTemplate';

interface BloggerXmlModalProps {
  open: boolean;
  onClose: () => void;
}

export function BloggerXmlModal({ open, onClose }: BloggerXmlModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const lineCount = BLOGGER_XML_TEMPLATE.split('\n').length;

  const handleCopy = () => {
    navigator.clipboard?.writeText(BLOGGER_XML_TEMPLATE).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleDownload = () => {
    const blob = new Blob([BLOGGER_XML_TEMPLATE], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agista-blogger-theme.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101D35]/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="xml-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-[#E2E7EF] shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E7EF] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-md bg-[#174EA6]/10 text-[#174EA6] flex items-center justify-center shrink-0">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="xml-modal-title" className="font-serif text-xl font-semibold text-[#101D35] truncate">
                AGISTA Blogger XML Template
              </h2>
              <p className="text-xs text-[#5A6475] tabular-nums">
                agista-blogger-theme.xml · {lineCount} lines · Blogger v2 XML with Layout Editor &amp; Theme Designer
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close XML viewer"
            className="w-9 h-9 rounded-md hover:bg-[#F5F7FA] text-[#5A6475] hover:text-[#101D35] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Install Bar */}
        <div className="px-6 py-3 bg-[#F5F7FA] border-b border-[#E2E7EF] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#252B36]">
            <strong>Upload path:</strong> Blogger Dashboard → Theme → Back up → Restore → Upload{' '}
            <code className="font-mono text-[#174EA6]">agista-blogger-theme.xml</code>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#E2E7EF] bg-white hover:bg-[#101D35] hover:text-white text-xs font-semibold text-[#101D35] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#F5B942]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#174EA6] hover:bg-[#101D35] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download XML</span>
            </button>
          </div>
        </div>

        {/* XML Code Viewer */}
        <div className="flex-1 overflow-auto bg-[#0D1729] text-slate-200 p-5">
          <pre className="font-mono text-[12px] leading-[1.65] whitespace-pre overflow-x-auto">
            <code>{BLOGGER_XML_TEMPLATE}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
