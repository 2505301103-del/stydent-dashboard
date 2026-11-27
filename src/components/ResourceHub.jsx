import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Bookmark, 
  BookmarkCheck, 
  Star, 
  UploadCloud, 
  Eye, 
  CheckCircle2, 
  BookOpen, 
  Sparkles,
  Layers,
  GraduationCap,
  X
} from 'lucide-react';

export default function ResourceHub({ 
  resources, 
  onToggleBookmark, 
  onUploadResource,
  studentProfile 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [previewResource, setPreviewResource] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // New Upload Form State
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadSubject, setUploadSubject] = useState('Design & Analysis of Algorithms');
  const [uploadDept, setUploadDept] = useState('Computer Science');
  const [uploadSem, setUploadSem] = useState('Semester 5');
  const [uploadType, setUploadType] = useState('Lecture Notes');
  const [uploadDesc, setUploadDesc] = useState('');

  const departments = ['All', 'Computer Science', 'Electronics & Communication', 'Mechanical Engineering', 'All Branches'];
  const resourceTypes = ['All', 'Lecture Notes', 'PYQs', 'Cheat Sheet', 'Lab Manual', 'Formula Book'];

  const filteredResources = resources.filter(res => {
    const matchesDept = selectedDept === 'All' || res.department === selectedDept;
    const matchesType = selectedType === 'All' || res.type === selectedType;
    const matchesBookmarks = !bookmarkedOnly || res.isBookmarked;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.uploader.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesType && matchesBookmarks && matchesSearch;
  });

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!uploadTitle.trim()) return;

    onUploadResource({
      id: `res-${Date.now()}`,
      title: uploadTitle,
      subject: uploadSubject,
      department: uploadDept,
      semester: uploadSem,
      type: uploadType,
      uploader: `${studentProfile.name} (Student)`,
      downloads: 1,
      rating: 5.0,
      fileSize: "4.2 MB",
      pages: 18,
      isBookmarked: false,
      description: uploadDesc || "Student shared resource with handwritten verified solutions."
    });

    setUploadTitle('');
    setUploadDesc('');
    setShowUploadModal(false);
    alert("Resource uploaded successfully! Pending peer upvotes.");
  };

  const handleDownload = (res) => {
    alert(`Downloading "${res.title}" (${res.fileSize}). Saved to your device!`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-900 dark:text-white">
            Study Resource Vault
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Handwritten topper notes, previous year question papers (PYQs), lab manuals & cheat sheets.
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
        >
          <UploadCloud className="h-4 w-4" />
          Contribute Notes
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900/50 space-y-4">
        
        {/* Search input + Bookmarks toggle */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes, subjects, topics (e.g. Dynamic Programming, OSI, DBMS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-800 dark:bg-slate-800/60 dark:text-white"
            />
          </div>

          <button
            onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              bookmarkedOnly 
                ? 'bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-950 dark:text-amber-300' 
                : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarkedOnly ? 'fill-amber-500 text-amber-500' : ''}`} />
            Saved Only
          </button>
        </div>

        {/* Filter dropdowns & pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <span className="font-semibold text-slate-500 flex items-center gap-1">
            <Filter className="h-3 w-3" /> Filters:
          </span>

          {/* Department pills */}
          <div className="flex flex-wrap gap-1.5">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  selectedDept === dept
                    ? 'bg-navy-900 text-white dark:bg-accent'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Type filter */}
          <div className="ml-auto">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 focus:outline-none"
            >
              {resourceTypes.map((t) => (
                <option key={t} value={t}>{t === 'All' ? 'All Document Types' : t}</option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div 
            key={res.id}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm hover:border-accent hover:shadow-lg transition-all dark:border-slate-800 dark:bg-navy-900/50"
          >
            <div>
              {/* Top metadata tags */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`rounded px-2.5 py-0.5 text-[10px] font-bold ${
                  res.type === 'PYQs'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    : res.type === 'Cheat Sheet'
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                    : 'bg-sky-100 text-navy-900 dark:bg-navy-800 dark:text-sky-300'
                }`}>
                  {res.type}
                </span>

                <button
                  onClick={() => onToggleBookmark(res.id)}
                  className="rounded-lg p-1 text-slate-400 hover:text-amber-500 transition-colors"
                  title={res.isBookmarked ? "Remove bookmark" : "Save resource"}
                >
                  <Bookmark className={`h-4 w-4 ${res.isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                </button>
              </div>

              <span className="text-[11px] font-semibold text-accent">{res.subject}</span>

              <h3 className="mt-1 text-sm font-bold text-navy-900 dark:text-white leading-snug group-hover:text-accent transition-colors">
                {res.title}
              </h3>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {res.description}
              </p>

              {/* File Specs */}
              <div className="mt-3.5 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {res.rating}
                </span>
                <span>{res.pages} Pages</span>
                <span>{res.fileSize}</span>
                <span>{res.downloads} DLs</span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400 truncate max-w-[140px]">
                By {res.uploader}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPreviewResource(res)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 flex items-center gap-1"
                >
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>

                <button
                  onClick={() => handleDownload(res)}
                  className="rounded-lg bg-navy-900 px-3 py-1.5 font-semibold text-white hover:bg-accent dark:bg-accent dark:hover:bg-accent-hover flex items-center gap-1 shadow-sm"
                >
                  <Download className="h-3.5 w-3.5" /> PDF
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* NOTE PREVIEW MODAL */}
      {previewResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setPreviewResource(null)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-accent">
              <span>{previewResource.department}</span>
              <span>•</span>
              <span>{previewResource.semester}</span>
            </div>

            <h3 className="text-lg font-bold text-navy-900 dark:text-white mt-1">
              {previewResource.title}
            </h3>

            {/* Document simulated preview container */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60 max-h-80 overflow-y-auto space-y-4 text-xs text-slate-700 dark:text-slate-300">
              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                <h5 className="font-bold text-navy-900 dark:text-white mb-1">Executive Summary:</h5>
                <p>{previewResource.description}</p>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-navy-900 dark:text-white">Sample Outline & Key Topics Included:</h5>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  <li>Unit 1: Fundamentals, mathematical foundations and recurrence relations.</li>
                  <li>Unit 2: Dynamic Programming optimal substructure proofs and state equations.</li>
                  <li>Unit 3: Graph search algorithms (Dijkstra, Bellman-Ford, Kruskal's MST).</li>
                  <li>Unit 4: Solved university examination problems with marking schemes.</li>
                </ul>
              </div>

              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                <span>Verified by Academic Peer Council. Quality check score 98/100.</span>
              </div>
            </div>

            <div className="mt-5 flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs text-slate-400">
                <span>{previewResource.fileSize}</span> • <span>{previewResource.pages} Pages</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setPreviewResource(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    handleDownload(previewResource);
                    setPreviewResource(null);
                  }}
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="h-4 w-4" /> Download Complete File
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* UPLOAD CONTRIBUTION MODAL */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setShowUploadModal(false)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Contribute to Campus Study Vault
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Help your college peers by sharing handwritten lecture notes, solved PYQs or formula sheets.
            </p>

            <form onSubmit={handleUploadSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Resource Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unit 3 & 4 Handwritten Notes with Solved Numericals"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject Name
                  </label>
                  <input
                    type="text"
                    value={uploadSubject}
                    onChange={(e) => setUploadSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Resource Type
                  </label>
                  <select
                    value={uploadType}
                    onChange={(e) => setUploadType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Lecture Notes">Lecture Notes</option>
                    <option value="PYQs">Previous Year Questions (PYQs)</option>
                    <option value="Cheat Sheet">Cheat Sheet</option>
                    <option value="Lab Manual">Lab Manual</option>
                    <option value="Formula Book">Formula Book</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Department
                  </label>
                  <select
                    value={uploadDept}
                    onChange={(e) => setUploadDept(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electronics & Communication">Electronics & Comm.</option>
                    <option value="Mechanical Engineering">Mechanical Engg.</option>
                    <option value="All Branches">All Branches</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Semester
                  </label>
                  <select
                    value={uploadSem}
                    onChange={(e) => setUploadSem(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 5">Semester 5</option>
                    <option value="Semester 7">Semester 7</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Brief Summary / Description
                </label>
                <textarea
                  rows="2"
                  placeholder="Summary of formulas, key derivations or topics covered..."
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Upload Drop Zone Graphic */}
              <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center dark:border-slate-700 dark:bg-slate-800/40">
                <UploadCloud className="mx-auto h-8 w-8 text-accent" />
                <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Click to select or drag PDF file here
                </p>
                <p className="text-[10px] text-slate-400">PDF, EPUB or DOCX (Max 25MB)</p>
              </div>

              <div className="mt-5 flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors shadow-sm"
                >
                  Submit & Share
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
