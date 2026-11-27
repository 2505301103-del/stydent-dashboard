import React, { useState } from 'react';
import { 
  GraduationCap, 
  Bell, 
  Search, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Calendar, 
  BookOpen, 
  FileText, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode, unreadNotifications, setUnreadNotifications, studentProfile }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Sparkles },
    { id: 'academics', label: 'Academics', icon: BookOpen },
    { id: 'events', label: 'Events & Clubs', icon: Calendar },
    { id: 'resources', label: 'Study Vault', icon: FileText },
    { id: 'announcements', label: 'Notices', icon: Bell },
    { id: 'community', label: 'Community', icon: Users },
  ];

  const notifications = [
    { id: 1, title: 'Mid-Sem Exam Dates Announced', time: '10m ago', unread: true, type: 'exam' },
    { id: 2, title: 'HackSphere 2026: Team Formations Open', time: '1h ago', unread: true, type: 'event' },
    { id: 3, title: 'Assignment 3 graded: CS501 (24/25)', time: '3h ago', unread: false, type: 'grade' },
    { id: 4, title: 'Library Book Due in 2 days (Ref: CL-491)', time: '1d ago', unread: false, type: 'admin' },
  ];

  const markAllRead = () => {
    setUnreadNotifications(0);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-navy-950/95 transition-colors">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className="flex items-center gap-2.5 text-left focus:outline-none group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white shadow-md shadow-navy-900/20 group-hover:bg-accent transition-colors">
                <GraduationCap className="h-6 w-6 text-sky-400 group-hover:text-white transition-colors" />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-navy-900 dark:text-white flex items-center gap-1.5">
                  Campus<span className="text-accent">Connect</span>
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-slate-400 -mt-1 tracking-wide">
                  Your College, Your Community
                </span>
              </div>
            </button>

            {/* University Tag */}
            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-800 dark:bg-navy-900/60 dark:text-sky-300 border border-navy-100 dark:border-navy-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Fall Sem 2026
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-navy-900 text-white shadow-sm shadow-navy-900/25 dark:bg-accent dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-sky-300 dark:text-white' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
            </button>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm animate-pulse">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-in fade-in-50 slide-in-from-top-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 px-1 dark:border-slate-800">
                    <span className="font-semibold text-sm text-navy-900 dark:text-white">Campus Notifications</span>
                    <button 
                      onClick={markAllRead}
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      Mark all as read
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-72 overflow-y-auto mt-1">
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        onClick={() => {
                          setActiveTab('announcements');
                          setShowNotifications(false);
                        }}
                        className="cursor-pointer p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-2.5"
                      >
                        <div className={`mt-0.5 h-2 w-2 rounded-full flex-shrink-0 ${n.unread ? 'bg-accent' : 'bg-transparent'}`} />
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{n.title}</p>
                          <span className="text-[11px] text-slate-400">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                    <button 
                      onClick={() => {
                        setActiveTab('announcements');
                        setShowNotifications(false);
                      }}
                      className="text-xs font-semibold text-navy-900 dark:text-sky-400 hover:underline"
                    >
                      View All Announcements →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Student Profile Quick Pill */}
            <button
              onClick={() => setShowProfileModal(true)}
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 transition-colors focus:outline-none"
            >
              <img
                src={studentProfile.avatar}
                alt={studentProfile.name}
                className="h-7 w-7 rounded-full object-cover ring-2 ring-accent"
              />
              <div className="hidden md:block text-left">
                <span className="block text-xs font-bold leading-tight text-navy-900 dark:text-white">
                  {studentProfile.name}
                </span>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                  {studentProfile.rollNo}
                </span>
              </div>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 dark:border-slate-800 dark:bg-navy-950 shadow-xl">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2.5 rounded-xl p-3 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-navy-900 text-white dark:bg-accent'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
            
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={studentProfile.avatar} alt="Profile" className="h-8 w-8 rounded-full object-cover ring-2 ring-accent" />
                <div>
                  <p className="text-xs font-bold text-navy-900 dark:text-white">{studentProfile.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{studentProfile.program}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowProfileModal(true);
                  setMobileMenuOpen(false);
                }}
                className="text-xs font-semibold text-accent"
              >
                Profile
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Student Profile Quick Details Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <img
                src={studentProfile.avatar}
                alt={studentProfile.name}
                className="mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-sky-400/40 shadow-lg"
              />
              <h3 className="mt-3 text-lg font-bold text-navy-900 dark:text-white">{studentProfile.name}</h3>
              <p className="text-xs font-semibold text-accent">{studentProfile.program}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{studentProfile.college}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-medium text-slate-400">Roll Number</span>
                <p className="text-sm font-bold text-navy-900 dark:text-white">{studentProfile.rollNo}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-medium text-slate-400">Semester & Class</span>
                <p className="text-sm font-bold text-navy-900 dark:text-white">{studentProfile.semester} ({studentProfile.section})</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-medium text-slate-400">Cumulative GPA</span>
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{studentProfile.cgpa} / 10.0</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-medium text-slate-400">Overall Attendance</span>
                <p className="text-sm font-bold text-sky-600 dark:text-sky-400">{studentProfile.overallAttendance}%</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-sky-50 p-3 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/50 text-xs">
              <span className="font-semibold text-navy-900 dark:text-sky-300">Faculty Advisor: </span>
              <span className="text-slate-600 dark:text-slate-300">{studentProfile.advisor}</span>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowProfileModal(false)}
                className="w-full rounded-xl bg-navy-900 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-accent dark:hover:bg-accent-hover transition-colors shadow-sm"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
