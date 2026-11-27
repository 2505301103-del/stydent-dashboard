import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Filter, 
  Download, 
  AlertTriangle, 
  Pin, 
  Calendar, 
  Share2, 
  Building2, 
  FileCheck, 
  ChevronRight,
  ShieldAlert,
  X
} from 'lucide-react';

export default function AnnouncementsHub({ announcements }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  const categories = ['All', 'Exams', 'Placement', 'Admin', 'Events', 'General'];

  const filteredNotices = announcements.filter(notice => {
    const matchesCategory = activeCategory === 'All' || notice.category === activeCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          notice.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          notice.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-900 dark:text-white">
            Official University Circulars & Notices
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Administrative circulars, examination alerts, campus placements, and holiday announcements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            Live Official Feed
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-navy-900 text-white dark:bg-accent dark:text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search circulars by title, circular no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-800 dark:bg-navy-900/60 dark:text-white"
          />
        </div>
      </div>

      {/* Notices Stream */}
      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <div 
            key={notice.id}
            onClick={() => setSelectedAnnouncement(notice)}
            className={`group cursor-pointer rounded-2xl border p-5 transition-all ${
              notice.pinned 
                ? 'border-sky-300 bg-gradient-to-r from-sky-50/50 via-white to-white dark:border-sky-800/80 dark:from-navy-950/60 dark:to-navy-900 shadow-sm' 
                : 'border-slate-200/80 bg-white hover:border-accent hover:shadow-md dark:border-slate-800 dark:bg-navy-900/50'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {notice.pinned && (
                    <span className="inline-flex items-center gap-1 rounded bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                      <Pin className="h-3 w-3 text-accent rotate-45" /> Pinned
                    </span>
                  )}

                  <span className="rounded bg-navy-100 px-2.5 py-0.5 text-[11px] font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                    {notice.category}
                  </span>

                  {notice.urgent && (
                    <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                      <AlertTriangle className="h-3 w-3" /> Priority Notice
                    </span>
                  )}

                  <span className="text-xs text-slate-400">• {notice.date}</span>
                </div>

                <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-accent transition-colors leading-snug">
                  {notice.title}
                </h3>

                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                  {notice.summary}
                </p>

                <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    Issued by: {notice.author}
                  </span>
                  <span>•</span>
                  <span>{notice.readTime}</span>
                </div>
              </div>

              {/* Right download or read indicator */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                {notice.attachment && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Downloading official circular: ${notice.attachment}`);
                    }}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Download className="h-3.5 w-3.5 text-accent" />
                    PDF
                  </button>
                )}

                <span className="text-xs font-bold text-accent group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                  Read Circular <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULL CIRCULAR VIEW MODAL */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setSelectedAnnouncement(null)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            {/* University Header for Official Circular */}
            <div className="border-b-2 border-navy-900 pb-4 dark:border-sky-400 text-center">
              <span className="text-[11px] font-bold tracking-widest uppercase text-accent">
                Apex Institute of Science & Technology
              </span>
              <h2 className="text-lg font-bold text-navy-900 dark:text-white mt-0.5">
                Office of the Registrar & Student Affairs
              </h2>
              <div className="flex items-center justify-between mt-3 text-xs text-slate-500 dark:text-slate-400">
                <span>Ref: AIST/NOT/2026/089</span>
                <span>Date: {selectedAnnouncement.date}</span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded bg-navy-100 px-2.5 py-0.5 text-xs font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                  Category: {selectedAnnouncement.category}
                </span>
                {selectedAnnouncement.urgent && (
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    Priority Alert
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-navy-900 dark:text-white leading-snug">
                {selectedAnnouncement.title}
              </h3>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
                <p>{selectedAnnouncement.summary}</p>
                <p>
                  All concerned students, faculty members, and class representatives are instructed to take note of the above directives. Any queries or exemption requests must be submitted directly through the student portal within 48 hours.
                </p>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs text-slate-500">
                  <span>Signatory: <strong>{selectedAnnouncement.author}</strong></span>
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <FileCheck className="h-4 w-4" /> Digitally Signed
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                Close Notice
              </button>

              {selectedAnnouncement.attachment && (
                <button
                  onClick={() => alert(`Downloading ${selectedAnnouncement.attachment}`)}
                  className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-accent dark:bg-accent dark:hover:bg-accent-hover transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="h-4 w-4" /> Download Official Gazette PDF
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
