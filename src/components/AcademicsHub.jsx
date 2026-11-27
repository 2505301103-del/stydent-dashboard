import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Circle, 
  Plus, 
  Calculator, 
  TrendingUp, 
  AlertCircle, 
  BookOpen, 
  UserCheck, 
  Filter,
  Check,
  X
} from 'lucide-react';

export default function AcademicsHub({ 
  timetable, 
  assignments, 
  attendance, 
  onToggleAssignment,
  onAddAssignment,
  onUpdateAttendance
}) {
  const [activeSubTab, setActiveSubTab] = useState('timetable'); // timetable | assignments | attendance | gpa
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [assignmentFilter, setAssignmentFilter] = useState('All'); // All | Pending | In Progress | Submitted
  const [showAddModal, setShowAddModal] = useState(false);

  // New assignment form state
  const [newTitle, setNewTitle] = useState('');
  const [newCourse, setNewCourse] = useState('Design & Analysis of Algorithms');
  const [newCourseCode, setNewCourseCode] = useState('CS501');
  const [newDueDate, setNewDueDate] = useState('');
  const [newPriority, setNewPriority] = useState('High');
  const [newMarks, setNewMarks] = useState(20);

  // SGPA Calculator State
  const [coursesGrade, setCoursesGrade] = useState([
    { name: "Design & Analysis of Algorithms", credits: 4, gradePoint: 9 },
    { name: "Database Management Systems", credits: 4, gradePoint: 9 },
    { name: "Computer Networks & Protocols", credits: 3, gradePoint: 8 },
    { name: "Artificial Intelligence Foundations", credits: 3, gradePoint: 10 },
    { name: "Software Engineering & Agile", credits: 3, gradePoint: 9 },
    { name: "Algorithms & DS Lab", credits: 2, gradePoint: 10 },
    { name: "DBMS Query Lab", credits: 2, gradePoint: 9 },
  ]);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const filteredAssignments = assignments.filter(item => {
    if (assignmentFilter === 'All') return true;
    return item.status === assignmentFilter;
  });

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddAssignment({
      id: `asg-${Date.now()}`,
      title: newTitle,
      course: newCourse,
      courseCode: newCourseCode,
      dueDate: newDueDate || '2026-12-10',
      priority: newPriority,
      status: 'Pending',
      totalMarks: Number(newMarks) || 20,
      submissionType: 'Canvas / Google Classroom'
    });

    setNewTitle('');
    setShowAddModal(false);
  };

  // SGPA calculation
  const totalCredits = coursesGrade.reduce((acc, curr) => acc + curr.credits, 0);
  const totalPoints = coursesGrade.reduce((acc, curr) => acc + (curr.credits * curr.gradePoint), 0);
  const calculatedSGPA = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

  return (
    <div className="space-y-6">
      
      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-900 dark:text-white">
            Academic Management Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Timetable scheduling, coursework deliverables, smart attendance tracker, and GPA simulator.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
          <button
            onClick={() => setActiveSubTab('timetable')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'timetable'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            Timetable
          </button>

          <button
            onClick={() => setActiveSubTab('assignments')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'assignments'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Assignments
          </button>

          <button
            onClick={() => setActiveSubTab('attendance')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'attendance'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Attendance
          </button>

          <button
            onClick={() => setActiveSubTab('gpa')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'gpa'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            GPA Calc
          </button>
        </div>
      </div>

      {/* TAB 1: TIMETABLE */}
      {activeSubTab === 'timetable' && (
        <div className="space-y-5 animate-in fade-in-50">
          
          {/* Day selection pill tabs */}
          <div className="flex flex-wrap gap-2">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  selectedDay === day
                    ? 'bg-navy-900 text-white shadow-md shadow-navy-900/20 dark:bg-accent dark:text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Timetable Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(timetable[selectedDay] || []).map((session, index) => (
              <div 
                key={index}
                className="group relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:border-accent hover:shadow-md transition-all dark:border-slate-800 dark:bg-navy-900/50"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                    session.type === 'Lab' 
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                      : session.type === 'Elective'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : session.type === 'Project'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-sky-100 text-navy-900 dark:bg-navy-800 dark:text-sky-300'
                  }`}>
                    {session.code} • {session.type}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    {session.time}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-navy-900 dark:text-white leading-snug">
                  {session.name}
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Instructor: <span className="text-slate-700 dark:text-slate-300">{session.professor}</span>
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-rose-500" />
                    {session.room}
                  </span>
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Active Curriculum
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 dark:border-sky-950 dark:bg-sky-950/20 text-xs text-sky-800 dark:text-sky-300 flex items-center gap-3">
            <AlertCircle className="h-4 w-4 flex-shrink-0 text-accent" />
            <span>
              <strong>Note:</strong> Timetable adjustments during lab examination weeks will be notified via the official notice board.
            </span>
          </div>

        </div>
      )}

      {/* TAB 2: ASSIGNMENT TRACKER */}
      {activeSubTab === 'assignments' && (
        <div className="space-y-5 animate-in fade-in-50">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Filter pills */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Pending', 'In Progress', 'Submitted'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setAssignmentFilter(filter)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                    assignmentFilter === filter
                      ? 'bg-navy-900 text-white dark:bg-accent dark:text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add Assignment
            </button>
          </div>

          {/* Assignments list */}
          <div className="space-y-3">
            {filteredAssignments.map((asg) => {
              const isDone = asg.status === 'Submitted';
              return (
                <div 
                  key={asg.id}
                  className={`rounded-2xl border p-4.5 transition-all ${
                    isDone 
                      ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                      : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-navy-900/50 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    
                    {/* Toggle Checkbox */}
                    <button
                      onClick={() => onToggleAssignment(asg.id)}
                      className={`mt-1 flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                        isDone 
                          ? 'border-emerald-500 bg-emerald-500 text-white' 
                          : 'border-slate-300 bg-white text-transparent hover:border-accent dark:border-slate-700 dark:bg-slate-800'
                      }`}
                      title={isDone ? "Mark as pending" : "Mark as submitted"}
                    >
                      <Check className="h-4 w-4 stroke-[3]" />
                    </button>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="rounded bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-navy-900 dark:bg-navy-800 dark:text-sky-300">
                          {asg.courseCode} • {asg.course}
                        </span>
                        
                        <span className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          asg.priority === 'High' 
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : asg.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}>
                          {asg.priority} Priority
                        </span>

                        <span className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                          isDone 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                        }`}>
                          {asg.status}
                        </span>
                      </div>

                      <h4 className={`text-sm sm:text-base font-bold ${isDone ? 'line-through text-slate-400 dark:text-slate-500' : 'text-navy-900 dark:text-white'}`}>
                        {asg.title}
                      </h4>

                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-rose-500" />
                          Due: <strong className="text-slate-700 dark:text-slate-200">{asg.dueDate}</strong>
                        </span>
                        <span>•</span>
                        <span>Weightage: <strong>{asg.totalMarks} Points</strong></span>
                        <span>•</span>
                        <span>Format: <strong>{asg.submissionType}</strong></span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 3: ATTENDANCE TRACKER & BUNK CALCULATOR */}
      {activeSubTab === 'attendance' && (
        <div className="space-y-6 animate-in fade-in-50">
          
          {/* Smart Attendance Insights Header */}
          <div className="rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-50 to-white p-5 dark:border-slate-800 dark:from-navy-900/60 dark:to-navy-950">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  University Attendance Rule
                </span>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white mt-0.5">
                  Minimum 75% Mandatory for End-Semester Exam Eligibility
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Keep track of subject-wise attendance and simulate permissible leaves with our instant Bunk Advisor.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-center rounded-xl bg-white p-3 shadow-sm border border-slate-200/60 dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Current Aggregate</span>
                  <div className="text-2xl font-black text-navy-900 dark:text-sky-300">88.5%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject Attendance Breakdown Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {attendance.map((sub) => {
              const pct = ((sub.attended / sub.total) * 100).toFixed(1);
              const numPct = parseFloat(pct);
              const isSafe = numPct >= 75;

              // Bunk calculation
              // Max total classes such that attended / (total + x) >= 0.75
              // attended >= 0.75*(total + x) => x <= (attended / 0.75) - total
              let safeBunks = Math.floor((sub.attended / 0.75) - sub.total);
              if (safeBunks < 0) safeBunks = 0;

              // Recovery calculation if < 75%:
              // (attended + y) / (total + y) >= 0.75 => attended + y >= 0.75*total + 0.75*y
              // 0.25*y >= 0.75*total - attended => y >= (0.75*total - attended) / 0.25
              const classesNeeded = !isSafe ? Math.ceil((0.75 * sub.total - sub.attended) / 0.25) : 0;

              return (
                <div 
                  key={sub.code}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-accent">{sub.code}</span>
                      <h4 className="text-sm font-bold text-navy-900 dark:text-white leading-tight mt-0.5">
                        {sub.name}
                      </h4>
                    </div>
                    <div className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      isSafe 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}>
                      {pct}%
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                      <span>{sub.attended} of {sub.total} classes attended</span>
                      <span>Target: {sub.target}%</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          numPct >= 80 ? 'bg-emerald-500' : numPct >= 75 ? 'bg-sky-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${Math.min(numPct, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Smart Bunk Advisor Pill */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    {isSafe ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Safe: Can bunk {safeBunks} more classes
                      </span>
                    ) : (
                      <span className="text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        Shortage! Must attend next {classesNeeded} classes
                      </span>
                    )}

                    {/* Quick test buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onUpdateAttendance(sub.code, true)}
                        className="rounded px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 hover:bg-emerald-100 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-300"
                        title="Simulate class attended"
                      >
                        + Present
                      </button>
                      <button
                        onClick={() => onUpdateAttendance(sub.code, false)}
                        className="rounded px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 hover:bg-rose-100 hover:text-rose-700 dark:bg-slate-800 dark:text-slate-300"
                        title="Simulate missed class"
                      >
                        + Absent
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 4: SGPA / CGPA CALCULATOR */}
      {activeSubTab === 'gpa' && (
        <div className="space-y-6 animate-in fade-in-50">
          
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Semester 5 SGPA Predictor
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select your expected letter grades for each theory & laboratory course.
                </p>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-navy-950 to-navy-900 p-4 text-white text-center sm:min-w-44 shadow-lg shadow-navy-950/20">
                <span className="text-[11px] font-semibold text-sky-300 uppercase tracking-wider">Projected SGPA</span>
                <div className="text-3xl font-black mt-0.5 text-white">{calculatedSGPA}</div>
                <span className="text-[10px] text-slate-300">Total Credits: {totalCredits}</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {coursesGrade.map((course, idx) => (
                <div 
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800"
                >
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 dark:text-white">{course.name}</h4>
                    <span className="text-xs text-slate-400">Credits: {course.credits}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Expected Grade:</label>
                    <select
                      value={course.gradePoint}
                      onChange={(e) => {
                        const newPts = Number(e.target.value);
                        setCoursesGrade(prev => {
                          const updated = [...prev];
                          updated[idx].gradePoint = newPts;
                          return updated;
                        });
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-navy-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value={10}>O (Outstanding - 10)</option>
                      <option value={9}>A+ (Excellent - 9)</option>
                      <option value={8}>A (Very Good - 8)</option>
                      <option value={7}>B+ (Good - 7)</option>
                      <option value={6}>B (Above Average - 6)</option>
                      <option value={5}>C (Pass - 5)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* ADD ASSIGNMENT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Track New Assignment
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Keep your collegiate deliverables organized before submission deadlines.
            </p>

            <form onSubmit={handleCreateAssignment} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Assignment Title / Topic
                </label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Implement B-Tree Indexing in C++"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Course Code
                  </label>
                  <input 
                    type="text"
                    value={newCourseCode}
                    onChange={(e) => setNewCourseCode(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Due Date
                  </label>
                  <input 
                    type="date"
                    required
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Priority
                  </label>
                  <select 
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Marks / Points
                  </label>
                  <input 
                    type="number"
                    value={newMarks}
                    onChange={(e) => setNewMarks(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors shadow-sm"
                >
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
