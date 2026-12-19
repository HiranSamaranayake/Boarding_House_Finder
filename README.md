# Boarding House Finder

A full-stack web application for finding and managing boarding houses, built with **Spring Boot 4 (Java 21 + Maven)**, **PostgreSQL 16 (JPA/Hibernate)**, and **React (Vite)**.

## Repository Layout

```text
Boarding_House_Finder/
├── backend/            # Spring Boot 4 REST API (Package-by-Layer, plain Java)
├── frontend/           # React + Vite frontend
├── docs/               # Architecture, setup workflows, DB & Git guides
├── docker-compose.yml  # PostgreSQL 16 + Adminer (default) & full-stack profile (--profile full)
└── .env.example        # Environment variable template
```

## Quick Start

1. From `Boarding_House_Finder/` (repo root), copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env      # Windows PowerShell: copy .env.example .env
   ```
2. Choose one of the **3 supported development workflows** in [docs/SETUP_WORKFLOWS.md](docs/SETUP_WORKFLOWS.md):
   * **Workflow 1 (Full Docker):** `docker compose --profile full up --build` (from `Boarding_House_Finder/`)
   * **Workflow 2 (Hybrid — Recommended):** `docker compose up -d` (starts PostgreSQL + Adminer from `Boarding_House_Finder/`), then run Spring Boot from `backend/` (or IDE **Run** button) and React from `frontend/` (`npm run dev`)
   * **Workflow 3 (Manual / No Docker):** Local PostgreSQL 16 + Spring Boot (`backend/` or IDE **Run**) + React (`frontend/` `npm run dev`)

## Documentation

* [Architecture & Clean Code Rules](docs/ARCHITECTURE.md)
* [Development Workflows (Full Docker, Hybrid, Manual)](docs/SETUP_WORKFLOWS.md)
* [Database & Hibernate Schema Management](docs/DATABASE_AND_MIGRATIONS.md)
* [Git & Team Collaboration Workflow](docs/GIT_WORKFLOW.md)
