import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Tag, 
  Search, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink, 
  Trophy,
  Filter,
  ArrowRight,
  ShieldCheck,
  QrCode,
  Download,
  Share2,
  X
} from 'lucide-react';

export default function EventsHub({ 
  events, 
  clubs, 
  onToggleRSVP, 
  onToggleClubJoin,
  studentProfile,
  selectedEventForModal,
  setSelectedEventForModal
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState('events'); // events | clubs

  const categories = ['All', 'Hackathon', 'Cultural', 'Workshop', 'Sports', 'Career'];

  const filteredEvents = events.filter(evt => {
    const matchesCategory = activeCategory === 'All' || evt.category === activeCategory;
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          evt.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          evt.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header and View Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-900 dark:text-white">
            Campus Events & Student Clubs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Hackathons, collegiate festivals, guest workshops, and student society chapters.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
          <button
            onClick={() => setActiveView('events')}
            className={`flex items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
              activeView === 'events'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            Events ({events.length})
          </button>

          <button
            onClick={() => setActiveView('clubs')}
            className={`flex items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
              activeView === 'clubs'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Clubs & Chapters ({clubs.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: EVENTS */}
      {activeView === 'events' && (
        <div className="space-y-6 animate-in fade-in-50">
          
          {/* Search & Category Filter Toolbar */}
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

            {/* Search Input */}
            <div className="relative md:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events, venues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-800 dark:bg-navy-900/60 dark:text-white"
              />
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <div 
                key={evt.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:border-accent hover:shadow-lg transition-all dark:border-slate-800 dark:bg-navy-900/50"
              >
                <div>
                  {/* Event banner image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img 
                      src={evt.image} 
                      alt={evt.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    
                    <span className="absolute top-3 left-3 rounded-md bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold text-navy-900 shadow">
                      {evt.category}
                    </span>

                    {evt.badge && (
                      <span className="absolute top-3 right-3 rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold text-white shadow">
                        {evt.badge}
                      </span>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{evt.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-white line-clamp-1 leading-snug">
                        {evt.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-rose-500" />
                        <span className="truncate">{evt.venue}</span>
                      </div>
                      <div className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300">
                        <Users className="h-3.5 w-3.5 text-purple-500" />
                        <span>Organized by: {evt.organizer}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {evt.description}
                    </p>
                  </div>
                </div>

                {/* Footer action button */}
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-400">
                      {evt.attendeesCount} Registered
                    </span>

                    <button
                      onClick={() => {
                        setSelectedEventForModal(evt);
                      }}
                      className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                        evt.registered
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-navy-900 text-white hover:bg-accent dark:bg-accent dark:hover:bg-accent-hover'
                      }`}
                    >
                      {evt.registered ? 'View Digital Pass' : 'RSVP / Register'}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* VIEW 2: CLUBS & SOCIETIES */}
      {activeView === 'clubs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in-50">
          {clubs.map((club) => (
            <div 
              key={club.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                      {club.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-navy-900 dark:text-white">
                      {club.name}
                    </h3>
                    <p className="text-xs font-semibold text-accent mt-0.5">{club.tagline}</p>
                  </div>

                  {club.badge && (
                    <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center gap-1">
                      <Trophy className="h-3.5 w-3.5 text-amber-600" />
                      {club.badge}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {club.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <strong>{club.members}</strong> active student members
                  </span>
                  <span>•</span>
                  <span>Student Leads: <strong>{club.leads}</strong></span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" />
                  Official Student Body
                </span>

                <button
                  onClick={() => onToggleClubJoin(club.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    club.joined
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      : 'bg-navy-900 text-white hover:bg-accent dark:bg-accent dark:hover:bg-accent-hover'
                  }`}
                >
                  {club.joined ? 'Member ✓ (Joined)' : 'Join Club'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DIGITAL EVENT PASS / RSVP MODAL */}
      {selectedEventForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setSelectedEventForModal(null)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Ticket Card Presentation */}
            <div className="rounded-2xl border-2 border-dashed border-sky-300 bg-gradient-to-b from-sky-50/50 to-white p-5 dark:border-sky-900 dark:from-navy-950 dark:to-navy-900">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white text-xs font-black">
                    CC
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent">Official Student Pass</span>
                    <h4 className="text-xs font-bold text-navy-900 dark:text-white">CampusConnect Portal</h4>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedEventForModal.registered ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {selectedEventForModal.registered ? 'CONFIRMED' : 'RESERVATION'}
                </span>
              </div>

              <div className="mt-3">
                <span className="text-[11px] font-bold text-accent">{selectedEventForModal.category}</span>
                <h3 className="text-base font-bold text-navy-900 dark:text-white leading-tight">
                  {selectedEventForModal.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Organized by {selectedEventForModal.organizer}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white p-2.5 border border-slate-100 dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-[10px] text-slate-400">Date & Time</span>
                  <p className="font-bold text-navy-900 dark:text-white">{selectedEventForModal.date}</p>
                  <p className="text-[10px] text-slate-500">{selectedEventForModal.time}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5 border border-slate-100 dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-[10px] text-slate-400">Venue</span>
                  <p className="font-bold text-navy-900 dark:text-white truncate">{selectedEventForModal.venue}</p>
                  <p className="text-[10px] text-slate-500">Apex Campus</p>
                </div>
              </div>

              {/* Attendee Details */}
              <div className="mt-3 rounded-lg bg-white p-2.5 border border-slate-100 dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400">Issued To</span>
                  <p className="font-bold text-navy-900 dark:text-white">{studentProfile.name}</p>
                  <p className="text-[10px] text-slate-500">{studentProfile.rollNo} • {studentProfile.semester}</p>
                </div>

                {/* QR Code Graphic Simulation */}
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <QrCode className="h-10 w-10 text-navy-900 dark:text-white" />
                </div>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="mt-5 flex gap-2.5">
              <button
                onClick={() => {
                  onToggleRSVP(selectedEventForModal.id);
                  setSelectedEventForModal(null);
                }}
                className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition-all shadow-sm ${
                  selectedEventForModal.registered
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {selectedEventForModal.registered ? 'Cancel Registration' : 'Confirm RSVP / Free Pass'}
              </button>

              <button
                onClick={() => alert(`Ticket for ${selectedEventForModal.title} saved to downloads!`)}
                className="flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                title="Download Pass"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
