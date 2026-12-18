# Project 1 — LibraryHub (BEST) · Library Management System

> **Grade: BEST** — zero layer violations, zero cycles, zero dead files, every API call resolves, entry files are thin.
> Repo name: `gituni-demo-library-hub-best` · Shared rules: [00_COMMON_BLUEPRINT.md](../00_COMMON_BLUEPRINT.md)

---

## 1. Story (what to tell the audience)

A small library app. A librarian manages **Books** and **Members** and records **Loans** (borrow / return). Anyone reading the code can answer *"where does this logic live?"* in one second because every concern has exactly one home and each layer only talks to the layer directly below it.

**Golden rule of this project**
```
Page → Component → Hook ──fetch──▶ API route → Service → Repository → Database
        (UI)        (state)         (api)      (logic)     (data)
```
Shared things (`types`, `utils`, `constants`) are at the side and **never import anything upward**.

---

## 2. Tech & eligibility
Next.js 15 App Router · TypeScript strict · Prisma (SQLite schema) · zod (validators). 41 source files, 100 % TypeScript. Policy: `serverComponentData: "forbid"`, `featureBoundaries: "infer"` (no `features/` folder, so irrelevant). Passes RL-VAL-05…08 and the ≥ 15 file rule.

---

## 3. Folder structure (DG-01)

```
library-hub/
├─ package.json · tsconfig.json · next.config.ts · README.md · .gitignore
├─ prisma/
│  └─ schema.prisma                         (Book, Member, Loan)
└─ src/
   ├─ app/                                  ← PRESENTATION + API entry files only
   │  ├─ layout.tsx
   │  ├─ page.tsx
   │  ├─ books/page.tsx
   │  ├─ members/page.tsx
   │  ├─ loans/page.tsx
   │  └─ api/                               ← API layer
   │     ├─ books/route.ts
   │     ├─ books/[id]/route.ts
   │     ├─ members/route.ts
   │     ├─ loans/route.ts
   │     └─ loans/[id]/return/route.ts
   ├─ components/                           ← PRESENTATION
   │  ├─ layout/Navbar.tsx
   │  ├─ ui/Button.tsx
   │  ├─ books/{BookCard,BookList,BookForm}.tsx
   │  ├─ members/{MemberList,MemberForm}.tsx
   │  └─ loans/{LoanTable,BorrowForm}.tsx
   ├─ hooks/                                ← STATE
   │  └─ {useBooks,useMembers,useLoans}.ts
   ├─ services/                             ← LOGIC
   │  ├─ {BookService,MemberService,LoanService}.ts
   │  └─ validators/{bookValidator,memberValidator,loanValidator}.ts
   ├─ repositories/                         ← DATA
   │  └─ {BaseRepository,BookRepository,MemberRepository,LoanRepository}.ts
   ├─ db/prisma.ts                          ← DATA (client)
   ├─ types/{book,member,loan,repository}.ts        ← SHARED
   ├─ utils/{dateUtils,errors,apiResponse}.ts       ← SHARED
   └─ constants/loanRules.ts                        ← SHARED
```
**Folder-structure message:** one folder per layer, no file in the wrong place, no folder holding > 25 % of the files.

---

## 4. File manifest (the build contract)

`Zone`: S = server, C = client (`"use client"`), S/C = shared. *Imports* lists **internal** imports only (package imports in the "Pkg" column).

| # | Path | Role | Layer | Zone | Internal imports | Pkg |
|---|------|------|-------|------|------------------|-----|
| 1 | `src/app/layout.tsx` | layout | presentation | S | `components/layout/Navbar` | next |
| 2 | `src/app/page.tsx` | page | presentation | S | `components/books/BookList` | |
| 3 | `src/app/books/page.tsx` | page | presentation | S | `BookList`, `BookForm` | |
| 4 | `src/app/members/page.tsx` | page | presentation | S | `MemberList`, `MemberForm` | |
| 5 | `src/app/loans/page.tsx` | page | presentation | S | `LoanTable`, `BorrowForm` | |
| 6 | `src/app/api/books/route.ts` | route `GET,POST` | api | S | `services/BookService`, `services/validators/bookValidator`, `utils/apiResponse` | next/server |
| 7 | `src/app/api/books/[id]/route.ts` | route `GET,PUT,DELETE` | api | S | same as #6 | next/server |
| 8 | `src/app/api/members/route.ts` | route `GET,POST` | api | S | `MemberService`, `memberValidator`, `apiResponse` | next/server |
| 9 | `src/app/api/loans/route.ts` | route `GET,POST` | api | S | `LoanService`, `loanValidator`, `apiResponse` | next/server |
| 10 | `src/app/api/loans/[id]/return/route.ts` | route `POST` | api | S | `LoanService`, `apiResponse` | next/server |
| 11 | `src/components/layout/Navbar.tsx` | component | presentation | S | — | next/link |
| 12 | `src/components/ui/Button.tsx` | component | presentation | S/C | — | |
| 13 | `src/components/books/BookCard.tsx` | component | presentation | S/C | `types/book` *(type)*, `ui/Button` | |
| 14 | `src/components/books/BookList.tsx` | component | presentation | **C** | `hooks/useBooks`, `BookCard` | |
| 15 | `src/components/books/BookForm.tsx` | component | presentation | **C** | `hooks/useBooks`, `ui/Button` | |
| 16 | `src/components/members/MemberList.tsx` | component | presentation | **C** | `hooks/useMembers` | |
| 17 | `src/components/members/MemberForm.tsx` | component | presentation | **C** | `hooks/useMembers`, `ui/Button` | |
| 18 | `src/components/loans/LoanTable.tsx` | component | presentation | **C** | `hooks/useLoans`, `utils/dateUtils`, `ui/Button` | |
| 19 | `src/components/loans/BorrowForm.tsx` | component | presentation | **C** | `useLoans`, `useBooks`, `useMembers`, `ui/Button` | |
| 20 | `src/hooks/useBooks.ts` | hook | state | C | `types/book` *(type)* — `fetch` GET/POST `/api/books`, PUT/DELETE `` `/api/books/${id}` `` | react |
| 21 | `src/hooks/useMembers.ts` | hook | state | C | `types/member` *(type)* — `fetch` GET/POST `/api/members` | react |
| 22 | `src/hooks/useLoans.ts` | hook | state | C | `types/loan` *(type)* — `fetch` GET/POST `/api/loans`, POST `` `/api/loans/${id}/return` `` | react |
| 23 | `src/services/BookService.ts` | service | logic | S | `repositories/BookRepository`, `types/book`, `types/repository`, `utils/errors` | |
| 24 | `src/services/MemberService.ts` | service | logic | S | `MemberRepository`, `types/member`, `utils/errors` | |
| 25 | `src/services/LoanService.ts` | service | logic | S | `LoanRepository`, `BookRepository`, `MemberRepository`, `types/loan`, `constants/loanRules`, `utils/dateUtils`, `utils/errors` | |
| 26 | `src/services/validators/bookValidator.ts` | service | logic | S | `types/book` *(type)* | zod |
| 27 | `src/services/validators/memberValidator.ts` | service | logic | S | `types/member` *(type)* | zod |
| 28 | `src/services/validators/loanValidator.ts` | service | logic | S | `types/loan` *(type)* | zod |
| 29 | `src/repositories/BaseRepository.ts` | service→**data** | data | S | `types/repository` *(type, implements)*, `utils/errors` | |
| 30 | `src/repositories/BookRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/book` *(type)* | |
| 31 | `src/repositories/MemberRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/member` *(type)* | |
| 32 | `src/repositories/LoanRepository.ts` | repository | data | S | `BaseRepository`, `db/prisma`, `types/loan` *(type)* | |
| 33 | `src/db/prisma.ts` | db client | data | S | — | @prisma/client |
| 34 | `src/types/book.ts` | types | shared | S/C | — | |
| 35 | `src/types/member.ts` | types | shared | S/C | — | |
| 36 | `src/types/loan.ts` | types | shared | S/C | `book`, `member` *(type)* | |
| 37 | `src/types/repository.ts` | types | shared | S | — (`interface IRepository<T>`) | |
| 38 | `src/utils/dateUtils.ts` | util | shared | S/C | — | |
| 39 | `src/utils/errors.ts` | util | shared | S | — (`AppError`, `NotFoundError`, `ValidationError`, `ConflictError`) | |
| 40 | `src/utils/apiResponse.ts` | util | shared | S | `utils/errors` | next/server |
| 41 | `src/constants/loanRules.ts` | util | shared | S/C | — (`MAX_LOANS_PER_MEMBER=3`, `LOAN_DAYS=14`) | |

> Repositories show a harmless *conflict note* in GitUni (role says "service/logic", content says "data"); content wins → **data**. Expected and fine.

**Layer totals (expected):** presentation 14 · state 3 · api 5 · logic 6 · data 5 · shared 8 = **41**.

---

## 5. System architecture diagram (high level)

```mermaid
flowchart LR
  U([Librarian browser]) --> P[Pages & Components<br/>Next.js App Router]
  P --> H[Hooks<br/>useBooks / useMembers / useLoans]
  H -- "fetch /api/*" --> A[API routes<br/>route.ts]
  A --> V[Validators<br/>zod]
  A --> S[Services<br/>Book / Member / Loan]
  S --> R[Repositories<br/>Base + 3 repos]
  R --> D[(Prisma client<br/>SQLite)]
  subgraph Shared
    T[types] --- X[utils] --- K[constants]
  end
  P -.-> Shared
  A -.-> Shared
  S -.-> Shared
  R -.-> Shared
```

## 6. Layered architecture diagram (DG-09) — all arrows point down

```mermaid
flowchart TB
  subgraph L1[PRESENTATION · 14 files]
    pg["pages + layout (5)"]:::p
    cp["components (9)"]:::p
  end
  subgraph L2[STATE · 3 files]
    hk["hooks (3)"]:::s
  end
  subgraph LA[API · 5 files]
    rt["route.ts (5)"]:::a
  end
  subgraph L3[LOGIC · 6 files]
    sv["services (3)"]:::l
    vl["validators (3)"]:::l
  end
  subgraph L4[DATA · 5 files]
    rp["repositories (4)"]:::d
    db["db/prisma.ts"]:::d
  end
  subgraph SH[SHARED · 8 files]
    sh["types · utils · constants"]:::sh
  end
  pg --> cp --> hk
  hk -- "fetch (api_call)" --> rt
  rt --> sv
  rt --> vl
  sv --> rp --> db
  cp -.-> sh
  hk -.-> sh
  sv -.-> sh
  rp -.-> sh
  classDef p fill:#0969DA,color:#fff
  classDef s fill:#8250DF,color:#fff
  classDef a fill:#0E7490,color:#fff
  classDef l fill:#1A7F37,color:#fff
  classDef d fill:#9A6700,color:#fff
  classDef sh fill:#6E7781,color:#fff
```
**Rule check:** 0 red edges. No presentation→data, no data→anything-upward, no shared→anything.

---

## 7. API & data flow (DG-12)

### 7.1 Route table — every route has at least one resolved caller or is a documented utility route

| Route file | URL | Methods exported | Caller (file) | Method used | Match |
|---|---|---|---|---|---|
| `api/books/route.ts` | `/api/books` | GET, POST | `useBooks` | GET, POST | ✅ |
| `api/books/[id]/route.ts` | `/api/books/[id]` | GET, PUT, DELETE | `useBooks` (PUT, DELETE) | PUT, DELETE | ✅ (GET unused, allowed) |
| `api/members/route.ts` | `/api/members` | GET, POST | `useMembers` | GET, POST | ✅ |
| `api/loans/route.ts` | `/api/loans` | GET, POST | `useLoans` | GET, POST | ✅ |
| `api/loans/[id]/return/route.ts` | `/api/loans/[id]/return` | POST | `useLoans` | POST | ✅ |

**Unresolved calls table:** *empty.* **Method mismatches:** 0. **Non-literal URLs:** 0.

### 7.2 One request end-to-end — "Borrow a book"
```mermaid
sequenceDiagram
  participant UI as BorrowForm (client component)
  participant HK as useLoans (hook)
  participant API as POST /api/loans (route.ts)
  participant VAL as loanValidator (zod)
  participant SVC as LoanService
  participant REPO as LoanRepository / BookRepository / MemberRepository
  participant DB as Prisma → SQLite
  UI->>HK: borrow(bookId, memberId)
  HK->>API: fetch("/api/loans", {method:"POST"})
  API->>VAL: parse(body)
  API->>SVC: borrowBook(input)
  SVC->>REPO: member exists? book available? count loans
  REPO->>DB: prisma.book.findUnique / prisma.loan.count …
  SVC->>REPO: create loan, decrement copies
  REPO->>DB: prisma.loan.create / prisma.book.update
  API-->>HK: 201 + JSON
  HK-->>UI: state updated
```

### 7.3 DG-12 expected flow chains (all complete, left→right)
`BookList → useBooks → /api/books → BookService → BookRepository → db:Book` · `BorrowForm → useLoans → /api/loans → LoanService → {Loan,Book,Member}Repository → db:Loan/Book/Member` · … (one chain per route). **No chain skips a layer.**

---

## 8. Class diagram (DG-06) and ER diagram (DG-08)

```mermaid
classDiagram
  class IRepository~T~ {
    <<interface>>
    +findAll() Promise~T[]~
    +findById(id) Promise~T|null~
    +create(data) Promise~T~
    +update(id, data) Promise~T~
    +delete(id) Promise~void~
  }
  class BaseRepository~T~ {
    <<abstract>>
    #notFound(id) never
  }
  class BookRepository { +findAvailable() Promise~Book[]~ }
  class MemberRepository { +findByEmail(email) Promise~Member|null~ }
  class LoanRepository { +findOpenByMember(id) Promise~Loan[]~ }
  class BookService { +list() +add() +update() +remove() }
  class MemberService { +list() +register() }
  class LoanService { +borrowBook() +returnBook() +listLoans() }
  class AppError
  class NotFoundError
  class ValidationError
  class ConflictError
  IRepository <|.. BaseRepository : implements
  BaseRepository <|-- BookRepository
  BaseRepository <|-- MemberRepository
  BaseRepository <|-- LoanRepository
  BookService --> BookRepository
  MemberService --> MemberRepository
  LoanService --> LoanRepository
  LoanService --> BookRepository
  LoanService --> MemberRepository
  AppError <|-- NotFoundError
  AppError <|-- ValidationError
  AppError <|-- ConflictError
```
* **GitUni DG-06 will draw:** the group `IRepository ← BaseRepository ← {Book,Member,Loan}Repository` (5 related classes, ≥ 3 ✅). `AppError` family lives in one file (same-file inheritance may or may not be drawn). The `Service → Repository` arrows above are *design intent* (GitUni draws only inheritance/realization).
* **ER (`schema.prisma`):** `Book 1—N Loan N—1 Member`. Fields: Book(id, title, author, isbn, copiesTotal, copiesAvailable) · Member(id, name, email, joinedAt) · Loan(id, bookId, memberId, borrowedAt, dueAt, returnedAt?).

---

## 9. Entry-point ("root") check

| Entry file | Allowed to import | Actually imports | Status |
|---|---|---|---|
| `app/layout.tsx` | Navbar only | Navbar | ✅ |
| `app/**/page.tsx` | components only | components | ✅ |
| `app/api/**/route.ts` | services, validators, utils | exactly those | ✅ |
| `middleware.ts` | *(none — project has no middleware)* | — | ✅ |
| Folder root | ≤ 25 % of files in any folder | largest folder = `components/*` subfolders (≤ 4 each) | ✅ |

---

## 10. Violation catalogue
**None.** (This table is intentionally empty — that *is* the result.)

## 11. Expected GitUni results

| Metric | Expected |
|---|---|
| Source files analyzed | 41 |
| Layer violations (all severities) | **0** (critical 0 · high 0 · medium 0 · low 0) |
| Content-rule findings (CLIENT_DB / BAAS / PRES_DB / MIXED / SERVER_ONLY) | 0 |
| Cycles | 0 (`result=none_found`) |
| Dead files | 0 |
| God modules | 0 |
| Unknown-layer files | 0 |
| API calls resolved / unresolved | all resolved / 0 |
| Method mismatches | 0 |
| Estimated-badge nodes (confidence < 0.60) | 0 |
| DG-06 class diagram | available (≥ 5 related classes) |
| DG-08 ER diagram | available (3 entities) |
| Indicative quality band | **A / B** (technical-debt ratio ≤ 5 %) |

## 12. Build constraints (for the generator)
* Follow the manifest **exactly** (41 files). Add nothing extra.
* Every `types/*` import from non-type files is `import type`.
* Repositories export class + singleton (`bookRepository`); services export class + singleton (`bookService`) with constructor-injected repository defaulting to the singleton.
* Every route: validate → call service → `apiResponse`. ≤ 25 lines per handler. No try/catch noise beyond a shared `handleError` in `apiResponse`.
* No comments marked `DEMO-VIOLATION` in this repo.
