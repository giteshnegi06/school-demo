import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, CheckCircle2, Search, FileCheck, ExternalLink, Filter } from 'lucide-react';
import { CBSE_DOCUMENTS, SCHOOL_INFO } from '../data/schoolData';
import { CBSEDocument } from '../types/school';

interface MandatoryDisclosureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MandatoryDisclosureModal: React.FC<MandatoryDisclosureModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [downloadingDocId, setDownloadingDocId] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Governance', 'Safety', 'Academic', 'Staff'];

  const filteredDocs = CBSE_DOCUMENTS.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.docNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (doc: CBSEDocument) => {
    setDownloadingDocId(doc.id);
    setTimeout(() => {
      setDownloadingDocId(null);
      alert(`Downloaded ${doc.title} (${doc.docNumber}) successfully.`);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-6 sm:p-8 shrink-0 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500 text-blue-950 font-black text-[10px] uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Mandatory Public Disclosures (CBSE Norms)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-white">
              Official Certificates & Regulatory Documents
            </h2>
            <p className="text-xs sm:text-sm text-blue-200">
              Affiliation No: <strong>{SCHOOL_INFO.cbseAffiliationNo}</strong> | School Code: <strong>{SCHOOL_INFO.schoolCode}</strong>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-blue-900 hover:bg-amber-500 hover:text-blue-950 text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close Modal"
          >
            ✕
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by certificate name or document number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-950 text-amber-400 shadow'
                    : 'bg-white text-slate-600 hover:bg-slate-200/80 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Documents Table / Grid */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {filteredDocs.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-sm">No documents matching your filter query.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="py-4 px-3 sm:px-4 hover:bg-blue-50/50 rounded-2xl transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 mt-0.5">
                      <FileCheck className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                          {doc.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Ref: {doc.docNumber}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-blue-950 leading-snug">
                        {doc.title}
                      </h4>

                      <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-3">
                        <span>Updated: {doc.uploadDate}</span>
                        <span>• Size: {doc.fileSize}</span>
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> CBSE Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <button
                      onClick={() => handleDownload(doc)}
                      disabled={downloadingDocId === doc.id}
                      className="px-4 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-400 font-bold text-xs flex items-center gap-2 cursor-pointer transition-all shadow-sm active:scale-95 disabled:opacity-50"
                    >
                      <Download className="w-4 h-4" />
                      <span>{downloadingDocId === doc.id ? 'Downloading...' : 'View PDF'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>Official Public Disclosures as required under CBSE Affiliation Bye-Laws 2018.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold cursor-pointer"
          >
            Close Disclosure Portal
          </button>
        </div>

      </div>
    </div>
  );
};
