# Boarding House Finder

A full-stack web application for finding and managing boarding houses, built with **Spring Boot 4 (Java 21 + Maven)**, **PostgreSQL 16 (JPA/Hibernate)**, and **React (Vite)**.

## Repository Layout

```text
Boarding_House_Finder/
├── backend/       # Spring Boot 4 REST API (Package-by-Layer, plain Java)
├── frontend/      # React + Vite frontend
├── docs/          # Architecture, setup workflows, DB & Git guides
├── .env.example   # Environment variable template
└── package.json   # Cross-platform root helper scripts
```

## Quick Start

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Choose one of the **3 supported development workflows** documented in [docs/SETUP_WORKFLOWS.md](docs/SETUP_WORKFLOWS.md):
   * **Workflow 1 (Full Docker):** `npm run docker:up` (once `docker-compose.yml` is configured)
   * **Workflow 2 (Hybrid Automated — Recommended):** `npm run dev`
   * **Workflow 3 (Manual / No Docker):** Local PostgreSQL 16 + `npm run backend:dev` + `npm run frontend:dev`

## Documentation

* [Architecture & Clean Code Rules](docs/ARCHITECTURE.md)
* [Development Workflows (Full Docker, Hybrid, Manual)](docs/SETUP_WORKFLOWS.md)
* [Database & Hibernate Schema Management](docs/DATABASE_AND_MIGRATIONS.md)
* [Git & Team Collaboration Workflow](docs/GIT_WORKFLOW.md)
