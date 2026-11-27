import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Parse port from environment or command line argument (--port XXXX)
let portArg = null;
const portIdx = process.argv.indexOf('--port');
if (portIdx !== -1 && process.argv[portIdx + 1]) {
  portArg = parseInt(process.argv[portIdx + 1], 10);
}
const PORT = portArg || process.env.PORT || 10000;

// Enable CORS for Vercel frontend and local development
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// In-Memory Database (Initial Data)
let studentProfile = {
  name: "Alex Rivera",
  rollNo: "CS24B042",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
  program: "B.Tech Computer Science & Engineering",
  semester: "5th Semester",
  section: "Section B",
  cgpa: "8.84",
  overallAttendance: 88.5,
  creditsCompleted: 96,
  advisor: "Dr. Eleanor Vance (Dean Academics)",
  email: "alex.rivera@campus.edu",
  college: "Apex Institute of Science & Technology"
};

let announcements = [
  {
    id: "ann-1",
    title: "Mid-Semester Examination Schedule (Odd Sem 2026-27)",
    category: "Exams",
    date: "Nov 25, 2026",
    urgent: true,
    pinned: true,
    author: "Office of the Controller of Examinations",
    summary: "The mid-semester examinations for all B.Tech 3rd and 5th semester programs will commence from Dec 08, 2026. Hall tickets available for download starting Dec 01.",
    attachment: "Mid_Sem_TimeTable_Nov2026.pdf",
    readTime: "2 min read"
  },
  {
    id: "ann-2",
    title: "Microsoft & Atlassian On-Campus Placement Drive for 2027 Batch",
    category: "Placement",
    date: "Nov 24, 2026",
    urgent: true,
    pinned: true,
    author: "Corporate Relations & Placement Cell",
    summary: "Shortlisted candidates for SWE Intern and Graduate Engineer roles must report to Auditorium Hall 2 by 9:00 AM on Monday with updated resumes.",
    attachment: "Placement_Drive_Guidelines_2026.pdf",
    readTime: "3 min read"
  },
  {
    id: "ann-3",
    title: "Central Library Extended Reading Room Hours for Finals",
    category: "Admin",
    date: "Nov 22, 2026",
    urgent: false,
    pinned: false,
    author: "Chief University Librarian",
    summary: "The Central Library Digital Section and 2nd Floor Silent Reading Hall will remain open 24x7 throughout the exam preparation month until Dec 20.",
    attachment: "Library_Hours_Update.pdf",
    readTime: "1 min read"
  },
  {
    id: "ann-4",
    title: "Inter-College Annual Hackathon 'HackSphere 2026' Registrations Open",
    category: "Events",
    date: "Nov 20, 2026",
    urgent: false,
    pinned: false,
    author: "ACM & IEEE Student Branches",
    summary: "Registrations are now live with a prize pool of ₹1,50,000 across Web3, AI/ML, and Open Innovation tracks. Free food and swags for all finalists.",
    attachment: "HackSphere_Rulebook.pdf",
    readTime: "2 min read"
  }
];

let timetable = {
  Monday: [
    { time: "09:00 - 10:00 AM", code: "CS501", name: "Design & Analysis of Algorithms", room: "LT-204", professor: "Dr. K. Ramaswamy", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS502", name: "Database Management Systems", room: "LT-204", professor: "Prof. Sarah Jenkins", type: "Lecture" },
    { time: "11:15 - 01:15 PM", code: "CS505P", name: "Algorithms & Data Structures Lab", room: "Computing Lab 3", professor: "Dr. K. Ramaswamy & TAs", type: "Lab" },
    { time: "02:00 - 03:00 PM", code: "CS503", name: "Computer Networks & Protocols", room: "LT-108", professor: "Prof. Rajesh Mehta", type: "Lecture" },
    { time: "03:15 - 04:15 PM", code: "OE301", name: "Open Elective: Behavioral Economics", room: "Seminar Hall B", professor: "Dr. Maya Roy", type: "Elective" }
  ],
  Tuesday: [
    { time: "09:00 - 10:00 AM", code: "CS504", name: "Artificial Intelligence Foundations", room: "LT-204", professor: "Dr. Alok Verma", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS503", name: "Computer Networks & Protocols", room: "LT-108", professor: "Prof. Rajesh Mehta", type: "Lecture" },
    { time: "11:15 - 12:15 PM", code: "CS501", name: "Design & Analysis of Algorithms", room: "LT-204", professor: "Dr. K. Ramaswamy", type: "Lecture" },
    { time: "02:00 - 04:00 PM", code: "CS506P", name: "DBMS Query Optimization Lab", room: "Server Lab 1", professor: "Prof. Sarah Jenkins", type: "Lab" }
  ],
  Wednesday: [
    { time: "09:00 - 10:00 AM", code: "CS502", name: "Database Management Systems", room: "LT-204", professor: "Prof. Sarah Jenkins", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS504", name: "Artificial Intelligence Foundations", room: "LT-204", professor: "Dr. Alok Verma", type: "Lecture" },
    { time: "11:15 - 01:15 PM", code: "PROJ-1", name: "Capstone Project Mentorship", room: "Innovation Center", professor: "Faculty Mentor Panel", type: "Project" },
    { time: "02:00 - 03:00 PM", code: "CS507", name: "Software Engineering & Agile", room: "LT-204", professor: "Prof. Neha Gupta", type: "Lecture" }
  ],
  Thursday: [
    { time: "09:00 - 10:00 AM", code: "CS503", name: "Computer Networks & Protocols", room: "LT-108", professor: "Prof. Rajesh Mehta", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS501", name: "Design & Analysis of Algorithms", room: "LT-204", professor: "Dr. K. Ramaswamy", type: "Lecture" },
    { time: "11:15 - 01:15 PM", code: "CS508P", name: "Networks & Packet Sniffing Lab", room: "Cyber Lab", professor: "Prof. Rajesh Mehta", type: "Lab" }
  ],
  Friday: [
    { time: "09:00 - 10:00 AM", code: "CS502", name: "Database Management Systems", room: "LT-204", professor: "Prof. Sarah Jenkins", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS504", name: "Artificial Intelligence Foundations", room: "LT-204", professor: "Dr. Alok Verma", type: "Lecture" },
    { time: "11:15 - 12:15 PM", code: "CS507", name: "Software Engineering & Agile", room: "LT-204", professor: "Prof. Neha Gupta", type: "Lecture" }
  ]
};

let assignments = [
  {
    id: "asg-1",
    title: "Implement Dynamic Programming for 0/1 Knapsack & Bellman-Ford",
    course: "Design & Analysis of Algorithms",
    courseCode: "CS501",
    dueDate: "2026-11-29",
    priority: "High",
    status: "In Progress",
    totalMarks: 25,
    submissionType: "GitHub Repo + Report PDF"
  },
  {
    id: "asg-2",
    title: "SQL Schema Design & Normalization up to BCNF for E-Commerce",
    course: "Database Management Systems",
    courseCode: "CS502",
    dueDate: "2026-12-02",
    priority: "Medium",
    status: "Pending",
    totalMarks: 20,
    submissionType: "PostgreSQL DDL + ER Diagram"
  },
  {
    id: "asg-3",
    title: "Socket Programming: Multi-client Chat Server in C/Python",
    course: "Computer Networks & Protocols",
    courseCode: "CS503",
    dueDate: "2026-12-05",
    priority: "High",
    status: "Pending",
    totalMarks: 30,
    submissionType: "Zip Archive with Test Cases"
  }
];

let attendance = [
  { code: "CS501", name: "Design & Analysis of Algorithms", attended: 26, total: 29, target: 75 },
  { code: "CS502", name: "Database Management Systems", attended: 24, total: 28, target: 75 },
  { code: "CS503", name: "Computer Networks & Protocols", attended: 21, total: 27, target: 75 },
  { code: "CS504", name: "Artificial Intelligence Foundations", attended: 27, total: 30, target: 75 },
  { code: "CS507", name: "Software Engineering & Agile", attended: 22, total: 25, target: 75 }
];

let events = [
  {
    id: "evt-1",
    title: "HackSphere 2026: 36-Hour National Collegiate Hackathon",
    category: "Hackathon",
    organizer: "ACM Student Chapter & Google Developer Group",
    date: "Dec 12 - 14, 2026",
    time: "Starts 09:00 AM",
    venue: "Innovation Tech Hub, Ground Floor",
    description: "Build cutting-edge solutions across AI/ML, Cloud Infrastructure, and Social Impact. Industry mentors from top tech firms, hardware lab access, meals, and ₹1.5L prize pool.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80",
    registered: false,
    attendeesCount: 340,
    badge: "Flagship Event"
  },
  {
    id: "evt-2",
    title: "Sanskriti 2026: Annual Inter-College Cultural Extravaganza",
    category: "Cultural",
    organizer: "Student Cultural Council",
    date: "Dec 18 - 20, 2026",
    time: "04:00 PM - 10:00 PM Daily",
    venue: "Main University Amphitheatre & Sports Complex",
    description: "Battle of the Bands, Classical & Western Dance face-offs, Fashion runway, Standup comedy night, and celebrity DJ performance.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80",
    registered: true,
    attendeesCount: 1200,
    badge: "Trending"
  }
];

let resources = [
  {
    id: "res-1",
    title: "Complete Hand-written Notes on Dynamic Programming & Graphs",
    subject: "Design & Analysis of Algorithms",
    department: "Computer Science",
    semester: "Semester 5",
    type: "Lecture Notes",
    uploader: "Rahul Sharma (CR - CS)",
    downloads: 842,
    rating: 4.9,
    fileSize: "14.2 MB",
    pages: 68,
    isBookmarked: true,
    description: "Detailed step-by-step proofs for Bellman Ford, Floyd Warshall, Dijkstra, and DP memoization patterns with diagrams."
  },
  {
    id: "res-2",
    title: "DBMS End-Sem Previous 5 Years Solved Papers (2020-2025)",
    subject: "Database Management Systems",
    department: "Computer Science",
    semester: "Semester 5",
    type: "PYQs",
    uploader: "Academic Repository Cell",
    downloads: 1250,
    rating: 4.8,
    fileSize: "8.6 MB",
    pages: 45,
    isBookmarked: true,
    description: "Includes official answer keys, SQL query solutions, and B-Tree indexing calculation formulas."
  }
];

// --- ROUTES ---

// Health & API Overview
app.get('/api', (req, res) => {
  res.json({
    status: "online",
    service: "CampusConnect API",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: "healthy", uptime: process.uptime() });
});

// Profile
app.get('/api/profile', (req, res) => {
  res.json(studentProfile);
});

app.put('/api/profile', (req, res) => {
  studentProfile = { ...studentProfile, ...req.body };
  res.json(studentProfile);
});

// Timetable
app.get('/api/timetable', (req, res) => {
  res.json(timetable);
});

// Assignments
app.get('/api/assignments', (req, res) => {
  res.json(assignments);
});

app.post('/api/assignments', (req, res) => {
  const newAsg = {
    id: `asg-${Date.now()}`,
    status: 'Pending',
    totalMarks: 20,
    submissionType: 'Canvas / Google Classroom',
    ...req.body
  };
  assignments.unshift(newAsg);
  res.status(201).json(newAsg);
});

app.put('/api/assignments/:id/toggle', (req, res) => {
  const { id } = req.params;
  const item = assignments.find(a => a.id === id);
  if (!item) return res.status(404).json({ error: "Assignment not found" });
  item.status = item.status === 'Submitted' ? 'Pending' : 'Submitted';
  res.json(item);
});

// Attendance
app.get('/api/attendance', (req, res) => {
  res.json(attendance);
});

app.post('/api/attendance/:code', (req, res) => {
  const { code } = req.params;
  const { attended } = req.body;
  const item = attendance.find(a => a.code === code);
  if (!item) return res.status(404).json({ error: "Subject not found" });
  item.total += 1;
  if (attended) item.attended += 1;
  res.json(item);
});

// Events
app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events/:id/rsvp', (req, res) => {
  const { id } = req.params;
  const evt = events.find(e => e.id === id);
  if (!evt) return res.status(404).json({ error: "Event not found" });
  evt.registered = !evt.registered;
  evt.attendeesCount += evt.registered ? 1 : -1;
  res.json(evt);
});

// Resources
app.get('/api/resources', (req, res) => {
  res.json(resources);
});

app.post('/api/resources', (req, res) => {
  const newRes = {
    id: `res-${Date.now()}`,
    downloads: 1,
    rating: 5.0,
    fileSize: "4.2 MB",
    pages: 18,
    isBookmarked: false,
    ...req.body
  };
  resources.unshift(newRes);
  res.status(201).json(newRes);
});

// Announcements
app.get('/api/announcements', (req, res) => {
  res.json(announcements);
});

// Serve frontend static files from ../dist if present
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  // If dist does not exist (standalone API mode), root endpoint
  app.get('/', (req, res) => {
    res.json({
      status: "online",
      service: "CampusConnect Backend API",
      version: "1.0.0",
      timestamp: new Date().toISOString()
    });
  });
}

// Start listening
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 CampusConnect Server running on http://0.0.0.0:${PORT}`);
});
