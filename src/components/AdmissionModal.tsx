import React, { useState } from 'react';
import { UserCheck, Download, CheckCircle2, FileText, Send, Sparkles } from 'lucide-react';
import { FEE_STRUCTURE_DATA, SCHOOL_INFO } from '../data/schoolData';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'form' | 'fees' | 'guidelines'>('form');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    classSeeking: 'Class XI - Science (PCM/PCB)',
    gender: 'Male',
    dob: '',
    previousSchool: '',
    city: 'Jeori / Rampur',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleDownloadProspectus = () => {
    alert('J.P.S. Jeori Official Admission Prospectus 2026-27 downloaded.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-blue-950 to-emerald-900 text-white p-6 sm:p-8 shrink-0 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500 text-blue-950 font-black text-[10px] uppercase tracking-wider mb-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Session 2026-27 Admissions Cell</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-white">
              Online Admission Inquiry & Application Portal
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200">
              Jeori Public School, Jeori, District Shimla (H.P.)
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-emerald-900 hover:bg-amber-500 hover:text-blue-950 text-white transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Modal Tab Switcher */}
        <div className="bg-slate-100 p-2 border-b border-slate-200 flex items-center justify-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('form')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'form'
                ? 'bg-blue-950 text-amber-400 shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            1. Apply Online Form
          </button>

          <button
            onClick={() => setActiveTab('fees')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'fees'
                ? 'bg-blue-950 text-amber-400 shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            2. Fee Structure 2026-27
          </button>

          <button
            onClick={() => setActiveTab('guidelines')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'guidelines'
                ? 'bg-blue-950 text-amber-400 shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            3. Eligibility & Documents
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* TAB 1: APPLICATION FORM */}
          {activeTab === 'form' && (
            <div>
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 max-w-lg mx-auto animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-blue-950 font-serif">
                    Admission Inquiry Submitted Successfully!
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Thank you, <strong>{formData.parentName}</strong>. Application reference <strong>#JPS-2026-8942</strong> has been recorded for student <strong>{formData.studentName}</strong>. Our admissions desk will call you at <strong>{formData.phone}</strong> within 24 working hours.
                  </p>
                  
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleDownloadProspectus}
                      className="px-5 py-2.5 rounded-xl bg-amber-500 text-blue-950 font-extrabold text-xs shadow flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download School Prospectus</span>
                    </button>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-3">
                    <span>⚡ Registration forms for Nursery to Class XI available. Limited seats per stream.</span>
                    <button
                      type="button"
                      onClick={handleDownloadProspectus}
                      className="shrink-0 px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold text-[11px] cursor-pointer"
                    >
                      Download Prospectus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Student's Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aarav Sharma"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rakesh Sharma"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Contact Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 98160 12345"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. parent@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Class Seeking Admission *
                      </label>
                      <select
                        value={formData.classSeeking}
                        onChange={(e) => setFormData({ ...formData, classSeeking: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                      >
                        <option>Nursery / Kindergarten</option>
                        <option>Class I - V (Primary)</option>
                        <option>Class VI - VIII (Middle)</option>
                        <option>Class IX - X (Secondary)</option>
                        <option>Class XI - Science (PCM/PCB)</option>
                        <option>Class XI - Commerce</option>
                        <option>Class XI - Humanities / Arts</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Previous School Attended & Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Government High School Jeori / Rampur Bushahr"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Additional Remarks / Bus Facility Required?
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Specify if hostel, bus route, or specific queries required..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry Now</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: FEE STRUCTURE TABLE */}
          {activeTab === 'fees' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-blue-950 text-base">
                  Approved Fee Structure for Academic Session 2026-27
                </h3>
                <span className="text-xs text-slate-500">Subject to School Management Committee Norms</span>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-blue-950 text-amber-400 font-serif">
                    <tr>
                      <th className="p-3">Class Wing Group</th>
                      <th className="p-3">Admission Fee</th>
                      <th className="p-3">Monthly Tuition</th>
                      <th className="p-3">Annual Charges</th>
                      <th className="p-3">Lab Charges</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {FEE_STRUCTURE_DATA.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50/60' : 'bg-white'}>
                        <td className="p-3 font-bold text-blue-950">{row.classGroup}</td>
                        <td className="p-3 text-slate-700">{row.admissionFee}</td>
                        <td className="p-3 text-emerald-700 font-extrabold">{row.tuitionFeeMonthly}</td>
                        <td className="p-3 text-slate-700">{row.annualCharges}</td>
                        <td className="p-3 text-slate-700">{row.labCharges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] text-slate-500 italic">
                * Note: Transportation fees vary based on bus pickup route distance. Fee receipts are generated quarterly via the online payment portal.
              </p>
            </div>
          )}

          {/* TAB 3: ELIGIBILITY & GUIDELINES */}
          {activeTab === 'guidelines' && (
            <div className="space-y-4 text-xs text-slate-700">
              <h3 className="font-extrabold text-blue-950 text-base">
                Mandatory Documents Required at Time of Admission
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                  <strong className="text-blue-950 font-extrabold block">1. Birth Certificate / Aadhaar</strong>
                  <p className="text-slate-600">Official Municipal birth certificate or Aadhaar Card for age verification.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                  <strong className="text-blue-950 font-extrabold block">2. Transfer Certificate (TC)</strong>
                  <p className="text-slate-600">Original TC counter-signed by Education Department for Class II onwards.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                  <strong className="text-blue-950 font-extrabold block">3. Report Card / Mark Sheet</strong>
                  <p className="text-slate-600">Copy of last passed examination statement of marks.</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                  <strong className="text-blue-950 font-extrabold block">4. Passport Photos</strong>
                  <p className="text-slate-600">4 recent passport size photographs of student & 2 of parents.</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 shrink-0">
          <span>Need Help? Call Admissions Helpdesk: <strong>{SCHOOL_INFO.mobile}</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
