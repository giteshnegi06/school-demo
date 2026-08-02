import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Download, Printer, ArrowRight } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface FeePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeePaymentModal: React.FC<FeePaymentModalProps> = ({ isOpen, onClose }) => {
  const [admissionNo, setAdmissionNo] = useState('JPS-2025-1042');
  const [studentClass, setStudentClass] = useState('Class X (Secondary)');
  const [quarter, setQuarter] = useState('Quarter 2 (Jul - Sep 2026)');
  const [paymentMode, setPaymentMode] = useState('UPI / QR Code');
  const [isPaid, setIsPaid] = useState(false);
  const [receiptNo, setReceiptNo] = useState('');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedReceipt = `RCPT-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptNo(generatedReceipt);
    setIsPaid(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-6 shrink-0 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500 text-blue-950 font-black text-[10px] uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Secure Parent Gateway</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-serif text-white">
              Online Fee Payment Portal
            </h2>
            <p className="text-xs text-blue-200">
              {SCHOOL_INFO.name} ({SCHOOL_INFO.shortName})
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-blue-900 hover:bg-amber-500 hover:text-blue-950 text-white transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {isPaid ? (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-2xl font-black text-blue-950 font-serif">
                Fee Payment Successful!
              </h3>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-left space-y-2 max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Receipt Number:</span>
                  <strong className="text-blue-950 font-mono">{receiptNo}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Admission / Roll No:</span>
                  <strong className="text-slate-800">{admissionNo}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Class:</span>
                  <strong className="text-slate-800">{studentClass}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-500">Fee Period:</span>
                  <strong className="text-slate-800">{quarter}</strong>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-500">Amount Paid:</span>
                  <strong className="text-emerald-700 font-extrabold text-sm">₹ 9,300.00</strong>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-blue-950 text-amber-400 font-extrabold text-xs shadow flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Fee Receipt</span>
                </button>
                <button
                  onClick={() => setIsPaid(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Make Another Payment
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Student Admission No. / Registration ID *
                </label>
                <input
                  type="text"
                  required
                  value={admissionNo}
                  onChange={(e) => setAdmissionNo(e.target.value)}
                  placeholder="e.g. JPS-2025-1042"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Select Class Wing
                </label>
                <select
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                >
                  <option>Class I - V (Primary)</option>
                  <option>Class VI - VIII (Middle)</option>
                  <option>Class IX & X (Secondary)</option>
                  <option>Class XI & XII (Senior Secondary)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Select Fee Quarter
                </label>
                <select
                  value={quarter}
                  onChange={(e) => setQuarter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                >
                  <option>Quarter 1 (Apr - Jun 2026)</option>
                  <option>Quarter 2 (Jul - Sep 2026)</option>
                  <option>Quarter 3 (Oct - Dec 2026)</option>
                  <option>Quarter 4 (Jan - Mar 2027)</option>
                </select>
              </div>

              {/* Fee Breakdown Calculation preview */}
              <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-100 space-y-1">
                <div className="flex justify-between text-slate-600">
                  <span>Tuition Fee (3 Months @ ₹ 3,100):</span>
                  <span>₹ 9,300.00</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Computer & Science Lab Charge:</span>
                  <span>₹ 0.00</span>
                </div>
                <div className="flex justify-between font-extrabold text-blue-950 pt-1 border-t border-blue-200">
                  <span>Total Due Payable:</span>
                  <span className="text-emerald-700 text-sm">₹ 9,300.00</span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Payment Gateway Option
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['UPI / QR Code', 'Debit/Credit Card', 'Net Banking'].map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setPaymentMode(mode)}
                      className={`p-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                        paymentMode === mode
                          ? 'bg-blue-950 text-amber-400 border-blue-950 shadow'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow cursor-pointer"
                >
                  <span>Pay ₹ 9,300 Securely</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-500 text-center shrink-0">
          🔒 256-Bit SSL Encrypted Official Payment Gateway | J.P.S. Jeori Administration
        </div>

      </div>
    </div>
  );
};
