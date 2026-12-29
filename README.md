# Compass Crew — AI Career Guidance Platform

An **AI-Powered Career Guidance & Smart Career Recommendation** web app built for **IT** and **ECE** engineering students by **Team Compass Crew** (*K. Srikavya | K. Navya | K. Parnitha | J. Varshini*).

Runs **100% in the browser** — no backend server, no database, and no API keys required!

---

## Features Included

### Core Platform
- **Home Landing Page (`/`)** — Team Compass Crew showcase, 4-step workflow, IT & ECE dual-domain tracks, and quick links to all modules.
- **Student Dashboard (`/dashboard`)** — Placement readiness score, Top 5 career match chart, priority skill gaps, and roadmap progress.
- **My Profile & Onboarding (`/onboarding`)** — Edit branch (IT/ECE), grades, skills (Beginner/Intermediate/Advanced), projects, certifications, interests, and aptitude.
- **Career Recommendations (`/career-recommendations`)** — Explainable 40/20/20/10/10 weighted fit scores across 22 IT & ECE roles.
- **Skill Gap Analyzer (`/skill-gap`)** — Recharts comparison chart of your current skills vs role benchmarks.
- **Learning Roadmap (`/learning-roadmap`)** — 5-stage personalized roadmap with interactive progress tracking.
- **Career Explorer (`/career-explorer`)** — Search, inspect, and compare up to 3 careers side-by-side.
- **Career Insights (`/career-insights`)** — Radar chart breakdown & top in-demand skills.
- **Career Assistant (`/assistant`)** — Simulated local AI career guidance chat.
- **Career Report (`/career-report`)** — Downloadable PDF career report generated in-browser with `jsPDF`.
- **Settings (`/settings`)** — Light/Dark theme toggle, JSON backup export/import, and demo reset.

### 6 Interactive Presentation Features (+ Live Demo!)
1. **Career Simulation (`/career-simulation`)** — Try real-world VLSI, Cloud, AI/ML, and Embedded/IoT micro-tasks.
2. **Voice-Based AI Mock Interview (`/mock-interview`)** *(LIVE DEMO)* — Reads questions aloud (`speechSynthesis`), listens via mic (`SpeechRecognition`) or typing, scores answers out of 10 with matched keywords and coaching tips.
3. **Resume Upload & Analyzer (`/resume-upload`)** — Upload a resume or load a sample IT/ECE resume to detect skills, compare against your target role, and sync skills to your profile in one click.
4. **Internship Alerts (`/internships`)** — IT & ECE openings ranked live by your profile skill match, with alert toggles and application tracking.
5. **Skill Badges (`/skill-badges`)** — Short 4-question verification quizzes across IT & ECE skills; pass (75%+) to earn verified badges.
6. **Ask a Mentor Board (`/mentor-board`)** — Senior/alumni Q&A board with topic filtering, upvotes, and posting your own questions.

---

## How to Run Locally (Beginner Friendly)

1. Open the project folder in terminal / PowerShell.
2. Install packages (first time only):
   ```powershell
   npm.cmd install
   ```
3. Start the app:
   ```powershell
   npm.cmd run dev
   ```
4. Open **http://localhost:3000** in Chrome or Edge (Chrome/Edge recommended for Voice Mock Interview microphone support!).

> **Tip:** On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution policy blocks `npm.ps1`.

---

## How to Push to GitHub (Zero Knowledge Guide)

The easiest way for beginners is **GitHub Desktop** (no terminal commands needed!):

1. Go to [https://github.com](https://github.com) and sign in (or create a free account).
2. Download **GitHub Desktop** from [https://desktop.github.com](https://desktop.github.com) and install it.
3. Open GitHub Desktop → sign in with your GitHub account.
4. Click **File → Add Local Repository...** → choose your `compass crew` folder on Desktop.
5. If it says *"This directory does not appear to be a Git repository"*, click **Create a repository**.
6. Click **Commit to main** (type a message like `Compass Crew complete app`).
7. Click **Publish repository** to upload it to GitHub!
8. Add your teammates (*Settings → Collaborators → Add people*) so all 4 team members can work together.

---

## Tech Stack
- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** + custom design tokens (`src/styles/tokens.css`)
- **Recharts**, **Framer Motion**, **Lucide Icons**, **jsPDF**
