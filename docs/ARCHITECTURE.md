# Backend Architecture Guide

This project uses **Spring Boot 4 (Java 21 + Maven)** organized in a **Package-by-Layer** architecture with **plain Java** (no Lombok) so that core JavaBean concepts (private fields, public getters/setters, constructors) and layered separation of responsibilities remain transparent and easy to explain.

---

## Request Lifecycle

```text
React Frontend -> Controller -> Service -> Repository -> PostgreSQL
                      |            |
                     DTO         Mapper
                      |
             GlobalExceptionHandler
```

---

## Package Responsibilities (`com.boardingfinder.api`)

| Package | Role | Strict Rules |
| :--- | :--- | :--- |
| `controller/` | `@RestController` HTTP endpoints | Only routing, `@Valid` input validation, and HTTP status codes. **Never** inject a `Repository` or put business logic here. |
| `service/` | Concrete `@Service` classes | All business rules, ownership/permission checks, and `@Transactional` boundaries. Does not return `ResponseEntity`. |
| `repository/` | `JpaRepository` interfaces | Database queries only. `repository/specification/` holds reusable JPA `Specification` builders for dynamic search filters. |
| `model/` | Plain JavaBean `@Entity` classes | Hibernate table mappings with standard getters, setters, and constructors. `BaseEntity` provides `id`, `createdAt`, `updatedAt`. `model/enums/` holds fixed domain enums. |
| `dto/` | Java 21 `record`s | `request/` (incoming validated JSON), `response/` (outgoing JSON), `common/` (`ApiResponse`, `PageResponse`). **Never return `@Entity` classes directly from Controllers.** |
| `mapper/` | Entity <-> DTO translators | Converts between Request DTOs, `@Entity` objects, and Response DTOs so conversion code stays out of Services. |
| `config/` | App-wide Spring configuration | `CorsConfig`, `JpaAuditingConfig`, `DataSeeder` (`CommandLineRunner`), OpenAPI/Swagger config. |
| `security/` | Authentication & authorization | `SecurityConfig`, JWT utilities, and user details loading. |
| `exception/` | Centralized error handling | Custom domain exceptions + `GlobalExceptionHandler` (`@RestControllerAdvice`) returning consistent `ApiError` JSON. |

---

## Core Clean-Architecture Rules for All 6 Members

1. **One-way dependencies:** `Controller` -> `Service` -> `Repository` -> `Model`.
2. **DTO boundary:** Controllers only accept `dto.request.*` and return `dto.response.*` (or `dto.common.*`). This prevents password leaks and Hibernate infinite JSON recursion.
3. **Centralized exceptions:** Services throw domain exceptions (`ResourceNotFoundException`, `BadRequestException`, `UnauthorizedException`). Let `GlobalExceptionHandler` translate them into HTTP status codes (`404`, `400`, `401`).
4. **JavaBeans for Entities, Records for DTOs:** Use plain Java getters/setters on `@Entity` classes and Java 21 `record`s for DTOs.
5. **Versioned REST routes:** Prefix all API endpoints with `/api/v1/...` using plural nouns (e.g., `/api/v1/boardings`, `/api/v1/inquiries`).

---

## Frontend Architecture (`frontend/src/`)

The frontend uses **React (Vite)** with **JavaScript (`.jsx`)**, **Tailwind CSS v4**, **React Router**, and **Axios**, organized in a **Role-Based (Layer-Style)** layout that mirrors the Spring Boot backend:

| Folder | Role | Strict Rules |
| :--- | :--- | :--- |
| `routes/` | `AppRoutes` & `ProtectedRoute` | Central URL routing and role guards (`SEEKER`, `OWNER`, `ADMIN`). |
| `pages/` | Full route screens | Organized into `public/`, `auth/`, `seeker/`, `owner/`, `admin/` plus `NotFoundPage` and `UnauthorizedPage`. |
| `components/` | Reusable UI pieces | `common/` (shared primitives), `layout/` (`MainLayout`, `DashboardLayout`, `Navbar`, `Footer`), and domain subfolders (`boarding/`, `owner/`, `admin/`). |
| `services/` | API layer | `apiClient.js` (single Axios instance using `VITE_API_URL`, JWT header injection, multipart support, and `ApiError` normalization) + 1 service file per backend resource. **Never call raw `fetch`/`axios` inside components.** |
| `context/` | Global React state | `authContext.js` + `AuthProvider.jsx` for logged-in user, role, and JWT token. |
| `hooks/` | Custom reusable hooks | e.g., `useAuth.js`, `useDebounce.js`. |
| `utils/` | Pure helper functions | `constants.js` (`USER_ROLES`, `LISTING_STATUS`) and `formatters.js` (`formatPrice`, `buildImageUrl`, `buildWhatsAppUrl`). |
| `assets/` | Static media | Logos, icons, and placeholder images. |
