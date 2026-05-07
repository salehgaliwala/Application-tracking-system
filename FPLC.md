# Decoupled Application Tracking System (ATS) - FPLC Document

This document outlines the Full Project Life Cycle for the Decoupled ATS built with Laravel 11 and React 18+.

## 1. Requirements & Discovery

### User Personas

| Persona | Goals | Pain Points |
| :--- | :--- | :--- |
| **Recruiter** | Efficiently manage job postings, screen candidates, and move them through the pipeline. | Manual status tracking, resume clutter, lack of collaboration. |
| **Hiring Manager** | Review top candidates, provide feedback on interviews, and make final hiring decisions. | Delayed communication, difficult to track interview history. |
| **Candidate** | Easy application process, clear status updates on their application. | "Black hole" application experience, complex forms. |

### User Story Map (MVP)

*   **Job Management:**
    *   As a Recruiter, I want to create a job posting so that candidates can apply.
    *   As a Hiring Manager, I want to review and approve job descriptions.
*   **Candidate Management:**
    *   As a Candidate, I want to upload my resume (PDF) so that I can apply for a job.
    *   As a Recruiter, I want to drag a candidate from "Applied" to "Interview" so that the team is notified and the pipeline progresses.
*   **Collaboration:**
    *   As a Hiring Manager, I want to add interview notes to a candidate's profile so that the hiring team can review my feedback.
    *   As an Admin, I want to see an audit log of candidate status changes to track process compliance.

---

## 2. Technical Architecture & Design

### System Diagram

```mermaid
graph TD
    subgraph "Frontend (React + Vite)"
        UI[React SPA]
        State[Zustand/RTK]
    end

    subgraph "Backend (Laravel 11)"
        API[REST API]
        Auth[Sanctum Auth]
        Service[Service Layer]
        Jobs[Job/Queue Processor]
    end

    subgraph "Storage & Database"
        DB[(PostgreSQL)]
        S3[AWS S3 - Resumes]
    end

    UI -- HTTPS/JSON --> API
    API -- Bearer Token --> Auth
    API -- Eloquent --> DB
    Service -- SDK --> S3
    Jobs -- Events --> UI
```

### Data Schema (ERD)

| Table | Columns | Description |
| :--- | :--- | :--- |
| **users** | id, name, email, password, role (Admin, Recruiter, HM) | System users. |
| **jobs** | id, title, description, location, status (Draft, Open, Closed), created_by | Job postings. |
| **candidates** | id, first_name, last_name, email, phone, resume_url | Candidate profiles. |
| **applications** | id, job_id, candidate_id, current_stage, status | Links candidates to jobs. |
| **stages** | id, name (Applied, Screen, Interview, Offer, Rejected) | Pipeline stages. |
| **audit_logs** | id, application_id, user_id, from_stage, to_stage, timestamp | Tracks status movements. |

### API Design (v1)

*   `GET /api/v1/jobs` - List all open jobs.
*   `POST /api/v1/jobs` - Create a new job (Recruiter/Admin).
*   `GET /api/v1/candidates` - Search and filter candidates.
*   `POST /api/v1/applications/{id}/move` - Update candidate stage in the Kanban board.
*   `POST /api/v1/apply` - Public endpoint for candidate resume submission.

---

## 3. Development Sprint Plan

### Sprint 1: Infrastructure & Authentication
*   **API:** Initialize Laravel 11, configure PostgreSQL, setup Laravel Sanctum.
*   **Client:** Initialize React with Vite and Tailwind CSS.
*   **Integration:** Configure CORS and shared authentication flow.

### Sprint 2: Core Job & Application Logic
*   **API:** CRUD for Jobs, Application submission endpoint.
*   **Client:** Job listing dashboard and public application form.
*   **Storage:** Integrate AWS S3 for resume uploads.

### Sprint 3: The Engine (Kanban & Parsing)
*   **Client:** Implement Drag-and-Drop Kanban board using `dnd-kit` or `react-beautiful-dnd`.
*   **Backend:** Logic for stage transitions and Audit Log generation.
*   **Logic:** Basic PDF text extraction for resume preview.

### Sprint 4: Automation & Communication
*   **Email:** Setup Laravel Mailables for interview notifications.
*   **Features:** Interview scheduling module with calendar integration.
*   **Cleanup:** Final UI/UX polish and mobile responsiveness.

---

## 4. Quality Assurance (QA) & Testing

*   **Backend Testing:** Use **Pest** for Feature tests on all API endpoints. Ensure 100% coverage on critical paths like Auth and Stage Transitions.
*   **Frontend Testing:** **Vitest** for component logic.
*   **End-to-End (E2E):** **Playwright** to simulate the full user journey: Candidate applying -> Recruiter moving them through Kanban -> Email notification received.

---

## 5. DevOps & Deployment

### CI/CD Pipeline (GitHub Actions)
1.  **Lint & Test:** Run PHPStan, Pest, and ESLint on every PR.
2.  **Build:** Build the React production assets.
3.  **Deploy API:** Deploy to Laravel Vapor (Serverless) or a VPS via Deployer.
4.  **Deploy Frontend:** Deploy Vite build to Vercel or Netlify for global CDN delivery.

### Monitoring
*   **Sentry:** Real-time error tracking for both React and Laravel.
*   **Laravel Pulse:** Monitor server health and slow queries.
*   **CloudWatch:** Centralized logs for the AWS ecosystem.
