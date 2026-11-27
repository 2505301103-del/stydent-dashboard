# CampusConnect – Your College, Your Community 🎓

A complete, modern, and professional college student web application built for students to seamlessly manage academic schedules, track assignments, calculate GPA, discover campus events, access study resources, and stay updated with verified university circulars.

---

## 🌟 Key Features

### 1. 📊 Central Student Dashboard
- **Live Welcome Banner**: Personalized greeting, academic scorecards (CGPA, Attendance, Pending Tasks, Events RSVP), and dynamic urgent circular alerts.
- **Today's Class Schedule**: Real-time lecture timeline with course codes, faculty names, room numbers, and "Happening Now" status indicators.
- **Priority Deliverables**: Quick-action task cards displaying upcoming assignments with countdown timers and instant completion toggles.
- **Official Notice Board**: Pinned university notices with downloadable gazettes and categorization.
- **Featured Campus Event**: Weekly highlight card with direct RSVP pass reservation.

### 2. 📚 Academic Management Hub
- **Interactive Timetable**: Day-wise timetable (Monday through Friday) covering lectures, laboratories, electives, and capstone mentorship.
- **Assignment Tracker**: Filter by *All*, *Pending*, *In Progress*, and *Submitted*. Features priority indicators (*High*, *Medium*, *Low*), mark-as-completed checkboxes, and an **Add New Assignment** modal.
- **Attendance Tracker & Smart Bunk Advisor**:
  - Visual color-coded progress bars for all courses.
  - Smart computation telling students exactly how many classes they can safely bunk while staying above 75%, or how many consecutive classes they must attend to recover.
  - Interactive "+ Present" and "+ Absent" simulator.
- **Semester SGPA / CGPA Calculator**: Live simulator with grade point selections (O, A+, A, B+, B, C) and course credit weightages.

### 3. 🎪 Campus Events & Student Clubs
- **Campus Events**: Filter by *Hackathons*, *Cultural Fests*, *Workshops*, *Sports*, and *Career Masterclasses*.
- **Digital Event Pass Modal**: Generates an official event ticket with attendee profile, venue details, and digital QR verification code with download capability.
- **Clubs & Societies Directory**: Explore campus chapters (ACM Student Chapter, Robotics & IoT, Literary Society, Aperture Photography) with one-click "Join Club" membership tracking.

### 4. 📂 Study Resource Vault
- **Academic Vault**: Curated lecture notes, previous 5 years solved university papers (PYQs), lab manuals, and revision cheat sheets.
- **Granular Filters**: Search by topic or filter by branch/department (*Computer Science*, *ECE*, *Mechanical*, *All Branches*) and document type.
- **Interactive Note Preview Modal**: View verified syllabus outlines, quality scores, and summaries before downloading.
- **Contribute Notes Modal**: Allows students to upload their handwritten notes, formula books, or solved assignments to support their peers.
- **Bookmark System**: Save important study materials for quick offline-ready revision.

### 5. 📢 Official University Circulars & Notices
- **Categorized Feed**: Filter notices across *Exams*, *Placements*, *Admin*, *Events*, and *General*.
- **Urgent & Pinned Badges**: Distinct visual treatment for high-priority administrative alerts.
- **Full Circular Reader Modal**: Formatted in official university gazette style with reference numbers, digital sign-off badges, and PDF attachment download button.

### 6. 💬 Student Community & Campus Life
- **Peer Lounge**: Interactive student Q&A and discussion board with upvoting and categorized tags (*#Academics*, *#HackSphere*, *#LostAndFound*).
- **Ask Question Modal**: Post queries or recruit hackathon teammates.
- **Emergency Helplines**: 24x7 one-touch access to Campus Security, Medical Ambulance, Counseling & Mental Wellness, and Anti-Harassment cell.
- **Campus Services**: Daily hostel cafeteria menu (Breakfast, Lunch, Snacks, Dinner) and university shuttle bus schedules with stops and timings.

---

## 🎨 Design System & Requirements

- **Color Palette**: University Navy Blue (`#0F2744`, `#1B4A76`), Crisp White (`#FFFFFF`), and Sky Accent Blue (`#0284C7`, `#38BDF8`, `#E0F2FE`).
- **Typography**: Inter & Poppins Google Fonts for a clean, professional, and accessible collegiate interface.
- **Dark & Light Mode**: Persistent theme toggle supporting both day study and night library sessions.
- **State Persistence**: All user changes (added assignments, marked attendance, bookmarked notes, club joins, and RSVPs) persist via `localStorage`.
- **Responsive**: Fully optimized for mobile screens, tablets, and desktop displays with responsive side navigation drawers.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```
