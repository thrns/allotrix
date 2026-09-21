<p align="center">
  <img src="docs/assets/readme-hero.png" alt="Allotrix system overview: React web app, Express API, Google Sheets, Firebase, and email delivery" width="100%" />
</p>

# Allotrix

Allotrix is a Model UN registration operations workspace that turns delegate data in Google Sheets into ranked allotments, matrix updates, waitlist decisions, verification queues, reallotments, and email workflows.

> Repository note: `v2/` is the redesigned React/Vite + Express system. `v1/` is the earlier Electron desktop client retained in the repository.

## Key capabilities

| Capability | What the code supports |
| --- | --- |
| Setup wizard | Captures committees, delegation type, constraints, agendas, country matrices, email templates, and an automation preference. |
| Sheet provisioning | Rebuilds the configured workbook around `OG`, `DUP_CHK`, `WAITLIST`, and committee worksheets. |
| Matrix management | Creates separate matrix and allotment-matrix spreadsheets, reads committee sheets, and adds/removes committees or countries. |
| Automated allocation | Polls for new `OG` rows not present in `DUP_CHK`, ranks committee/country/pertinency choices, writes the result, and requests consumption of the selected matrix country. |
| Fallback allocation | Supports waitlisting or a closest-country path; the closest-country path uses Gemini 1.5 Flash code in the web app for country/politician fallback reasoning. |
| Email operations | Sends allotment and reallotment emails automatically or through the manual emailer, then records email status and timestamp in Sheets. |
| Operational views | Dashboard, audit log, waitlist, country matrix, reallotment, settings, email templates, and a beta email builder. |

## High-Level Architecture

```mermaid
flowchart LR
    operator["Operator"] --> web["v2/web_app<br/>React + Vite"]
    web --> auth["Firebase Auth"]
    web --> state["Firebase<br/>Firestore + Realtime DB + Storage"]
    web --> api["v2/backend<br/>Express API"]
    web --> gemini["Gemini 1.5 Flash<br/>client-side fallback helpers"]
    api --> workers["Node worker_threads<br/>route-level jobs"]
    workers --> sheets["Google Sheets + Drive APIs"]
    workers --> smtp["Gmail SMTP<br/>Nodemailer"]
    sheets -->|OG / DUP_CHK / committee / WAITLIST| workers
    state -->|matrixData + user configuration| web
```

The browser owns the workflow state and allocation algorithm. The backend is an integration boundary: each Sheets, matrix, or email route creates a worker thread for the corresponding function under `v2/backend/functions/`.

## Detailed System Flows

### First-run setup

```mermaid
sequenceDiagram
    participant O as Operator
    participant UI as React setup wizard
    participant API as Express API
    participant SW as Sheets worker
    participant MW as Matrix worker
    participant G as Google Sheets / Drive
    participant F as Firebase

    O->>UI: Enter workbook, committees, constraints, agenda, matrix, and email preferences
    UI->>API: POST /api/sheets/create-pages
    API->>SW: createSpreadsheet.js
    SW->>G: Rename first tab to OG
    SW->>G: Create DUP_CHK, WAITLIST, and committee tabs
    SW->>G: Write supported headers
    G-->>SW: Sheet id/name map
    SW-->>API: Provisioning result

    UI->>API: POST /api/matrix/createMatrixSheets
    API->>MW: createMatrixSheets.js
    MW->>G: Create matrix and allotmentMatrix spreadsheets
    MW->>G: Populate committee tabs and sharing permissions
    G-->>MW: Spreadsheet URLs
    MW-->>API: Matrix URLs

    UI->>F: Save user_data and user_html in Firestore
    UI->>F: Save constraints, agenda, and profile metadata under matrixData in Realtime Database
    UI-->>O: Navigate to dashboard
```

### Automated allocation loop

```mermaid
flowchart TD
    start["Dashboard: Start Automation"] --> flag["Set localStorage alloting=true"]
    flag --> poll["checkUsers() polls every second"]
    poll --> read["Read OG and DUP_CHK via /api/sheets/get-og-and-dup_chk"]
    read --> fresh{"New registration rows?"}
    fresh -- "No" --> retry["Log a check; stop after the no-new-user threshold"]
    retry --> poll
    fresh -- "Yes" --> normalize["Read matrixData from Firebase and normalize row headers/preferences"]
    normalize --> committee["Rank committees"]
    committee --> country["Rank available countries"]
    country --> pertinency["Rank eligible pertinency levels"]
    pertinency --> fallback{"Preferred path available?"}
    fallback -- "No / closest-country mode" --> ai["Gemini helper chooses a compatible fallback or returns none"]
    fallback -- "Yes" --> output["Build allotment + reason"]
    ai --> output
    output --> writeDup["POST /api/sheets/update-sheet → DUP_CHK"]
    writeDup --> writeTarget["POST /api/sheets/update-sheet → committee or WAITLIST"]
    writeTarget --> consume["Request matrix consumption update for the selected country"]
    consume --> email{"Automatic email enabled?"}
    email -- "Yes" --> send["POST /api/emails/allotment → SMTP worker"]
    email -- "No" --> next["Keep result for manual emailer"]
    send --> next
    next --> poll
```

### Workbook and matrix model

```mermaid
flowchart LR
    subgraph Workbook["Registration workbook"]
        OG["OG<br/>incoming registrations"]
        DUP["DUP_CHK<br/>processed rows"]
        WAIT["WAITLIST<br/>unassigned delegates + reason"]
        COM["Committee tabs<br/>allotments + email status"]
    end

    subgraph Matrix["Matrix spreadsheets"]
        CM["matrix-*<br/>most / moderate / least pertinent"]
        AM["allotmentMatrix-*<br/>remaining availability"]
    end

    OG -->|new rows| ALLOC["Client allocation algorithm"]
    DUP -->|deduplication boundary| ALLOC
    CM -->|configured preferences| ALLOC
    AM -->|available countries| ALLOC
    ALLOC -->|append processed row| DUP
    ALLOC -->|write allotment| COM
    ALLOC -->|no valid path| WAIT
    ALLOC -->|request country consumption update| AM
```

## Key components

| Area | Entry points | Responsibility |
| --- | --- | --- |
| App shell | [`v2/web_app/src/App.jsx`](v2/web_app/src/App.jsx), [`main.jsx`](v2/web_app/src/main.jsx) | Browser routing, provider composition, React Query client, preload and shared navigation. |
| Identity and user state | [`AuthContext.jsx`](v2/web_app/src/contexts/AuthContext.jsx), [`AppContext.jsx`](v2/web_app/src/contexts/AppContext.jsx) | Google/email Firebase sign-in, user profile lookup, encrypted local cache, and current Allotrix configuration. |
| Setup persistence | [`SetupContext.jsx`](v2/web_app/src/contexts/SetupContext.jsx), [`setup/FinishingPage.jsx`](v2/web_app/src/components/setup/FinishingPage.jsx) | Collects setup state, calls provisioning endpoints, and writes Firestore/Realtime Database records. |
| Allocation engine | [`algorithm.jsx`](v2/web_app/src/utils/algorithm/algorithm.jsx) | Orchestrates header parsing, row normalization, committee/country/pertinency ranking, AI helpers, and output generation. |
| Allocation stages | [`spreadsheet/`](v2/web_app/src/utils/algorithm/spreadsheet), [`committee/`](v2/web_app/src/utils/algorithm/committee), [`country/`](v2/web_app/src/utils/algorithm/country), [`pertinancy/`](v2/web_app/src/utils/algorithm/pertinancy), [`outputer/`](v2/web_app/src/utils/algorithm/outputer) | Reads Sheets-backed rows, scores delegate inputs, orders available choices, and produces an allotment plus reason. |
| Runtime controller | [`DashboardContext.jsx`](v2/web_app/src/contexts/DashboardContext.jsx) | Polls for new rows, coordinates the allocation loop, updates workbook tabs, and requests matrix consumption updates. |
| Backend boundary | [`v2/backend/index.js`](v2/backend/index.js), [`routes/`](v2/backend/routes) | Mounts `/api/sheets`, `/api/matrix`, and `/api/emails`; runs route work in Node worker threads. |
| Google integrations | [`functions/sheets/`](v2/backend/functions/sheets), [`functions/matrixFunctions/`](v2/backend/functions/matrixFunctions) | Reads and writes workbook ranges, provisions tabs, creates matrix workbooks, and manages matrix contents. |
| Email integration | [`EmailContext.jsx`](v2/web_app/src/contexts/EmailContext.jsx), [`functions/emails/`](v2/backend/functions/emails) | Expands HTML templates with allotment values and sends through Gmail SMTP with Nodemailer. |
| Audit and follow-up operations | [`AuditContext.jsx`](v2/web_app/src/contexts/AuditContext.jsx), [`WaitlistContext.jsx`](v2/web_app/src/contexts/WaitlistContext.jsx), [`ReallotContext.jsx`](v2/web_app/src/contexts/ReallotContext.jsx), [`VerifyAllotContext.jsx`](v2/web_app/src/contexts/VerifyAllotContext.jsx) | Persists audit entries and loads waitlisted, reallotment, and manual-email queues. |

### HTTP surface

The backend mounts these route groups from [`v2/backend/index.js`](v2/backend/index.js):

| Group | Representative operations |
| --- | --- |
| `/api/sheets` | Create pages, fetch all sheets, read `OG`/`DUP_CHK`/`WAITLIST`, update or delete rows, resolve sheet IDs, create/delete sheets, send email. |
| `/api/matrix` | Create/read matrix sheets, resolve matrix sheet IDs, add/remove countries, add committees, delete committee sheets. |
| `/api/emails` | Send allotment email and run the auth-detect mail path. |

All routes in these API groups are `POST` routes in the current implementation. The backend falls back to port `5002` when `PORT` is not set.

## Tech stack

| Layer | Technologies evidenced in the repository |
| --- | --- |
| Web app | React 18, Vite 5, Tailwind CSS 3, React Router 6, Axios, TanStack Query, Framer Motion, React Hot Toast. |
| Identity and persistence | Firebase Auth, Firestore, Realtime Database, and Storage; CryptoJS-backed local cache helpers. |
| Allocation helpers | `@google/generative-ai` with `gemini-1.5-flash` in the web app; modular JavaScript allocation stages. |
| Backend | Node.js CommonJS modules, Express 4, `worker_threads`, `googleapis`, `cors`, `dotenv`, and Nodemailer. |
| Legacy desktop app | Electron 28, electron-vite, electron-builder, React, Tailwind CSS, Firebase, and `electron-updater` under `v1/`. |

## Repository structure

```text
.
├── README.md
├── v1/                         # Earlier Electron + React desktop client
│   ├── src/main/               # Electron main process and updater
│   ├── src/preload/            # Preload bridge
│   └── src/renderer/src/       # Legacy React renderer
└── v2/
    ├── backend/
    │   ├── index.js            # Express entrypoint; default port 5002
    │   ├── routes/             # Sheets, matrix, and email route groups
    │   ├── functions/          # Worker-thread jobs and integrations
    │   └── constants/          # Workbook headers and sender list
    └── web_app/
        ├── src/pages/          # Setup, dashboard, matrix, waitlist, email, audit, settings
        ├── src/contexts/       # Cross-page state and workflow controllers
        ├── src/utils/algorithm/ # Allocation, Sheets parsing, AI, and Firebase helpers
        └── public/              # Logos and animation/audio assets
```

## Setup and usage

There is no root package manifest; install and run the two `v2` packages separately. The commands below are documented from the package manifests and were not executed during this README update.

### 1. Configure backend credentials

```bash
cd v2/backend
cp .env.example .env
```

Populate the local `.env` with the Google service-account values and SMTP credentials expected by [`ApiAuth.js`](v2/backend/ApiAuth.js) and the email workers. Keep `.env` out of version control.

### 2. Configure the web app

```bash
cd v2/web_app
cp .env.example .env
```

Set `VITE_BACKEND_APIS` to the backend base URL. The frontend calls paths such as `/api/sheets/...`, `/api/matrix/...`, and `/api/emails/...` relative to that value.

### 3. Install dependencies

```bash
cd v2/backend && npm install
cd ../web_app && npm install
```

### 4. Start development processes

Run the backend and web app in separate terminals:

```bash
cd v2/backend
npm run dev
```

```bash
cd v2/web_app
npm run dev
```

The web app uses Vite’s development command. The backend’s `dev` script runs `nodemon index.js`; its default listen port is `5002` unless `PORT` is provided.

The legacy client has its own Electron scripts in [`v1/package.json`](v1/package.json), including `npm run dev` and platform-specific packaging commands.

## Relevant links

- [Web app route map](v2/web_app/src/App.jsx)
- [Backend entrypoint](v2/backend/index.js)
- [Backend Sheets routes](v2/backend/routes/routes.js)
- [Backend matrix routes](v2/backend/routes/matrixRoutes.js)
- [Allocation orchestrator](v2/web_app/src/utils/algorithm/algorithm.jsx)
- [Workbook header schema](v2/backend/constants/sheetConstants.js)
- [Web app environment template](v2/web_app/.env.example)
- [Backend environment template](v2/backend/.env.example)
- [Legacy Electron README](v1/README.md)
