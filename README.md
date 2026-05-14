# Decoupled Application Tracking System (ATS)

This is a modern, decoupled ATS built with **Laravel 11** and **React 18+**.

## Tech Stack
- **Backend**: Laravel 11 (REST API), PostgreSQL, Laravel Sanctum (Auth)
- **Frontend**: React (Vite), Tailwind CSS, Zustand (State Management)
- **Infrastructure**: Docker, AWS S3 (Resume Storage)

## Project Documentation
Detailed project lifecycle, architecture, and sprint plans can be found in [FPLC.md](./FPLC.md).

## Local Development Setup

### Prerequisites
- Docker & Docker Compose

### Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd <project-dir>
   ```

2. **Initialize the Environment**
   ```bash
   # Build and start the containers
   docker-compose up -d --build
   ```

3. **Backend Setup (Laravel)**
   ```bash
   docker-compose exec api composer install
   docker-compose exec api php artisan key:generate
   docker-compose exec api php artisan migrate
   ```

4. **Frontend Setup (React)**
   ```bash
   docker-compose exec client npm install
   ```

### Accessing the Application
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:8000/api](http://localhost:8000/api)

## Specialized Skill Sets

### Laravel Specialist Skills
- Advanced Eloquent & Service Container
- Robust Queue Processing (Redis/SQS)
- Test-Driven Development (Pest/PHPUnit)
- Granular Security (Policies/Gates)

### React Production Skills
- High-Performance Optimization (Code Splitting, Memoization)
- Scalable State Architecture (Zustand)
- Modern Tooling (Vite, TypeScript)
- E2E Testing (Playwright/Cypress)

Need help
Contact on whatsapp +91 9619984414
Saleh G
