# Marriguda Village

A mobile-first village tourism and community website built as a React/Vite frontend with a versioned Express API and PostgreSQL data layer.

> **Content review required before launch.** Marriguda, the location wording, contact details, event names, visitor story, statistics and photos are starter content. Confirm the village identity and replace every sample item with information approved by the local community. The map is a name search, not a verified pin.

## Architecture

The browser downloads a static, code-split React application. Public content is read from the API when available; the home page has local editorial fallbacks so it remains useful before the database is populated. Contact submissions are sent to the API. Administrative routes are protected by short-lived JWT cookies and role checks.

```mermaid
flowchart LR
  Visitor[Visitor browser] --> CDN[Static asset CDN]
  CDN --> Web[React 19 and Vite]
  Web -->|same-origin proxy or HTTPS| API[Express REST API]
  API --> Security[Helmet, CORS, CSRF, Zod, rate limits]
  API --> Services[Controllers and services]
  Services --> Repositories[Prisma repositories]
  Repositories --> Postgres[(PostgreSQL)]
  Security --> Redis[(Redis rate-limit store)]
```

### Main technology choices

- React 19, TypeScript strict mode, Vite 7, React Router 7.
- TanStack Query for remote content.
- Zod for API input validation.
- Tailwind CSS 4 utilities and theme colors, with SCSS tokens, global theme rules and a SCSS Module for reusable section headings.
- Framer Motion for page/reveal transitions; GSAP for the small statistics counter.
- Express 5, Prisma ORM 7 with the PostgreSQL driver adapter, PostgreSQL and Redis.
- Vitest, React Testing Library, ESLint, Prettier, Husky, lint-staged, GitHub Actions and SonarQube scan configuration.

## Project structure

```text
src/
  app/                 App composition and query client
  assets/              Local visual assets (add approved village photos here)
  components/          Shared navigation, cards, headings and layout
  features/home/       Home page editorial data and tests
  pages/               Public page views
  layouts/             Reserved for additional route layouts
  hooks/               Shared React hooks
  services/            API client
  routes/              Lazy route composition
  styles/              Tailwind entry, SCSS tokens and global theme
  lib/                 Reserved for framework-independent helpers
  constants/           Site and route constants
  types/               Frontend data contracts
  utils/               Reserved for general helpers
  contexts/             Reserved for provider contexts
  animations/          Reserved for shared motion presets
  tests/                Shared test setup
server/
  controllers/         HTTP request/response handling
  services/            Business rules
  repositories/        Prisma queries
  routes/               Versioned route modules
  middleware/          Auth, CSRF, validation, rate limits and errors
  validations/         Zod request schemas and tests
  prisma/               PostgreSQL schema, seed and migration
  configs/              Environment, logger, database and Redis
  tests/                API integration tests
  types/                Express request types
  utils/                Password hashing and shared errors
.github/workflows/      Quality gates and manual production release
```

## Public pages and main sections

The site includes Home, About, History & Heritage, Attractions, Culture & Traditions, Events & Festivals, Gallery, Village Services, Community Projects and Contact. The home page includes sticky navigation, an animated hero, introduction, counters, attraction cards, services, events, festival feature, photo preview, sample visitor note, map, FAQ, visit CTA and footer.

## REST API

All application routes are versioned under `/api/v1`. JSON errors use a stable `error.code`, `error.message` and request identifier shape.

| Method | Endpoint                          | Access                     | Purpose                            |
| ------ | --------------------------------- | -------------------------- | ---------------------------------- |
| GET    | `/health`                         | Public                     | Process liveness                   |
| GET    | `/ready`                          | Public                     | Database readiness                 |
| GET    | `/api/v1/security/csrf-token`     | Public                     | Issue a double-submit CSRF token   |
| GET    | `/api/v1/public/attractions`      | Public                     | Published attractions              |
| GET    | `/api/v1/public/events`           | Public                     | Published events                   |
| GET    | `/api/v1/public/festivals`        | Public                     | Published festivals                |
| GET    | `/api/v1/public/gallery`          | Public                     | Published gallery images           |
| GET    | `/api/v1/public/projects`         | Public                     | Published community projects       |
| GET    | `/api/v1/public/services`         | Public                     | Published village services         |
| GET    | `/api/v1/public/testimonials`     | Public                     | Approved testimonials              |
| POST   | `/api/v1/public/contact-messages` | Public, rate limited, CSRF | Submit a contact message           |
| POST   | `/api/v1/auth/login`              | Public, rate limited, CSRF | Create a short-lived admin session |
| POST   | `/api/v1/auth/logout`             | Authenticated, CSRF        | Clear the admin cookie             |
| GET    | `/api/v1/auth/me`                 | Authenticated              | Current user and roles             |
| POST   | `/api/v1/admin/attractions`       | Editor or admin, CSRF      | Create an attraction               |
| POST   | `/api/v1/admin/events`            | Editor or admin, CSRF      | Create an event                    |

The schema covers users and roles, attractions, events, festivals, gallery images, community projects, testimonials, contact messages and village services. Public read endpoints exist for all content models. Initial admin write endpoints cover attractions and events; add the equivalent validated CRUD routes for the remaining models before offering a complete content-management interface.

## Data model

- `User` and `Role` use a many-to-many `UserRole` join table. Users have an active flag and token version for account/session invalidation.
- `Event` can belong to a `Festival`; `GalleryImage` can be associated with an attraction or event. Deleting linked content preserves gallery records by setting the association to null.
- Published content has a status and publication time. Query indexes start with status and common sort/filter fields; all public reads are bounded.
- Contact messages have a workflow status and indexes for triage. Define retention, access and deletion policies for the personal information before production use.

The initial SQL migration is in `server/prisma/migrations/`. The seed command creates the Administrator and Editor roles without creating a default admin account.

## UI design system

| Token          | Value     | Use                                 |
| -------------- | --------- | ----------------------------------- |
| Primary orange | `#F26522` | Brand marks and primary actions     |
| Classic orange | `#EE802F` | Hover states and secondary actions  |
| Bright orange  | `#FFA500` | Small highlights and status markers |
| Deep orange    | `#B54512` | Accessible text links and accents   |
| White          | `#FFFFFF` | Cards and elevated surfaces         |
| Nature green   | `#275444` | Supporting natural accent           |
| Deep green     | `#183D31` | Strong emphasis and dark surfaces   |
| Earth brown    | `#796B57` | Supporting natural accent           |
| Sky blue       | `#DBE7E4` | Quiet section backgrounds           |
| Warm cream     | `#F7F6EF` | Main light canvas                   |

The site uses a light theme and left-to-right layout. Arial, Helvetica and Verdana lead the sans-serif stack for clear compact labels; a local system serif stack gives display headings a more editorial feel without downloading font files.

The header and content containers have a responsive maximum width of 1448px and use automatic horizontal margins to stay centered, with gutters retained on smaller screens.

Component hierarchy: `App → BrowserRouter → SiteLayout → Header / animated route outlet / Footer → page sections → Reveal, SectionHeading, cards, forms and map panel`.

## Motion and performance

- The home route is dynamically imported; images below the hero use native lazy loading and async decoding.
- Hero imagery is eager and marked high priority. Replace remote Unsplash samples with optimized, locally approved images or a trusted image CDN before launch.
- Framer Motion handles page fades, once-only viewport reveals and a small hero-image parallax tied to scroll progress. GSAP animates only the three counters after they enter view. CSS hover effects stay transform-based.
- `prefers-reduced-motion` disables the hero parallax, long transitions and the counter animation. Motion stays limited to visible sections and avoids custom scroll listeners.
- TanStack Query caches public API data briefly. The service worker caches the app shell and same-origin hashed static assets; API responses are never cached.
- The map is an external Google Maps name-search iframe loaded lazily. Replace it with verified coordinates and review its privacy implications.
- SEO includes semantic HTML, route titles/descriptions, canonical URLs, Open Graph descriptions, a web manifest and crawlable page links. For maximum search visibility, add route prerendering and a deployment-domain sitemap as a release step.

Performance, Lighthouse and accessibility targets are goals, not measured results. No Lighthouse, WCAG audit or load test has been run as part of this scaffold.

## Security approach

- Helmet security headers, strict CORS origin allow-list, compressed JSON API, bounded request bodies and generic error responses.
- Zod validates and trims incoming values; Prisma parameterizes database operations. The API returns text as JSON and the UI renders it through React escaping; do not render stored content with `dangerouslySetInnerHTML`.
- Admin JWTs are short-lived, signed, stored only in `HttpOnly`, `SameSite=Lax` cookies and never returned to browser storage. Authentication checks active user/role state in PostgreSQL.
- Mutating routes require an origin-checked double-submit CSRF token. Login, contact submission and all API requests have rate limits; production requires the shared Redis store.
- Passwords use Node scrypt with per-user random salts. Initial admin creation is an interactive command and does not echo the password.
- Configure `WEB_ORIGIN` for the exact production frontend origin(s). Set Express `trust proxy` to the actual trusted proxy count/network before exposing the API; it is set to one hop for the starter deployment shape.
- Store secrets only in a secrets manager. Use TLS database/Redis URLs, restricted database accounts, backups, monitoring and a contact-message retention policy.

These controls reduce common risks but do not constitute an OWASP audit or a guarantee that no vulnerabilities exist. Run dependency, SAST, DAST and infrastructure reviews against the actual deployment.

## Accessibility

The starter uses semantic landmarks, a skip link, keyboard-operable navigation, visible focus styles, labelled contact fields, inline validation announcements, descriptive image alternatives, native disclosure elements and reduced-motion support. Confirm text and image contrast, keyboard flows, screen-reader behaviour and WCAG 2.2 AA with automated and manual audits.

## Local development

Requirements: Node.js 24 LTS (minimum 22.18 for the selected Vite/Prisma toolchain) and npm. Install all workspace packages from the repository root.

```sh
npm install
docker compose up -d postgres redis
```

Copy `server/.env.example` to `server/.env`, replace the JWT secret with a random secret of at least 32 bytes, and keep that file out of version control. The Vite dev server proxies `/api` to `localhost:4000`.

```sh
npm run db:migrate
npm run db:seed
npm run api:dev
```

In another terminal:

```sh
npm run dev
```

Create the first admin from an interactive terminal after seeding roles:

```sh
npm run admin:create -- village-admin@example.org "Village Administrator"
```

The public site runs at `http://localhost:5173`; the API listens on port `4000`. Use `npm run build`, `npm run api:build`, `npm run lint`, `npm run typecheck` and `npm test` for local quality checks. The API integration test needs the Prisma client generated first (`npm run api:build`); it does not need a running database for its tested liveness and validation paths.

For production admin bootstrap, run `node server/dist/scripts/createAdmin.js <email> <display-name>` in a one-off container with the production database URL and an interactive terminal. The password prompt is not echoed.

## Testing and quality gates

Vitest covers home editorial data, the frontend API client, the section heading, password hashing, request validation and API liveness/validation paths. The latest local run passed 13 tests and reported 89.13% line coverage in the explicit `vitest.config.ts` scope. That scope does not cover the whole repository; add integration coverage and expand `coverage.include` before declaring the repository-wide 80% target met. CI runs format, lint, TypeScript checks, Prisma client generation/API build, tests with coverage, frontend build, npm audit and an optional SonarQube scan when `SONAR_TOKEN` is configured.

Husky runs lint-staged on commits. SonarQube settings are in `sonar-project.properties`; the quality gate and project token must be configured in SonarQube to enforce ratings.

## Deployment

Recommended split: serve `dist/` from Cloudflare Pages (or another static CDN); run the Express container from `Dockerfile` on a managed Node/container host; use managed PostgreSQL and Redis in the same region. Put the frontend and API on the same site (for example, `www.example.org` and `api.example.org`) or proxy `/api` through the frontend origin. The `SameSite=Lax` CSRF and auth cookies will not work for a cross-site frontend/API pair. Apply `npm run db:deploy` as a release migration before shifting API traffic.

The manual `Production release` workflow publishes the API image to GHCR, deploys the static site to Cloudflare Pages when its GitHub variables/secrets exist, and can call an API-host deploy hook. Configure these GitHub values in the `production` environment:

- Variables: `CLOUDFLARE_PAGES_PROJECT`, `VITE_API_BASE_URL`.
- Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `PRODUCTION_DATABASE_URL`, optional `API_DEPLOY_HOOK_URL`.
- Runtime API environment: `NODE_ENV=production`, `PORT`, `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `JWT_ISSUER`, `JWT_AUDIENCE`, `WEB_ORIGIN`.

Update the sample API host in `public/_headers` to match `VITE_API_BASE_URL`. Require production-environment reviewers, configure the host to deploy the published GHCR image, and set the API deploy hook only after that host is connected. The actual cloud accounts, DNS, secrets, backups, monitoring and rollback policy remain deployment-owner setup.

## Implementation roadmap

1. **Localize and approve content:** confirm the intended village, geography, map pin, tourism information, service contacts, event schedule, photos, testimonials and translations.
2. **Complete the publishing surface:** add admin list/update/archive endpoints for every content model, then build the protected admin UI and media upload workflow.
3. **Production controls:** configure the provider environment, secrets, proxy trust, database/Redis, retention and backup policies, deployment approvals and rollback automation.
4. **Quality verification:** run the configured checks, expand coverage to at least 80% across production modules, complete SonarQube and dependency gates, accessibility audit, performance profiling, load testing and security review.
