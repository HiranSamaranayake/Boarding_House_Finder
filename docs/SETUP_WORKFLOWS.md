# Development Setup & 3 Supported Workflows

This repository supports **3 development workflows** using the exact same codebase and dependency lockfiles—zero code changes are needed between workflows.

| Workflow | How You Run It | Prerequisites on Laptop | DB Host Used |
| :--- | :--- | :--- | :--- |
| **1. Full Docker** | `docker compose --profile full up --build` | Docker only | `db:5432` |
| **2. Hybrid** *(Recommended)* | Docker DB + Backend (IDE Run or `mvnw`) + Frontend (`npm run dev`) | Docker + JDK 21 + Node 20 | `localhost:5432` |
| **3. Manual / No Docker** | Local Postgres + Backend (IDE Run or `mvnw`) + Frontend (`npm run dev`) | PostgreSQL 16 + JDK 21 + Node 20 | `localhost:5432` |

> **Where to run commands:**
> * `docker compose ...` $\rightarrow$ **`Boarding_House_Finder/`** (repo root)
> * `./mvnw ...` / `mvnw.cmd ...` $\rightarrow$ **`Boarding_House_Finder/backend/`**
> * `npm ...` $\rightarrow$ **`Boarding_House_Finder/frontend/`**

---

## One-Time Setup (All Workflows)

1. Clone the repository:
   ```bash
   git clone git@github.com:HiranSamaranayake/Boarding_House_Finder.git
   cd Boarding_House_Finder
   ```
2. From **`Boarding_House_Finder/`** (repo root), copy the environment template:
   ```bash
   cp .env.example .env      # Windows PowerShell: copy .env.example .env
   ```

---

> **Tip — Using Docker Desktop GUI (Workflows 1 & 2):**
> Make sure **Docker Desktop** is open before running Docker commands. You only need to run the `docker compose` command **the first time** to create the containers. After that, the `boarding_house_finder` stack appears in **Docker Desktop → Containers**, where you can click **Start (▶)**, **Stop (⏹)**, and view live logs directly from the GUI. Only return to the terminal when rebuilding after dependency changes (`--build`) or wiping the DB (`docker compose down -v`).

## Workflow 1: Full Docker Mode
Best for quick onboarding, demo day, or running without installing Java/Node locally.

* From **`Boarding_House_Finder/`** (repo root), start all containers (`db` + `adminer` + `backend` + `frontend`):
  ```bash
  docker compose --profile full up --build
  ```
* From **`Boarding_House_Finder/`**, stop all containers (or click **Stop (⏹)** in Docker Desktop):
  ```bash
  docker compose --profile full down
  ```
* **How it works:** `docker-compose.yml` injects `DB_HOST=db` into the `backend` container over Docker's internal network, and isolates `/app/node_modules`, `/root/.m2`, and `/app/target` in named Docker volumes so Windows and Linux binaries never clash.

---

## Workflow 2: Hybrid Mode (Recommended for Daily Coding)
Best for full-stack development—fast Vite hot-reload, native IntelliJ / VS Code breakpoints, separate clean logs for each server, and zero Windows/WSL2 file-sync lag.

1. **Start PostgreSQL + Adminer (DB Viewer)** in the background — from **`Boarding_House_Finder/`** (repo root):
   ```bash
   docker compose up -d
   ```
   *(Both `db` and `adminer` run detached in the background — no extra terminal needed.)*
2. **Start Spring Boot Backend** — use **either** method (both read your root `.env` automatically):
   * **Option A — IDE Run Button (Easiest):** Open `backend/src/main/java/com/boardingfinder/api/BoardingFinderApiApplication.java` in IntelliJ IDEA or VS Code, right-click `main()`, and click **Run** (or **Debug** for breakpoints).
   * **Option B — Terminal** (inside **`Boarding_House_Finder/backend/`**):
     ```bash
     mvnw.cmd spring-boot:run    # Windows PowerShell / CMD
     ./mvnw spring-boot:run      # Git Bash / Linux / macOS
     ```
3. **Start React Frontend** — inside **`Boarding_House_Finder/frontend/`**:
   ```bash
   npm run dev
   ```
4. **Stop PostgreSQL + Adminer** when finished — from **`Boarding_House_Finder/`** (or click **Stop (⏹)** in Docker Desktop):
   ```bash
   docker compose down
   ```

---

## Workflow 3: Manual / No-Docker Mode
Best if a laptop cannot run Docker Desktop.

1. Install **PostgreSQL 16** locally (which includes the **pgAdmin 4** desktop GUI for viewing tables) and create an empty database (e.g., `boarding_finder`), then update `DB_NAME`, `DB_USER`, and `DB_PASSWORD` in your root `.env` file to match your local PostgreSQL credentials. *(Spring Boot loads `.env` automatically.)*
2. **Start Spring Boot Backend** — use **either** method:
   * **Option A — IDE Run Button (Easiest):** Open `backend/src/main/java/com/boardingfinder/api/BoardingFinderApiApplication.java` in IntelliJ IDEA or VS Code, right-click `main()`, and click **Run** (or **Debug**).
   * **Option B — Terminal** (inside **`Boarding_House_Finder/backend/`**):
     ```bash
     mvnw.cmd spring-boot:run    # Windows PowerShell / CMD
     ./mvnw spring-boot:run      # Git Bash / Linux / macOS
     ```
3. **Start React Frontend** — inside **`Boarding_House_Finder/frontend/`**:
   ```bash
   npm run dev
   ```

---

## URLs (Identical in All 3 Workflows)

* **React Frontend:** `http://localhost:5173`
* **Spring Boot API:** `http://localhost:8080/api/v1`
* **Health Check:** `http://localhost:8080/api/v1/health`
* **PostgreSQL:** `localhost:5432`
* **Adminer (DB GUI — Workflows 1 & 2):** `http://localhost:8081` *(System: `PostgreSQL`, Server: `db`, Username: `boarding_user`, Password: `boarding_pass`, Database: `boarding_finder`)*

---

## Keeping Dependencies Identical (No "Works on My Machine")

* **Java / Maven:** Always use the Maven Wrapper (`./mvnw` / `mvnw.cmd` inside **`Boarding_House_Finder/backend/`**) or let your IDE sync `pom.xml`. Never rely on a global `mvn` version.
* **Node / React:** `frontend/package-lock.json` is committed to Git. After `git pull`, run `npm install` inside **`Boarding_House_Finder/frontend/`** (Hybrid/Manual) or `docker compose --profile full up --build` from **`Boarding_House_Finder/`** (Full Docker).
* **Automated Tests:** Run `./mvnw test` (`mvnw.cmd test` on Windows) inside **`Boarding_House_Finder/backend/`**—or click Run on tests in your IDE. Tests use **H2 in-memory** (`application-test.yml`), so they work identically across all 3 workflows and GitHub Actions CI without needing PostgreSQL running.
* **Port Conflicts:** Never run local PostgreSQL and Docker PostgreSQL on port `5432` at the same time. Pick one DB source or change `DB_PORT` in `.env`.
* **Line Endings:** `.gitattributes` automatically enforces `LF` for `mvnw` / `*.sh` and `CRLF` for `*.cmd`.
