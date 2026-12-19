# Development Setup & 3 Supported Workflows

This repository supports **3 development workflows** using the exact same codebase and dependency lockfiles—zero code changes are needed between workflows.

| Workflow | Start Command | Prerequisites on Laptop | DB Host Used |
| :--- | :--- | :--- | :--- |
| **1. Full Docker** | `npm run docker:up` (or `docker compose --profile full up --build`) | Docker only | `db:5432` |
| **2. Hybrid Automated** *(Recommended)* | `npm run dev` | Docker + JDK 21 + Node 20 | `localhost:5432` |
| **3. Manual / No Docker** | Local Postgres + `npm run backend:dev` + `npm run frontend:dev` | PostgreSQL 16 + JDK 21 + Node 20 | `localhost:5432` |

---

## One-Time Setup (All Workflows)

1. Clone the repository:
   ```bash
   git clone git@github.com:HiranSamaranayake/Boarding_House_Finder.git
   cd Boarding_House_Finder
   ```
2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

---

## Workflow 1: Full Docker Mode
Best for quick onboarding, demo day, or running without installing Java/Node locally.

* Start all containers (`db` + `backend` + `frontend`):
  ```bash
  docker compose --profile full up --build
  ```
* Stop all containers:
  ```bash
  docker compose --profile full down
  ```
* **Important:** Inside `docker-compose.yml`, `backend` receives `DB_HOST=db` over Docker's internal network, and container volumes isolate `/app/node_modules`, `/root/.m2`, and `/app/target` so Windows and Linux binaries never collide.

---

## Workflow 2: Hybrid Automated Mode (Recommended for Daily Coding)
Best for full-stack development on **Windows** and **Fedora Linux**—fast Vite hot-reload, native VS Code / IntelliJ breakpoints, and zero Windows/WSL2 file-sync lag.

* Start PostgreSQL in Docker + Spring Boot + React with one command:
  ```bash
  npm run dev
  ```
* Or start just PostgreSQL in Docker and run Spring Boot from your IDE:
  ```bash
  npm run db:up
  ```
* Stop PostgreSQL when finished:
  ```bash
  npm run db:down
  ```

---

## Workflow 3: Manual / No-Docker Mode
Best if a laptop cannot run Docker Desktop.

1. Install **PostgreSQL 16** locally and create an empty database & user matching `.env`:
   * Database: `boarding_finder`
   * User / Password: `boarding_user` / `boarding_pass` (or update `.env` to match your local credentials)
2. Terminal 1 — Start Spring Boot:
   ```bash
   npm run backend:dev
   ```
   *(Or run `BoardingFinderApiApplication` directly in IntelliJ / VS Code.)*
3. Terminal 2 — Start React:
   ```bash
   npm run frontend:dev
   ```

---

## URLs (Identical in All 3 Workflows)

* **React Frontend:** `http://localhost:5173`
* **Spring Boot API:** `http://localhost:8080/api/v1`
* **Health Check:** `http://localhost:8080/api/v1/health`
* **PostgreSQL:** `localhost:5432`

---

## Keeping Dependencies Identical (No "Works on My Machine")

* **Java / Maven:** Always use the Maven Wrapper (`./mvnw` on Linux/macOS, `mvnw.cmd` on Windows, or `npm run backend:dev` / `npm run backend:test`). Never rely on a global `mvn` version.
* **Node / React:** `frontend/package-lock.json` is committed to Git. After `git pull`, run `npm install` (Hybrid/Manual) or `docker compose --profile full up --build` (Full Docker).
* **Automated Tests:** Backend tests (`npm run backend:test`) use **H2 in-memory** (`application-test.yml`), so they work identically across all 3 workflows and GitHub Actions CI without needing PostgreSQL running.
* **Port Conflicts:** Never run local PostgreSQL and Docker PostgreSQL on port `5432` at the same time. Pick one DB source or change `DB_PORT` in `.env`.
* **Line Endings (Windows vs. Fedora):** `.gitattributes` automatically enforces `LF` for `mvnw` / `*.sh` and `CRLF` for `*.cmd`.
