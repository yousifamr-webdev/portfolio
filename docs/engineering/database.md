# Database & Data Model (ERD)

- **Status**: `Not Applicable (Static Site)`
- **Last Updated**: 2026-12-14
- **Related Docs**: [T003: Static Typed Data Layer](../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](./architecture.md)

---

## 1. Current State

This project **does not use a database**. All portfolio content (identity, projects, experience, skills, case studies) is stored in version-controlled static TypeScript modules under `src/data/`, and transient user preferences (persona, theme) are stored in browser `sessionStorage` / `localStorage`.

---

## 2. When to Introduce a Database

Only introduce a database (and create a corresponding `TXXX` TDR) if a concrete product requirement demands persistent server-side state, such as:
- Storing and managing contact form leads/inquiries in a dashboard.
- Hosting dynamic blog posts, CMS-driven case studies, or user comments.
- Tracking custom first-party analytics or authenticated admin workflows.

---

## 3. Future Documentation Standard (Mandatory Template)

Whenever a database is introduced, **this file MUST be updated before writing migrations or schema code**, using the sections below:

### 3.1 Engine & Hosting
- **Database Engine**: `<e.g., PostgreSQL / SQLite / MongoDB>`
- **Provider**: `<e.g., Neon / Supabase / Turso>`
- **ORM / Query Layer**: `<e.g., Drizzle / Prisma>`
- **Linked TDR**: `[TXXX](../TDRs/TXXX-...)`

### 3.2 Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    %% Replace with actual tables and relationships when a database is added
    ENTITY_A ||--o{ ENTITY_B : "has many"
    ENTITY_A {
        uuid id PK
        timestamp created_at
    }
    ENTITY_B {
        uuid id PK
        uuid entity_a_id FK
    }
```

### 3.3 Table & Index Specifications
- Document every table, primary/foreign key, unique constraint, index, and data retention policy.
