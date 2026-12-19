# Git & Team Collaboration Workflow

Clear, regular commits from every group member's own GitHub account are mandatory for the **Individual Contribution (20 marks)** rubric criterion.

---

## Branching Rules

* **`main` is always runnable.** Never commit broken code directly to `main`.
* Create a short-lived feature branch for every task:
  ```bash
  git checkout main
  git pull origin main
  git checkout -b feature/<short-description>
  ```
  Examples:
  * `feature/auth-jwt`
  * `feature/boarding-crud`
  * `feature/search-filters`
  * `feature/booking-inquiries`

---

## Commit Conventions

* Always commit from your **own GitHub account** (`git config user.name` and `git config user.email` must match your GitHub profile).
* Write clear, small commits describing *what* changed:
  * `feat(backend): add BoardingHouse entity and repository`
  * `feat(frontend): build search filter bar component`
  * `fix(backend): validate monthlyRent is positive`
  * `docs: update local PostgreSQL setup instructions`

---

## Pull Request Checklist

Before opening a Pull Request into `main`:
1. Pull the latest `main` into your branch and resolve any conflicts locally.
2. Run backend tests inside `Boarding_House_Finder/backend/`: `./mvnw test` (`mvnw.cmd test` on Windows) — or run tests in your IDE (must pass).
3. Verify the app starts cleanly without errors.
4. If your PR **renames or deletes** a database column/table, prefix the PR title with **`[DB RESET]`**.
5. Request a quick review from at least one teammate before merging.
