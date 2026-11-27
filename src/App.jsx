import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import Dashboard from './components/Dashboard';
import AcademicsHub from './components/AcademicsHub';
import EventsHub from './components/EventsHub';
import ResourceHub from './components/ResourceHub';
import AnnouncementsHub from './components/AnnouncementsHub';
import CommunityHub from './components/CommunityHub';
import Footer from './components/Footer';

import {
  initialStudentProfile,
  initialAnnouncements,
  initialTimetable,
  initialAssignments,
  initialAttendance,
  initialEvents,
  initialResources,
  initialClubs,
  initialDiscussionPosts
} from './data/mockData';
import { fetchFromAPI } from './api';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('cc_dark_mode') === 'true';
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState('dashboard');

  // Application data with localStorage persistence
  const [studentProfile, setStudentProfile] = useState(() => {
    const saved = localStorage.getItem('cc_student_profile');
    return saved ? JSON.parse(saved) : initialStudentProfile;
  });

  const [timetable] = useState(initialTimetable);

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('cc_assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('cc_attendance');
    return saved ? JSON.parse(saved) : initialAttendance;
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('cc_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [resources, setResources] = useState(() => {
    const saved = localStorage.getItem('cc_resources');
    return saved ? JSON.parse(saved) : initialResources;
  });

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('cc_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  const [clubs, setClubs] = useState(() => {
    const saved = localStorage.getItem('cc_clubs');
    return saved ? JSON.parse(saved) : initialClubs;
  });

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('cc_posts');
    return saved ? JSON.parse(saved) : initialDiscussionPosts;
  });

  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);

  // Sync dark mode class to HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('cc_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('cc_dark_mode', 'false');
    }
  }, [darkMode]);

  // Optionally fetch initial data from backend if connected
  useEffect(() => {
    async function syncBackendData() {
      const remoteProfile = await fetchFromAPI('/api/profile');
      if (remoteProfile) setStudentProfile(remoteProfile);

      const remoteAssignments = await fetchFromAPI('/api/assignments');
      if (remoteAssignments) setAssignments(remoteAssignments);

      const remoteAttendance = await fetchFromAPI('/api/attendance');
      if (remoteAttendance) setAttendance(remoteAttendance);

      const remoteEvents = await fetchFromAPI('/api/events');
      if (remoteEvents) setEvents(remoteEvents);

      const remoteAnnouncements = await fetchFromAPI('/api/announcements');
      if (remoteAnnouncements) setAnnouncements(remoteAnnouncements);
    }
    syncBackendData();
  }, []);

  // Persist assignments
  useEffect(() => {
    localStorage.setItem('cc_assignments', JSON.stringify(assignments));
  }, [assignments]);

  // Persist attendance
  useEffect(() => {
    localStorage.setItem('cc_attendance', JSON.stringify(attendance));
  }, [attendance]);

  // Persist events
  useEffect(() => {
    localStorage.setItem('cc_events', JSON.stringify(events));
  }, [events]);

  // Persist resources
  useEffect(() => {
    localStorage.setItem('cc_resources', JSON.stringify(resources));
  }, [resources]);

  // Persist clubs
  useEffect(() => {
    localStorage.setItem('cc_clubs', JSON.stringify(clubs));
  }, [clubs]);

  // Persist posts
  useEffect(() => {
    localStorage.setItem('cc_posts', JSON.stringify(posts));
  }, [posts]);

  // Handlers
  const handleToggleAssignment = (id) => {
    setAssignments(prev => prev.map(asg => {
      if (asg.id === id) {
        const nextStatus = asg.status === 'Submitted' ? 'Pending' : 'Submitted';
        return { ...asg, status: nextStatus };
      }
      return asg;
    }));
  };

  const handleAddAssignment = (newAsg) => {
    setAssignments(prev => [newAsg, ...prev]);
  };

  const handleUpdateAttendance = (code, attended) => {
    setAttendance(prev => prev.map(item => {
      if (item.code === code) {
        return {
          ...item,
          total: item.total + 1,
          attended: attended ? item.attended + 1 : item.attended
        };
      }
      return item;
    }));
  };

  const handleToggleRSVP = (eventId) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        const isRegistered = !evt.registered;
        return {
          ...evt,
          registered: isRegistered,
          attendeesCount: isRegistered ? evt.attendeesCount + 1 : evt.attendeesCount - 1
        };
      }
      return evt;
    }));
  };

  const handleToggleClubJoin = (clubId) => {
    setClubs(prev => prev.map(club => {
      if (club.id === clubId) {
        const isJoined = !club.joined;
        return {
          ...club,
          joined: isJoined,
          members: isJoined ? club.members + 1 : club.members - 1
        };
      }
      return club;
    }));
  };

  const handleToggleBookmark = (resId) => {
    setResources(prev => prev.map(res => {
      if (res.id === resId) {
        return { ...res, isBookmarked: !res.isBookmarked };
      }
      return res;
    }));
  };

  const handleUploadResource = (newRes) => {
    setResources(prev => [newRes, ...prev]);
  };

  const handleUpvotePost = (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, upvotes: p.upvotes + 1 };
      }
      return p;
    }));
  };

  const handleAddPost = (newPost) => {
    setPosts(prev => [newPost, ...prev]);
  };

  // Metrics
  const pendingAssignmentsCount = assignments.filter(a => a.status !== 'Submitted').length;
  const registeredEventsCount = events.filter(e => e.registered).length;
  const urgentAnnouncement = announcements.find(a => a.urgent);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 dark:bg-navy-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unreadNotifications={unreadNotifications}
        setUnreadNotifications={setUnreadNotifications}
        studentProfile={studentProfile}
      />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Hero Welcome Banner */}
        <HeroBanner
          studentProfile={studentProfile}
          setActiveTab={setActiveTab}
          pendingAssignmentsCount={pendingAssignmentsCount}
          urgentAnnouncement={urgentAnnouncement}
          registeredEventsCount={registeredEventsCount}
        />

        {/* View Switcher */}
        {activeTab === 'dashboard' && (
          <Dashboard
            timetable={timetable}
            assignments={assignments}
            announcements={announcements}
            events={events}
            resources={resources}
            setActiveTab={setActiveTab}
            onToggleAssignment={handleToggleAssignment}
            onOpenEventModal={(evt) => setSelectedEventForModal(evt)}
          />
        )}

        {activeTab === 'academics' && (
          <AcademicsHub
            timetable={timetable}
            assignments={assignments}
            attendance={attendance}
            onToggleAssignment={handleToggleAssignment}
            onAddAssignment={handleAddAssignment}
            onUpdateAttendance={handleUpdateAttendance}
          />
        )}

        {activeTab === 'events' && (
          <EventsHub
            events={events}
            clubs={clubs}
            onToggleRSVP={handleToggleRSVP}
            onToggleClubJoin={handleToggleClubJoin}
            studentProfile={studentProfile}
            selectedEventForModal={selectedEventForModal}
            setSelectedEventForModal={setSelectedEventForModal}
          />
        )}

        {activeTab === 'resources' && (
          <ResourceHub
            resources={resources}
            onToggleBookmark={handleToggleBookmark}
            onUploadResource={handleUploadResource}
            studentProfile={studentProfile}
          />
        )}

        {activeTab === 'announcements' && (
          <AnnouncementsHub
            announcements={announcements}
          />
        )}

        {activeTab === 'community' && (
          <CommunityHub
            posts={posts}
            onUpvotePost={handleUpvotePost}
            onAddPost={handleAddPost}
            studentProfile={studentProfile}
          />
        )}

      </main>

      {/* University Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
