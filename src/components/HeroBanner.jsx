import React from 'react';
import { 
  Sparkles, 
  Clock, 
  Calendar, 
  BookOpen, 
  Award, 
  ArrowRight, 
  AlertTriangle, 
  CheckCircle,
  FileText,
  TrendingUp,
  Download
} from 'lucide-react';

export default function HeroBanner({ 
  studentProfile, 
  setActiveTab, 
  pendingAssignmentsCount, 
  urgentAnnouncement,
  registeredEventsCount
}) {
  // Determine dynamic greeting based on current hour
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white shadow-xl shadow-navy-950/20 border border-navy-800/80 mb-8">
      
      {/* Background Accent Mesh & Geometric Glows */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 -mb-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl pointer-events-none"></div>

      {/* Urgent Announcement Alert Strip */}
      {urgentAnnouncement && (
        <div className="border-b border-navy-700/60 bg-sky-950/40 px-4 py-2 text-xs flex items-center justify-between gap-3 text-sky-200">
          <div className="flex items-center gap-2 truncate">
            <span className="flex h-5 items-center gap-1 rounded bg-rose-500/20 px-1.5 font-bold uppercase text-[10px] text-rose-300 ring-1 ring-rose-500/40">
              <AlertTriangle className="h-3 w-3" /> Urgent Notice
            </span>
            <span className="truncate font-medium">{urgentAnnouncement.title}</span>
          </div>
          <button 
            onClick={() => setActiveTab('announcements')} 
            className="flex items-center gap-1 font-semibold text-sky-400 hover:text-white transition-colors flex-shrink-0"
          >
            Read <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Main Banner Content */}
      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          
          {/* Welcome & Tagline */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300 ring-1 ring-sky-500/30 backdrop-blur-sm mb-4">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>CampusConnect Portal • {studentProfile.semester}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {getGreeting()}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sky-100">{studentProfile.name}</span>
            </h1>

            <p className="mt-2 text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
              <strong className="text-sky-300 font-semibold">Your College, Your Community.</strong> Track academic schedules, submit coursework, discover exciting campus events, and collaborate with your university peers.
            </p>

            {/* Quick Action Navigation Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                onClick={() => setActiveTab('academics')}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-sky-900/40 hover:bg-sky-500 transition-all active:scale-95"
              >
                <Calendar className="h-4 w-4" />
                Check Today's Classes
              </button>

              <button
                onClick={() => setActiveTab('academics')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all border border-white/10"
              >
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                Assignments ({pendingAssignmentsCount})
              </button>

              <button
                onClick={() => setActiveTab('resources')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all border border-white/10"
              >
                <FileText className="h-4 w-4 text-amber-300" />
                Browse Notes & PYQs
              </button>
            </div>
          </div>

          {/* Student Academic Scorecard Mini Widgets */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 lg:w-80 flex-shrink-0">
            
            {/* CGPA Card */}
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Current CGPA</span>
                <Award className="h-4 w-4 text-amber-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-white">{studentProfile.cgpa}</span>
                <span className="text-xs font-medium text-slate-400">/ 10</span>
              </div>
              <span className="mt-1 block text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> Top 5% in CSE
              </span>
            </div>

            {/* Attendance Card */}
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Attendance</span>
                <Clock className="h-4 w-4 text-sky-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-sky-300">{studentProfile.overallAttendance}%</span>
              </div>
              <span className="mt-1 block text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                <CheckCircle className="h-3 w-3" /> Safe (&gt;75% required)
              </span>
            </div>

            {/* Pending Tasks */}
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Pending Due</span>
                <BookOpen className="h-4 w-4 text-rose-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-rose-300">{pendingAssignmentsCount}</span>
                <span className="text-xs font-medium text-slate-400">tasks</span>
              </div>
              <span className="mt-1 block text-[11px] font-medium text-slate-300">
                Next due in 2 days
              </span>
            </div>

            {/* Registered Events */}
            <div className="rounded-2xl bg-white/5 p-4 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Events RSVP</span>
                <Calendar className="h-4 w-4 text-purple-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-purple-300">{registeredEventsCount}</span>
                <span className="text-xs font-medium text-slate-400">upcoming</span>
              </div>
              <button 
                onClick={() => setActiveTab('events')}
                className="mt-1 block text-[11px] font-medium text-sky-300 hover:underline"
              >
                View Event Passes →
              </button>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
