import React from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  BookOpen, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Download, 
  Users, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Bookmark
} from 'lucide-react';

export default function Dashboard({ 
  timetable, 
  assignments, 
  announcements, 
  events, 
  resources, 
  setActiveTab,
  onToggleAssignment,
  onOpenEventModal
}) {
  // Let's use Monday as current demo day
  const todayClasses = timetable['Monday'] || [];
  
  // Pending assignments
  const pendingAssignments = assignments
    .filter(a => a.status !== 'Submitted')
    .slice(0, 3);

  // Latest notices
  const latestNotices = announcements.slice(0, 3);

  // Featured event
  const featuredEvent = events[0];

  return (
    <div className="space-y-8">
      
      {/* Top Grid: Today's Schedule + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Schedule Card (2 cols on large screen) */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-accent dark:bg-sky-950/60 dark:text-sky-400">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-navy-900 dark:text-white">Today's Class Schedule</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Monday • 5 Sessions Scheduled</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('academics')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              Full Timetable <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {todayClasses.map((item, idx) => (
              <div 
                key={idx}
                className={`group flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border transition-all ${
                  idx === 0 
                    ? 'border-sky-300 bg-sky-50/60 dark:border-sky-800/80 dark:bg-sky-950/30 ring-1 ring-sky-400/20' 
                    : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/30 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    item.type === 'Lab' 
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                      : item.type === 'Elective'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-navy-100 text-navy-800 dark:bg-navy-800 dark:text-sky-300'
                  }`}>
                    {item.code}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-navy-900 dark:text-white">{item.name}</h4>
                      {idx === 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 animate-pulse">
                          ● Happening Now
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.professor}</p>
                  </div>
                </div>

                <div className="mt-2 sm:mt-0 flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-2.5 py-1 rounded-md border border-slate-200/60 dark:border-slate-800">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {item.time}
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-rose-500" />
                    {item.room}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Deadlines / Task Tracker */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy-900 dark:text-white">Pending Assignments</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Due within next 7 days</p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {pendingAssignments.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                  <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">All caught up!</p>
                  <p className="text-xs text-slate-400">No overdue or pending assignments.</p>
                </div>
              ) : (
                pendingAssignments.map((asg) => (
                  <div 
                    key={asg.id}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                          {asg.courseCode}
                        </span>
                        <h4 className="text-xs font-bold text-navy-900 dark:text-white line-clamp-1">
                          {asg.title}
                        </h4>
                        <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="text-rose-500 font-semibold flex items-center gap-1">
                            <Clock className="h-3 w-3" /> Due {asg.dueDate}
                          </span>
                          <span>•</span>
                          <span>{asg.totalMarks} Marks</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleAssignment(asg.id)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-400 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 transition-colors"
                        title="Mark as completed"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('academics')}
            className="mt-4 w-full rounded-xl bg-slate-100 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-1.5"
          >
            Manage All Submissions <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </div>

      {/* Middle Grid: Campus Notice Board + Featured Event */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Official Notice Board */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-navy-900 dark:text-white">Campus Circulars & Notices</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Verified official university broadcasts</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('announcements')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              All Circulars <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {latestNotices.map((notice) => (
              <div key={notice.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="rounded bg-navy-100 px-2 py-0.5 text-[10px] font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                        {notice.category}
                      </span>
                      {notice.urgent && (
                        <span className="rounded bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                          Urgent
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">{notice.date}</span>
                    </div>
                    <h4 className="text-sm font-bold text-navy-900 dark:text-white hover:text-accent cursor-pointer" onClick={() => setActiveTab('announcements')}>
                      {notice.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {notice.summary}
                    </p>
                  </div>
                  {notice.attachment && (
                    <button 
                      onClick={() => alert(`Downloading official document: ${notice.attachment}`)}
                      className="flex-shrink-0 flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      title="Download Attached PDF"
                    >
                      <Download className="h-3.5 w-3.5 text-accent" />
                      PDF
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Campus Event Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm dark:border-slate-800 dark:bg-navy-900/50 flex flex-col justify-between">
          <div>
            <div className="relative h-44 w-full overflow-hidden">
              <img 
                src={featuredEvent.image} 
                alt={featuredEvent.title} 
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <span className="absolute top-3 left-3 rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold text-white shadow">
                {featuredEvent.badge}
              </span>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[11px] font-semibold text-sky-300">{featuredEvent.date}</span>
                <h3 className="text-sm font-bold leading-tight">{featuredEvent.title}</h3>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                <span className="truncate">{featuredEvent.venue}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                {featuredEvent.description}
              </p>
            </div>
          </div>

          <div className="p-5 pt-0">
            <button
              onClick={() => onOpenEventModal(featuredEvent)}
              className="w-full rounded-xl bg-navy-900 py-2.5 text-xs font-semibold text-white hover:bg-accent dark:bg-accent dark:hover:bg-sky-500 transition-colors shadow-sm"
            >
              {featuredEvent.registered ? "View Pass / Confirmed" : "Register Now →"}
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Row: Quick Study Vault Picks + Student Community Highlight */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div 
          onClick={() => setActiveTab('resources')}
          className="cursor-pointer group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors dark:bg-sky-950 dark:text-sky-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">Previous Year Papers</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">120+ Solved Mid & End Sem PYQs</p>
            </div>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('academics')}
          className="cursor-pointer group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors dark:bg-emerald-950 dark:text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">Attendance Predictor</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Smart Bunk & Safe Margin Advisor</p>
            </div>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('events')}
          className="cursor-pointer group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors dark:bg-purple-950 dark:text-purple-400">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">Clubs & Societies</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Join ACM, Robotics & Sports teams</p>
            </div>
          </div>
        </div>

        <div 
          onClick={() => setActiveTab('community')}
          className="cursor-pointer group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors dark:bg-amber-950 dark:text-amber-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900 dark:text-white">Student Peer Lounge</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Q&A, Project Teams, Lost & Found</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
