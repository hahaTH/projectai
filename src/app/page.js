import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { CYBER_TOPICS } from '@/data/cyber-content';

export default function SafeOnline101() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight">Safe Online 101</span>
          </div>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">
            แจ้งเหตุออนไลน์
          </button>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-700 uppercase bg-blue-100 rounded-full">
            Cybersecurity Awareness
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            ท่องโลกเน็ตให้ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ปลอดภัย</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            เรียนรู้เทคนิคการป้องกันตัวจากมิจฉาชีพในยุคดิจิทัลฉบับเข้าใจง่าย
            เพื่อตัวคุณและคนที่คุณรัก
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
              เริ่มเรียนรู้เลย
            </button>
            <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
              คู่มือฉุกเฉิน
            </button>
          </div>
        </div>
      </header>

      {/* --- Content Grid (Pure Tailwind Cards) --- */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CYBER_TOPICS.map((topic) => (
            <div
              key={topic.id}
              className={`group p-8 rounded-3xl border ${topic.border} ${topic.bg} hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="text-5xl mb-6">{topic.icon}</div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-700 transition-colors">
                {topic.title}
              </h3>
              <p className="font-semibold text-slate-500 mb-4">{topic.tagline}</p>
              <p className="text-slate-600 leading-relaxed mb-6">
                {topic.content}
              </p>
              <div className="flex items-center text-blue-600 font-bold cursor-pointer group-hover:gap-2 transition-all">
                อ่านวิธีป้องกัน <ArrowRight size={18} className="ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* --- Quick Tips Alert Box --- */}
        <div className="mt-20 bg-amber-50 border-2 border-dashed border-amber-300 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="bg-amber-100 p-4 rounded-2xl text-amber-600">
              <AlertTriangle size={48} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-amber-900 mb-4">คาถา 3 ไม่! กันมิจฉาชีพ</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { t: "ไม่คลิก", d: "ลิงก์แปลกจาก SMS/แชท" },
                  { t: "ไม่โอน", d: "ถ้ายังไม่ได้ตรวจสอบข้อมูล" },
                  { t: "ไม่เชื่อ", d: "คนแปลกหน้าที่อ้างเป็นเจ้าหน้าที่" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle2 className="text-amber-500 shrink-0" />
                    <div>
                      <p className="font-bold text-amber-900">{item.t}</p>
                      <p className="text-sm text-amber-700">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-bold text-slate-800 mb-2">Safe Online 101</p>
          <p className="text-slate-500 text-sm italic">
            "สติคือเกราะป้องกันภัยไซเบอร์ที่ดีที่สุด"
          </p>
          <div className="mt-8 pt-8 border-t border-slate-100 text-slate-400 text-xs">
            © 2026 Safe Online 101 Project. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}