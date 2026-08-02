import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Compass } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export const ContactSection: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-extrabold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-blue-800" />
            <span>Connect & Visit Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-950 font-serif tracking-tight">
            Get in Touch with J.P.S. Jeori Administration
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-sans">
            We are here to assist you regarding admissions, fee inquiries, academics, and student welfare.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards & Interactive Map (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200/80 space-y-4">
              <h3 className="text-lg font-black text-blue-950 font-serif border-b border-slate-100 pb-3">
                School Administrative Office
              </h3>

              <div className="flex items-start gap-3 text-xs">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 block font-extrabold">Postal Address:</strong>
                  <span className="text-slate-600 leading-relaxed">
                    {SCHOOL_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 block font-extrabold">Helpline Numbers:</strong>
                  <span className="text-slate-600 font-medium">
                    Office Landline: {SCHOOL_INFO.phone}<br />
                    Admissions Cell: {SCHOOL_INFO.mobile}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 block font-extrabold">Official Email Address:</strong>
                  <span className="text-slate-600 font-medium">
                    General: {SCHOOL_INFO.email}<br />
                    Admissions: {SCHOOL_INFO.admissionEmail}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs pt-1">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 block font-extrabold">Office Working Hours:</strong>
                  <span className="text-slate-600 font-medium">
                    {SCHOOL_INFO.workingHours} (Sunday Closed)
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Location Map Card */}
            <div className="bg-blue-950 rounded-3xl overflow-hidden shadow-xl border border-blue-900 p-5 text-white relative">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <h4 className="font-bold text-sm font-serif">Campus Map Location</h4>
                </div>
                <span className="text-[10px] bg-amber-500 text-blue-950 font-black px-2 py-0.5 rounded uppercase">
                  NH-5 Shimla Hwy
                </span>
              </div>

              <p className="text-xs text-blue-200 mb-3">
                Located on National Highway 5 in Jeori, near Rampur Bushahr, District Shimla, Himachal Pradesh.
              </p>

              {/* Map Preview Graphic */}
              <div className="h-36 rounded-2xl bg-slate-900 border border-blue-800 relative overflow-hidden flex items-center justify-center">
                <img
                  src="/images/jps_hero_campus_1785561571710.jpg"
                  alt="Jeori School Location"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.5]"
                />
                <div className="absolute inset-0 bg-blue-950/40 flex flex-col items-center justify-center text-center p-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-blue-950 flex items-center justify-center font-bold shadow-xl animate-bounce">
                    📍
                  </div>
                  <span className="text-xs font-black text-amber-300 shadow mt-1">
                    Jeroi Public School, Jeori
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Reach Us Interactive Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80">
            {formSent ? (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-blue-950 font-serif">
                  Message Sent to School Desk!
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you <strong>{contactData.name}</strong>. Our school reception team will review your query regarding <strong>{contactData.subject}</strong> and get back to you shortly.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="px-5 py-2.5 rounded-xl bg-blue-950 text-amber-400 font-bold text-xs cursor-pointer shadow"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-5 h-5 text-amber-500" />
                  <h3 className="text-xl font-black text-blue-950 font-serif">
                    Send Direct Message to School Desk
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98160 XXXXX"
                      value={contactData.phone}
                      onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. name@email.com"
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={contactData.subject}
                      onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                    >
                      <option>Admission Inquiry 2026-27</option>
                      <option>Fee Structure & Payment</option>
                      <option>CBSE Certificates & Mandatory Disclosures</option>
                      <option>Transport / Bus Route Query</option>
                      <option>Principal Appointment Request</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Message / Detailed Query *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message here..."
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-amber-400 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to J.P.S. Jeori Desk</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
