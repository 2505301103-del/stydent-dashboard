import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  Plus, 
  HelpCircle, 
  ShieldAlert, 
  PhoneCall, 
  MapPin, 
  Search, 
  Sparkles, 
  Coffee, 
  Bus,
  CheckCircle2,
  X
} from 'lucide-react';

export default function CommunityHub({ 
  posts, 
  onUpvotePost, 
  onAddPost, 
  studentProfile 
}) {
  const [activeSubTab, setActiveSubTab] = useState('discussions'); // discussions | helplines | services
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTag, setNewTag] = useState('Academics');

  const emergencyContacts = [
    { title: "Campus Central Security", number: "+91 80 2845 0001", timing: "24x7 Available", location: "Main Gate Guard Post" },
    { title: "University Health Center & Ambulance", number: "+91 80 2845 0002", timing: "24x7 Emergency", location: "Block C Ground Floor" },
    { title: "Student Counseling & Mental Wellness", number: "+91 80 2845 0005", timing: "09:00 AM - 07:00 PM", location: "Peace Center 102" },
    { title: "Women's Safety & Anti-Harassment Cell", number: "+91 80 2845 0008", timing: "24x7 Toll Free", location: "Admin Wing Room 14" },
    { title: "Hostel Warden Office (Men's & Women's)", number: "+91 80 2845 0010", timing: "06:00 PM - 10:00 PM", location: "Hostel Complex Desk" },
  ];

  const busRoutes = [
    { route: "Route 1: City Metro Junction", departures: "07:30 AM, 08:15 AM, 05:15 PM, 06:00 PM", stops: "Indiranagar • MG Road • Campus" },
    { route: "Route 2: Tech Park & Electronic City", departures: "07:15 AM, 08:00 AM, 05:30 PM", stops: "Silk Board • HSR Layout • Campus" },
    { route: "Route 3: North Station & Hebbal", departures: "07:20 AM, 08:10 AM, 05:20 PM", stops: "Hebbal Flyover • Manyata • Campus" },
  ];

  const messMenuToday = [
    { meal: "Breakfast (07:30 - 09:30 AM)", items: "Masala Dosa, Idli Sambar, Boiled Eggs, Fresh Fruits & Filter Coffee" },
    { meal: "Lunch (12:30 - 02:30 PM)", items: "Paneer Butter Masala / Chicken Curry, Dal Tadka, Jeera Rice, Phulka, Curd & Salad" },
    { meal: "Snacks (04:30 - 05:30 PM)", items: "Veg Puff / Samosa, Banana Cake, Adrak Chai" },
    { meal: "Dinner (07:45 - 09:45 PM)", items: "Veg Biryani / Egg Curry, Malai Kofta, Raita, Roti & Gulab Jamun" }
  ];

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    onAddPost({
      id: `disc-${Date.now()}`,
      author: studentProfile.name,
      avatar: studentProfile.avatar,
      branch: `${studentProfile.program.split(' ')[0]} '${studentProfile.semester.slice(0, 3)}`,
      time: "Just now",
      title: newTitle,
      content: newContent,
      upvotes: 1,
      repliesCount: 0,
      tags: [newTag, "PeerTalk"]
    });

    setNewTitle('');
    setNewContent('');
    setShowNewPostModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display text-navy-900 dark:text-white">
            Student Community & Campus Life
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Peer discussions, hackathon team-ups, campus helplines, transport schedules, and mess menus.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
          <button
            onClick={() => setActiveSubTab('discussions')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'discussions'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Peer Lounge
          </button>

          <button
            onClick={() => setActiveSubTab('helplines')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'helplines'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Helplines
          </button>

          <button
            onClick={() => setActiveSubTab('services')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === 'services'
                ? 'bg-white text-navy-900 shadow-sm dark:bg-navy-900 dark:text-sky-300'
                : 'text-slate-600 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Bus className="h-3.5 w-3.5" />
            Campus Info
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: DISCUSSIONS */}
      {activeSubTab === 'discussions' && (
        <div className="space-y-5 animate-in fade-in-50">
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Student Conversations ({posts.length})
            </span>

            <button
              onClick={() => setShowNewPostModal(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
            >
              <Plus className="h-4 w-4" />
              Ask Question / Post
            </button>
          </div>

          <div className="space-y-4">
            {posts.map((post) => (
              <div 
                key={post.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img 
                      src={post.avatar} 
                      alt={post.author} 
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-navy-900 dark:text-white">{post.author}</h4>
                      <p className="text-xs text-slate-400">{post.branch} • {post.time}</p>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="rounded bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-navy-800 dark:bg-navy-800 dark:text-sky-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="text-base font-bold text-navy-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {post.content}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpvotePost(post.id)}
                      className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-1.5 font-bold text-slate-700 hover:bg-sky-50 hover:text-accent dark:bg-slate-800 dark:text-slate-300 transition-colors"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      {post.upvotes} Upvotes
                    </button>

                    <span className="flex items-center gap-1.5 text-slate-400">
                      <MessageSquare className="h-3.5 w-3.5" />
                      {post.repliesCount} Replies
                    </span>
                  </div>

                  <button 
                    onClick={() => alert(`Reply box opened for discussion "${post.title}"`)}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    Reply to Thread →
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* SUB-TAB 2: EMERGENCY HELPLINES */}
      {activeSubTab === 'helplines' && (
        <div className="space-y-4 animate-in fade-in-50">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 text-xs text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300 flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 flex-shrink-0 text-rose-600" />
            <span>
              <strong>Emergency Contacts:</strong> These numbers connect directly to our on-campus 24x7 control rooms and medical response squads.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyContacts.map((contact, i) => (
              <div 
                key={i}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-navy-900/50"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 dark:text-white">{contact.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{contact.location}</p>
                  </div>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {contact.timing}
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-navy-900 dark:text-sky-300">
                    {contact.number}
                  </span>
                  <a
                    href={`tel:${contact.number}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-accent dark:bg-accent dark:hover:bg-accent-hover transition-colors"
                  >
                    <PhoneCall className="h-3.5 w-3.5" /> Call Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: CAMPUS INFO & SERVICES */}
      {activeSubTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in-50">
          
          {/* Cafeteria Daily Menu */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                <Coffee className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900 dark:text-white">Central Mess Daily Menu</h3>
                <p className="text-xs text-slate-400">Nutritious meals prepared under FSSAI certified standards</p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {messMenuToday.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-accent">{m.meal}</span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">{m.items}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Shuttle Routes */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-navy-900/50">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-accent dark:bg-sky-950 dark:text-sky-400">
                <Bus className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900 dark:text-white">University Shuttle Bus Schedule</h3>
                <p className="text-xs text-slate-400">Free GPS-tracked shuttle buses for college students</p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {busRoutes.map((bus, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-navy-900 dark:text-white">{bus.route}</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                      On Time
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Stops: {bus.stops}</p>
                  <p className="text-[11px] font-semibold text-accent mt-1">Departures: {bus.departures}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* NEW POST MODAL */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-navy-900 relative">
            <button
              onClick={() => setShowNewPostModal(false)}
              className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold text-navy-900 dark:text-white">
              Create Discussion Post
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ask a question, find project teammates, or share campus tips with your peers.
            </p>

            <form onSubmit={handlePostSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic Title / Question
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Recommended books for Operating Systems & Threads?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category Tag
                </label>
                <select
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Academics">Academics & Courses</option>
                  <option value="Hackathon">Hackathon Teammates</option>
                  <option value="CampusLife">Campus Life</option>
                  <option value="LostAndFound">Lost & Found</option>
                  <option value="Placements">Internships & Placements</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Detailed Explanation
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Provide context, syllabus unit or question details..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="mt-5 flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors shadow-sm"
                >
                  Publish to Community
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
