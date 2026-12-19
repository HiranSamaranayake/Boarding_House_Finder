# Database & Hibernate Schema Management

This project uses **PostgreSQL 16** with **Spring Data JPA / Hibernate** as the ORM.

---

## How Automatic Schema Creation & Seeding Works

1. In development (`application-dev.yml`), Hibernate runs with:
   ```yaml
   spring.jpa.hibernate.ddl-auto: update
   ```
   Whenever Spring Boot starts (in **any** of the 3 workflows), Hibernate inspects your `@Entity` classes in `model/` and automatically creates or updates PostgreSQL tables.
2. Immediately after tables are ready, `config/DataSeeder.java` (`CommandLineRunner`, active only on the `dev` profile) checks if the database is empty and inserts sample seed data using JPA Repositories.
3. In automated tests (`application-test.yml`), Spring Boot uses **H2 in-memory (PostgreSQL compatibility mode)** with `ddl-auto: create-drop` and `DataSeeder` disabled.

---

## The 4 Schema-Change Cases (and Limitations of `ddl-auto=update`)

Hibernate `ddl-auto=update` is ideal for ORM-driven academic projects, but it has 4 known limitations every team member must understand:

| Schema Change | What Hibernate `update` Does | Risk | Action Required After `git pull` |
| :--- | :--- | :--- | :--- |
| **1. Add new table or nullable column** | Automatically runs `CREATE TABLE` / `ALTER TABLE ADD COLUMN` | None | **None** — just start the app |
| **2. Rename a column or table** | Adds the new column and **leaves the old column behind** as an orphan | Old `NOT NULL` column causes `INSERT` failures | **Run Dev DB Reset** |
| **3. Delete a column or table** | **Never drops** columns or tables automatically | Orphan `NOT NULL` or Foreign Key constraints break writes | **Run Dev DB Reset** |
| **4. Add a `NOT NULL` column (no default) to a non-empty table** | PostgreSQL rejects `ALTER TABLE` | Startup schema error | **Run Dev DB Reset** (or make column nullable / provide default) |

---

## How We Prevent & Handle Breaking Schema Changes

1. **Lock core entities early:** Agree on entity names, column names, and relationships before heavy parallel coding.
2. **Prefer nullable or default values** when adding new columns mid-project.
3. **Tag breaking PRs with `[DB RESET]`:** If a Pull Request renames or deletes a column/table, include `[DB RESET]` in the PR title and notify the team chat.
4. **Reset your dev DB in seconds** *(run Docker commands from the repository root **`Boarding_House_Finder/`**)*:
   * **Workflow 1 (Full Docker — from `Boarding_House_Finder/`):**
     ```bash
     docker compose --profile full down -v && docker compose --profile full up
     ```
   * **Workflow 2 (Hybrid — from `Boarding_House_Finder/`):**
     ```bash
     docker compose down -v && docker compose up -d db
     ```
   * **Workflow 3 (Manual Local PostgreSQL):**
     Drop and recreate the empty `boarding_finder` database in `pgAdmin` or `psql`, then restart Spring Boot.

   Because `DataSeeder` repopulates sample records automatically on startup, resetting takes only a few seconds and requires zero manual SQL.

---

## Production Note (Q&A Reference)
In a real production deployment with live customer data, you would **never** use `ddl-auto=update` (since you cannot wipe production data). Instead, you switch to:
* `spring.jpa.hibernate.ddl-auto: validate`
* **Flyway** (or Liquibase) versioned SQL migrations in `src/main/resources/db/migration/V1__init.sql`, `V2__...sql`, etc.
