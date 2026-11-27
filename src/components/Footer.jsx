import React from 'react';
import { 
  GraduationCap, 
  Heart, 
  ShieldCheck, 
  Mail, 
  MapPin, 
  Phone, 
  ExternalLink,
  Globe
} from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white text-slate-600 dark:border-slate-800 dark:bg-navy-950 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-white shadow dark:bg-accent">
                <GraduationCap className="h-5 w-5 text-sky-400 dark:text-white" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-navy-900 dark:text-white">
                  Campus<span className="text-accent">Connect</span>
                </span>
                <p className="text-[11px] font-medium text-slate-400">
                  Your College, Your Community
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              An all-in-one student portal designed and built by students, for students. Helping you navigate academic schedules, discover vibrant campus events, access peer study materials, and stay ahead of university announcements.
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-accent" /> North University Campus, Block 4
              </span>
            </div>
          </div>

          {/* Quick Academic Hub Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-white mb-3">
              Academic Suite
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('academics')} className="hover:text-accent transition-colors">
                  Class Timetable
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('academics')} className="hover:text-accent transition-colors">
                  Assignment Deliverables
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('academics')} className="hover:text-accent transition-colors">
                  Attendance & Bunk Advisor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('academics')} className="hover:text-accent transition-colors">
                  Semester SGPA Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('resources')} className="hover:text-accent transition-colors">
                  Solved PYQs Repository
                </button>
              </li>
            </ul>
          </div>

          {/* Campus Life & Events */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-white mb-3">
              Campus Life
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('events')} className="hover:text-accent transition-colors">
                  Upcoming Hackathons
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('events')} className="hover:text-accent transition-colors">
                  Cultural Fest 'Sanskriti'
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('events')} className="hover:text-accent transition-colors">
                  Student Societies & Clubs
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-accent transition-colors">
                  Campus Bus Schedule
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-accent transition-colors">
                  Daily Cafeteria Menu
                </button>
              </li>
            </ul>
          </div>

          {/* University Portals & Security */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-white mb-3">
              Institutional Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('announcements')} className="hover:text-accent transition-colors">
                  Controller of Exams (COE)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('announcements')} className="hover:text-accent transition-colors">
                  Training & Placement Cell
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-accent transition-colors">
                  24x7 Security & Ambulance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-accent transition-colors">
                  Anti-Ragging Helpline
                </button>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("CampusConnect Privacy Policy & Student Code of Conduct (2026-27)"); }} className="hover:text-accent transition-colors">
                  Student Code of Conduct
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 CampusConnect. Developed by Apex University Student Council.</p>
          <div className="flex items-center gap-1">
            <span>Built with modern web standards</span>
            <span>•</span>
            <span className="text-navy-900 dark:text-sky-300 font-semibold">Your College, Your Community</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
