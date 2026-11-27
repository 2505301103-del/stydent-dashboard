export const initialStudentProfile = {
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

export const initialAnnouncements = [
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
  },
  {
    id: "ann-5",
    title: "Campus Wi-Fi Maintenance & Bandwidth Upgrade",
    category: "General",
    date: "Nov 18, 2026",
    urgent: false,
    pinned: false,
    author: "IT Infrastructure Center",
    summary: "Scheduled upgrade of campus edge switches and core APs this Saturday from 2:00 AM to 5:00 AM. Student hostel network may experience brief intermittency.",
    attachment: null,
    readTime: "1 min read"
  }
];

export const initialTimetable = {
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
    { time: "11:15 - 01:15 PM", code: "CS508P", name: "Networks & Packet Sniffing Lab", room: "Cyber Lab", professor: "Prof. Rajesh Mehta", type: "Lab" },
    { time: "02:00 - 03:00 PM", code: "CS507", name: "Software Engineering & Agile", room: "LT-204", professor: "Prof. Neha Gupta", type: "Lecture" },
    { time: "03:15 - 04:30 PM", code: "CLUB", name: "Student Club Hour / Mentorship", room: "Student Activity Center", professor: "Self-driven", type: "Activity" }
  ],
  Friday: [
    { time: "09:00 - 10:00 AM", code: "CS502", name: "Database Management Systems", room: "LT-204", professor: "Prof. Sarah Jenkins", type: "Lecture" },
    { time: "10:00 - 11:00 AM", code: "CS504", name: "Artificial Intelligence Foundations", room: "LT-204", professor: "Dr. Alok Verma", type: "Lecture" },
    { time: "11:15 - 12:15 PM", code: "CS507", name: "Software Engineering & Agile", room: "LT-204", professor: "Prof. Neha Gupta", type: "Lecture" },
    { time: "02:00 - 04:00 PM", code: "SEM", name: "Guest Lecture / Industry Connect", room: "Main Auditorium", professor: "Industry Speakers", type: "Seminar" }
  ]
};

export const initialAssignments = [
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
  },
  {
    id: "asg-4",
    title: "Mini-Project: Agile Sprint Planning & Jira Board Setup",
    course: "Software Engineering & Agile",
    courseCode: "CS507",
    dueDate: "2026-11-20",
    priority: "Low",
    status: "Submitted",
    totalMarks: 15,
    submissionType: "Jira Export + Screen Recording"
  },
  {
    id: "asg-5",
    title: "Behavioral Economics Term Paper: Choice Architecture",
    course: "Open Elective: Behavioral Economics",
    courseCode: "OE301",
    dueDate: "2026-11-15",
    priority: "Medium",
    status: "Submitted",
    totalMarks: 20,
    submissionType: "Docx / PDF (2000 words)"
  }
];

export const initialAttendance = [
  { code: "CS501", name: "Design & Analysis of Algorithms", attended: 26, total: 29, target: 75 },
  { code: "CS502", name: "Database Management Systems", attended: 24, total: 28, target: 75 },
  { code: "CS503", name: "Computer Networks & Protocols", attended: 21, total: 27, target: 75 },
  { code: "CS504", name: "Artificial Intelligence Foundations", attended: 27, total: 30, target: 75 },
  { code: "CS507", name: "Software Engineering & Agile", attended: 22, total: 25, target: 75 },
  { code: "CS505P", name: "Algorithms & DS Lab", attended: 12, total: 12, target: 75 },
  { code: "CS506P", name: "DBMS Lab", attended: 11, total: 12, target: 75 }
];

export const initialEvents = [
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
  },
  {
    id: "evt-3",
    title: "Hands-on Workshop: Deep Learning with PyTorch & Transformers",
    category: "Workshop",
    organizer: "Center for AI & Data Sciences",
    date: "Dec 03, 2026",
    time: "02:00 PM - 06:00 PM",
    venue: "Virtual + CS Seminar Hall A",
    description: "Learn to fine-tune open-source LLMs on specialized domain datasets. Certificates signed by NVIDIA DLI certified instructors.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
    registered: false,
    attendeesCount: 145,
    badge: "Certified"
  },
  {
    id: "evt-4",
    title: "Annual Inter-Branch Cricket & Football Championship",
    category: "Sports",
    organizer: "Department of Physical Education & Sports",
    date: "Dec 05 - 10, 2026",
    time: "03:30 PM Onwards",
    venue: "North Campus Sports Arena",
    description: "Cheer for your department team in the annual floodlit tournament. Trophies for Best Batsman, Golden Boot, and Fair Play award.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=700&q=80",
    registered: false,
    attendeesCount: 520,
    badge: "Outdoor"
  },
  {
    id: "evt-5",
    title: "Career & Resume Masterclass: Cracking FAANG Coding Rounds",
    category: "Career",
    organizer: "Alumni Network & Career Advisory",
    date: "Nov 30, 2026",
    time: "06:00 PM - 08:00 PM",
    venue: "Online Webinar (Google Meet)",
    description: "Insights from campus alumni currently working at Google, Amazon, and Uber. Live resume roasts and mock interview breakdowns.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80",
    registered: true,
    attendeesCount: 290,
    badge: "Alumni Connect"
  }
];

export const initialResources = [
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
  },
  {
    id: "res-3",
    title: "Computer Networks OSI & TCP/IP Cheat Sheet + Subnetting Guide",
    subject: "Computer Networks & Protocols",
    department: "Computer Science",
    semester: "Semester 5",
    type: "Cheat Sheet",
    uploader: "Prof. Rajesh Mehta",
    downloads: 910,
    rating: 4.7,
    fileSize: "3.1 MB",
    pages: 12,
    isBookmarked: false,
    description: "Quick revision formula sheet for IP addressing, CIDR subnetting, headers breakdown, and flow control algorithms."
  },
  {
    id: "res-4",
    title: "Digital Signal Processing Lab Manual & MATLAB Code",
    subject: "Digital Signal Processing",
    department: "Electronics & Communication",
    semester: "Semester 5",
    type: "Lab Manual",
    uploader: "ECE Study Circle",
    downloads: 430,
    rating: 4.6,
    fileSize: "6.8 MB",
    pages: 38,
    isBookmarked: false,
    description: "Verified MATLAB scripts for FFT, IIR Butterworth filter design, and sampling theorem verifications."
  },
  {
    id: "res-5",
    title: "Thermodynamics & Heat Transfer Formula Handbook",
    subject: "Applied Thermodynamics",
    department: "Mechanical Engineering",
    semester: "Semester 4",
    type: "Formula Book",
    uploader: "Vikram Patil",
    downloads: 620,
    rating: 4.8,
    fileSize: "5.4 MB",
    pages: 28,
    isBookmarked: false,
    description: "All Carnot cycles, Rankine efficiencies, Mollier diagrams, and heat conduction equations in one concise booklet."
  },
  {
    id: "res-6",
    title: "Engineering Mathematics III: Laplace & Fourier Transforms",
    subject: "Engineering Mathematics",
    department: "All Branches",
    semester: "Semester 3",
    type: "Lecture Notes",
    uploader: "Prof. S. Chatterjee",
    downloads: 2180,
    rating: 5.0,
    fileSize: "18.5 MB",
    pages: 94,
    isBookmarked: false,
    description: "Gold standard reference material for university exams. 150+ solved step-by-step calculus problems."
  }
];

export const initialClubs = [
  {
    id: "club-1",
    name: "ACM Student Chapter",
    category: "Technical",
    members: 240,
    leads: "Arjun Sen & Tanya Roy",
    tagline: "Coding, Algorithmic Thinking, & Open Source",
    description: "The primary coding community on campus. We organize weekly algorithmic contests, bootcamps, and hackathons.",
    badge: "Best Student Chapter 2025",
    joined: true
  },
  {
    id: "club-2",
    name: "Robotics & IoT Club",
    category: "Hardware & Tech",
    members: 160,
    leads: "Pranav M. & Diya K.",
    tagline: "Building Autonomous Rovers, Drones & Droids",
    description: "Hands-on maker lab with 3D printers, microcontrollers, ROS2 setups, and competitive combat robotics teams.",
    badge: "National Champions",
    joined: false
  },
  {
    id: "club-3",
    name: "Literary & Debating Society",
    category: "Cultural & Arts",
    members: 130,
    leads: "Ananya Deshmukh",
    tagline: "Voice, Eloquence, & Model United Nations",
    description: "Hosts the annual Parliamentary Debate, creative writing workshops, and campus podcast discussions.",
    badge: "Active",
    joined: false
  },
  {
    id: "club-4",
    name: "Aperture Photography Guild",
    category: "Creative Media",
    members: 180,
    leads: "Sameer Khan",
    tagline: "Visual Storytelling, Cinematography, & Editing",
    description: "Official media team documenting all major campus fests, sports events, and conducting photo-walks.",
    badge: "Creative",
    joined: true
  }
];

export const initialDiscussionPosts = [
  {
    id: "disc-1",
    author: "Kavya Sharma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    branch: "CSE '27",
    time: "2 hours ago",
    title: "Any recommendations for best YouTube playlists for Computer Networks?",
    content: "Our mid-sem has heavy weightage on CIDR subnetting and TCP sliding window protocol. What references or playlists helped you score high?",
    upvotes: 18,
    repliesCount: 6,
    tags: ["Academics", "CS503", "ExamPrep"]
  },
  {
    id: "disc-2",
    author: "Rohan Varma",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    branch: "ECE '26",
    time: "5 hours ago",
    title: "Looking for 2 teammates for HackSphere 2026 (Full-stack / ML)",
    content: "We have an experienced backend & smart contract developer. Looking for a React UI developer or someone good with NLP/RAG models. DM or drop a comment!",
    upvotes: 24,
    repliesCount: 11,
    tags: ["HackSphere", "Teammates", "Tech"]
  },
  {
    id: "disc-3",
    author: "Campus Lost & Found Desk",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    branch: "Admin Desk",
    time: "Yesterday",
    title: "Found: Navy Blue Boat Airdopes case in LT-204",
    content: "Found on the third bench after the 11 AM DBMS lecture on Wednesday. Please collect from the Student Affairs desk with proof.",
    upvotes: 14,
    repliesCount: 3,
    tags: ["LostAndFound", "CampusLife"]
  }
];
