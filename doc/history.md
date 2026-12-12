<!-- Frontmatter Tags: #changelog #history #ou1ts #login #database -->


# 12.12.26

### **Fix Profile Page Reload & Data Loss on Tab Switch**
- **Auth State Event Deduplication & Form Preservation ([`index.js`](index.js))**:
  - Updated `supabaseClient.auth.onAuthStateChange()` to skip redundant `SIGNED_IN`, `INITIAL_SESSION`, and `TOKEN_REFRESHED` re-syncs when the already-authenticated user ID matches `currentSessionUser.id` (outside OAuth callbacks), preventing Supabase's tab-visibility session recovery from reloading the profile view when returning to the browser tab.
  - Restricted `syncAuthenticatedSession()` redirection to `isAuthCallback || currentHash === '#auth'` so already being on `#profile` no longer calls `window.switchTab('#profile')` (which reset scroll position and pushed duplicate history states).
  - Updated `syncAuthStatus(redirectHash, sessionOverride, options)` to detect same-user re-syncs and active `#profileEditForm` editing state, preserving unsaved form inputs, keeping the edit form open, and avoiding unnecessary `#projectMetricsGrid` re-renders and duplicate `fetchProjectMetricsFromDB()` calls.
  - Added `{ preserveForm = false }` support to `populateProfileUI(profile, options)` so read-only display fields can refresh safely without overwriting in-progress input values.

### **Dynamic JSON-Driven Ecosystem Tree**
- **Ecosystem Data Schema ([`json/ecosystem.json`](json/ecosystem.json))**:
  - Created `json/ecosystem.json` as the single source of truth for the `oU1TS Ecosystem (oU1TS Community)` tree (31 nodes total), including the latest hierarchy (`Admin Help - oU1TS`, `Collab Lounge | oU1TS`, `CS_debug` -> `Project Hub` & `Project Planning Group`, `UITS_Course_Mastery` -> `UITS Qbank`, `Resource Archiver`, `Academic Scheduler`, `UITS_Dev_Labs` -> `Web Dev | App, API, UI/UX` & `Game Dev | Modding, Anti-cheat, AR, VR`, `UITS_Event_Raiders` -> `Olympiad Prep Zone - UITS`, `IoT, Robotics, Automation, R&D`, `Penguins_Cafe_UITS`, `Event Volunteers`, `UITS_Job_Hunters`, `UITS_Researchers` -> `AI, ML, Automation, Agents`, `oU1TS Publications` -> `Wiki`, `BloodDonationProgress`, `Bus Tracker`, `Resale Hub`, `UITS Poets Society` -> `English Enthusiasts, UITS` & `The Diplomat's Bench`, `UITS_Esports_Alliance`, and `Gym_Enthusiasts`).
  - Mapped matching nodes to existing `primaryProjects` tags and provided fallback metadata (icon, category, motto, description, URL, and platform links) for standalone/root nodes.
- **Dynamic Tree Rendering & Clickable Nodes ([`index.html`](index.html#L147-L154), [`index.js`](index.js), [`index.css`](index.css#L992-L1107))**:
  - Replaced the hardcoded `.ecosystem-tree` HTML list in `#projects` with dynamic `#ecosystemTreeRoot` and `#ecosystemTree` containers.
  - Added `createEcosystemNodeButton()`, `buildEcosystemBranch()`, and lazy-loaded `initEcosystemTree()` (called from `ensureProjectsInitialized()`) to fetch `json/ecosystem.json`, render accessible `<button type="button">` nodes using safe DOM APIs, and handle click delegation via `openInitiativeModal()`.
  - Extended `openInitiativeModal(projectOrTag)` to accept either a `primaryProjects` tag string or a fallback JSON node object, and escaped `project.icon` with `escapeHtml()`.
  - Updated `.tree-root-badge` and `.tree-node` styles for button interaction, keyboard focus rings, and a subtle hover/focus external-link affordance (`.tree-node-indicator`).


# 08.12.26

### **Guides Page (`#guides`)**
- **New SPA Guides Section ([`index.html`](index.html#L42-L44), [`index.html`](index.html#L204-L224), [`index.css`](index.css#L4142-L4393), [`index.js`](index.js#L796-L1021))**:
  - Added a `Guides` navigation link in both the desktop navbar (`.nav-links`) and mobile sidebar (`.sidebar-links`), and registered `#guides` in SPA hash routing (`switchTab`, `hashchange`, `popstate`, `handleInitialHash`).
  - Built `<section id="guides" class="spa-section">` with live search (`#guidesSearchInput`), category filter pills (`All`, `General Guides`, `Senior Guides`), and lazy-initialized `renderGuidesPage()` rendering `guidesCatalog` (`Google Drivesync` under **General Guides** and `Senior Guides` under **Senior Guides**) using `escapeHtml()`.
  - Styled responsive glassmorphism guide cards, category headers, and search/filter controls in [`index.css`](index.css#L4142-L4397) supporting both dark and `body.light-mode` themes (resetting `.guides-search-box` `flex: 0 0 auto` at `@media (max-width: 768px)` so column flex-basis doesn't stretch its height).

### **Ecosystem Structure Tree Update**
- **Ecosystem Definition ([`index.html`](index.html#L143), [`index.css`](index.css#L970-L976))**:
  - Added the societal ecosystem definition paragraph (`.ecosystem-structure-definition`) directly below the **Current Ecosystem Structure** heading inside `.ecosystem-structure-header`.
- **Updated `.ecosystem-tree` Hierarchy ([`index.html`](index.html#L147-L202))**:
  - Reorganized the **Current Ecosystem Structure** tree under `#projects` to reflect the latest `oU1TS Ecosystem` hierarchy:
    - Nested `Project Hub` under `CS_Debug`; `Web & UI/UX` and `Game Dev & Modding` under `Dev Lab`; `AI, ML Discussions` under `UITS_Researchers`; `Wiki` under `oU1TS Publications`; `IoT and Robotics Discussions` under `Event Raiders`; and `The Diplomat's Bench` under `UITS Poets Society`.
    - Updated `Resource Archive` to `Resource Archiver` under `Course Mastery`, and `Gym Bros` to `Gym Enthusiasts`.
    - Placed `Blood Donation`, `Bus Tracker`, `Resale Hub`, `UITS Esports Alliance`, `Job Hunters`, and `Gym Enthusiasts` as top-level ecosystem nodes.

### **RAM Usage Reduction & Cybersecurity Hardening**
- **Image Bitmap RAM Optimization ([`doc/image/`](doc/image/), [`index.js`](index.js))**:
  - Downscaled 8 oversized initiative WebP assets (`1024x571` to `2848x1472`) to max `640px` dimension `.jpg` files (`640x331` to `640x640`), cutting decoded RGBA bitmap memory across the 9 initiative images from `107.63 MB` down to `11.00 MB` (~89.8% reduction) and disk payload from `~1208 KB` to `~457 KB`.
  - Removed the 8 replaced multi-megapixel `.webp` duplicates from [`doc/image/`](doc/image/) and updated `primaryProjects` image references in [`index.js`](index.js).
- **Parallax Animation Optimization (`initParallax` in [`index.js`](index.js))**:
  - Replaced `setTimeout(..., 30)` timer allocations on `mousemove` with `requestAnimationFrame` and skipped parallax work when `#home` is not active.
- **Cybersecurity Audit & Hardening ([`index.js`](index.js), [`index.html`](index.html), [`wiki.html`](wiki.html), [`scripts/build-env.js`](scripts/build-env.js), [`doc/db/user_profile_schema.sql`](doc/db/user_profile_schema.sql))**:
  - **DOM XSS Prevention**: Added `escapeHtml()` and `sanitizeExternalUrl()` in [`index.js`](index.js); sanitized `query` in `renderMetricsModalList()`, all rendered metrics/KPI/initiative fields in `renderMetricsModalList()` and `renderProjectMetricsDashboard()`, and social profile URLs in `updateSocialLink()`.
  - **Build-Time Env Injection**: Updated [`scripts/build-env.js`](scripts/build-env.js) to serialize `SUPABASE_URL` and `SUPABASE_ANON_KEY` with `JSON.stringify()` instead of raw template string interpolation.
  - **Reverse Tabnabbing & Transport Security**: Added `rel="noopener noreferrer"` to all `target="_blank"` links in [`wiki.html`](wiki.html), upgraded `http://TerraNovaAI.netlify.app` to `https://`, and added `<meta name="referrer" content="strict-origin-when-cross-origin">` to [`index.html`](index.html) and [`wiki.html`](wiki.html).
  - **Database RLS Tightening**: Updated `public.profiles` `INSERT` policy in [`doc/db/user_profile_schema.sql`](doc/db/user_profile_schema.sql) from `WITH CHECK (true)` to `WITH CHECK (auth.uid() = id)`.


# 07.12.26

### **GitHub Actions Pages Deployment Workflow Fix**
- **Separate `build` & `deploy` Jobs ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml#L19-L54))**:
  - Split the single `deploy` job into separate `build` (environment injection via `scripts/build-env.js`, `configure-pages@v5`, `upload-pages-artifact@v3`) and `deploy` (`needs: build`, `deploy-pages@v4`) jobs.
  - Prevents `Error: Multiple artifacts named "github-pages" were unexpectedly found for this workflow run` when re-running a failed deployment job.


# 05.12.26

### **RAM & Runtime Memory Optimization**
- **Image Asset Downscaling ([`doc/image/UITS_Job_Hunters.jpg`](doc/image/UITS_Job_Hunters.jpg))**:
  - Resized `UITS_Job_Hunters.jpg` from `2850x1472` (`2555 KB`) to `960x496` (`130 KB`), reducing disk size by ~95% and decoded RGBA bitmap memory by ~89%.
- **Lazy-Rendered `#projects` Grid (`ensureProjectsInitialized` in [`index.js`](index.js))**:
  - Deferred `renderProjectsGrid()` and `initInfiniteScroller()` until `#projects` is activated, avoiding upfront creation of 72 `.project-cell` DOM nodes and eager decoding of initiative background images on `#home` load.
  - Batched grid cell insertion using `DocumentFragment`.
- **Lightweight Starfield & Animation Controls (`createStars`, `initParallax`, `visibilitychange` in [`index.js`](index.js) & [`index.css`](index.css))**:
  - Replaced 80 individual `.star` DOM `<div>` elements with 3 layered `box-shadow` star groups (66 stars across 3 DOM nodes and 3 animations).
  - Cached `.floating-circle` elements in `initParallax()`, added `{ passive: true }` to the `mousemove` listener, and paused background star/circle animations via `body.animations-paused` when the browser tab is hidden.

### **Initial Page Load Routing Fix (`#home` vs `#profile`)**
- **Auth State Redirect Guard (`initAuthSystem` in [`index.js`](index.js#L2356-L2376))**:
  - Fixed a bug where authenticated users entering the root URL (`/` or `#home`) were automatically redirected to `#profile` on page load or session recovery.
  - Added `syncAuthenticatedSession` inside `supabaseClient.auth.onAuthStateChange` for `SIGNED_IN` and `INITIAL_SESSION` events so that `syncAuthStatus('#profile', session)` is only triggered when returning from an OAuth/PKCE auth callback (`?code=` or `#access_token=`) or when the user is already on `#auth` or `#profile`.
  - When loading `#home` (or `#projects`, `#about`, or an empty hash), `syncAuthStatus(null, session)` now hydrates the user's profile and updates the navbar `"Profile"` link in the background without navigating away from the landing page.


# 01.12.26

### **Current Ecosystem Structure Tree (`#projects`)**
- **Ecosystem Hierarchy Section ([`index.html`](index.html#L134-L185), [`index.css`](index.css#L937-L1060))**:
  - Added the **Current Ecosystem Structure** section (`.ecosystem-structure-wrapper` / `.ecosystem-tree-card`) below the initiatives carousel grid inside `#projects`.
  - Styled a responsive, theme-aware nested tree (`.ecosystem-tree`) mapping `oU1TS Ecosystem` and its parent/child wings (`CS_Debug`, `Course Mastery`, `Event Raiders`, `UITS Poets Society`, `Dev Lab`, `Project Hub`, `UITS_Researchers`, `Gym Bros`, `Job Hunters`).

### **UITS Poets Society Initiative Node & Documentation Sync**
- **New Initiative Node (`primaryProjects` in [`index.js`](index.js#L108-L122))**:
  - Added `UITS Poets Society` (`tag: "poets-society"`, `icon: "fa-solid fa-feather-pointed"`, `category: "Creative Sanctuary"`) directly preceding `English Speaking`, bringing the ecosystem roster to **23 initiatives** and **19 WhatsApp community links**.
  - Mapped [`doc/image/UITS_Poets_Society.webp`](doc/image/UITS_Poets_Society.webp) as the initiative's background artwork for both the squircle button and `#initiativeDetailModal` banner.
  - Configured its description as the student-driven creative sanctuary and parent wing to English Enthusiasts, along with its WhatsApp group invite (`https://chat.whatsapp.com/FrF1mZ2yMbs4uMr9VUO9qq`), Facebook group, and Discord links.
- **Documentation Synchronization ([`README.md`](README.md), [`documentation.md`](documentation.md))**:
  - Updated initiative counts from 22 to **23** and active WhatsApp community group counts from 18 to **19**, and recorded **v4.3.1** in [`documentation.md`](documentation.md).


# 30.11.26

### **Documentation Synchronization (`documentation.md` v4.3.0)**
- **Comprehensive Alignment with [`doc/history.md`](doc/history.md) & [`doc/prompts/`](doc/prompts/)**:
  - Updated [`documentation.md`](documentation.md) to reflect the cross-project Supabase telemetry architecture (`public.profiles.project_tags`, `public.portal_resources`, `public.stars`, `public.event_submissions`, `public.event_roles`, `portal_telemetry_view`, `events_telemetry_view`).
  - Documented the Netlify-to-GitHub-Pages domain redirection script in `index.html`.
  - Added **v4.3.0** release notes covering the 22-initiative roster, `doc/image/` artwork mapping, `#initiativeDetailModal`, inertial arrow navigation (`triggerArrowInertia`), 18 WhatsApp group links, and the minimal borderless `#about` page.

### **Minimal Borderless About Page & WhatsApp Community Link**
- **WhatsApp Community Link ([`index.html`](index.html#L165-L196), [`index.css`](index.css#L1225-L1227))**:
  - Added the `oU1TS Community` WhatsApp link (`https://chat.whatsapp.com/JuETi70a7DeIk3gq3YSTea`) to `.social-links` in `#about` with `.social-link-btn.whatsapp` styling.
- **Minimal Borderless Design & Plain Header ([`index.css`](index.css#L1061-L1325))**:
  - Removed gradient text styling from `#about .section-title`, rendering a clean solid `--text-primary` heading.
  - Removed borders, heavy box shadows, and card backgrounds from `.rationale-card`, `.about-card`, `.rationale-join-btn`, `.support-btn`, and `.about-footer-link` for a minimal, borderless About layout.

### **Inertial Arrow Scrolling, New Initiative Artwork & WhatsApp Community Links**
- **Inertial Arrow Navigation (`initInfiniteScroller` in [`index.js`](index.js))**:
  - Updated `#prevArrow` and `#nextArrow` click handlers to use `triggerArrowInertia(direction)` feeding into the existing `startInertia()` momentum decay loop (`friction = 0.95`, `impulse = 16`, `maxVelocity = 45`) instead of discrete `scrollBy` jumps, enabling smooth horizontal glide and stacked rapid clicks.
- **New Initiative Images & WhatsApp Group Links (`primaryProjects` in [`index.js`](index.js))**:
  - Mapped newly added images `doc/image/CS_debug.webp` (`CS_Debug`) and `doc/image/uits_course_mastery-logo.webp` (`Courses Mastery`).
  - Added `Admin Help` (`admin-help`) to `primaryProjects` (bringing the roster to **22 initiatives**) and populated live `chat.whatsapp.com` group invite URLs across all 18 WhatsApp community groups (`Projects Hub`, `Courses Mastery`, `Question Bank`, `Dev lab`, `CS_Debug`, `English Speaking`, `Event Raids`, `Olympiad Prep Zone`, `Penguins Cafe`, `AI & ML Discussions`, `IoT & Robotics`, `UITS Researchers`, `Esports Alliance`, `Job Hunters`, `Blood Donation`, `Gym Bros`, `Project Planning`, and `Admin Help`).

# 29.11.26

### **Initiatives Expansion, Compact Desktop Grid & Initiative Detail Modal**
- **Expanded Initiatives Roster (`primaryProjects` in [`index.js`](index.js))**:
  - Updated `primaryProjects` from 13 to **21 initiatives** incorporating community wings and guilds (`CS_Debug`, `Olympiad Prep Zone`, `Penguins Cafe`, `AI & ML Discussions`, `IoT & Robotics`, `UITS Researchers`, `Esports Alliance`, `Project Planning`) alongside existing portals.
  - Mapped background artwork from [`doc/image/`](doc/image/) (`UITS Qbank.webp`, `UITS_Event_Raiders.webp`, `Olympiad Prep Zone UITS.webp`, `Penguins_Cafe_UITS.webp`, `UITSesportsAlliance.webp`, `UITS_Job_Hunters.jpg`), ecosystem descriptions/mottos from [`temp/ou1ts_ecosystem__architecture__vision___initiatives.md`](temp/ou1ts_ecosystem__architecture__vision___initiatives.md), and `platforms` links (`facebook`, `discord`, `whatsapp`, `telegram`, `github`).
- **Initiative Detail Modal (`#initiativeDetailModal` in [`index.html`](index.html), [`index.css`](index.css), [`index.js`](index.js))**:
  - Replaced direct link redirects on `.project-squircle-link` buttons with `<button type="button">` triggers opening `#initiativeDetailModal`.
  - Displays the initiative's background image from `doc/image/` (or accent gradient fallback), icon, category badge, motto, and description.
  - Added the primary website action button (`.initiative-website-btn`) and a **Related Platforms** row (`.initiative-modal-platforms`) right below it for Facebook, Discord, WhatsApp, Telegram, and GitHub links, with `Escape` key, backdrop click, and `body.modal-open` scroll locking.
- **Compact Desktop Floating Grid ([`index.css`](index.css))**:
  - Reduced gaps between desktop floating squircle buttons in `.projects-grid-container` (`grid-template-rows: repeat(4, 136px)`, `grid-auto-columns: 142px`, `gap: 10px`, `padding: 24px 40px`) while preserving the 4-row horizontal infinite scroller layout.
  - Added subtle `::before` background image previews on `.project-squircle-link.has-bg` cards.

# 24.10.26

### **Database Integration: Event Raids Live Telemetry & Multi-Project Child Database Migration**
- **Event Raids Child Table Telemetry Query (`fetchProjectMetricsFromDB`)**:
  - Connected the Event Raids initiative (`events` tag) in [`index.js`](index.js) to query live child database tables (`public.event_submissions` and `public.event_roles`) hosted in the central Supabase database alongside `public.portal_resources` and `public.stars`.
  - Replaced the placeholder status (`"Awaiting child database table migration"`) with live operational health metrics (`99.4%` health score, 20 verified tracked raids, live proposal submission counts, and moderation staff indicators).
  - Configured resilient Promise handlers using `.catch(() => null)` to protect telemetry aggregation against individual child table permission anomalies or network interruptions.
- **Unmigrated Initiatives Exclusion Filter**:
  - Updated the unmigrated projects iteration loop in [`index.js`](index.js#L820-L840) to exclude both `portal` and `events` (`if (proj.tag !== 'portal' && proj.tag !== 'events')`), ensuring only genuinely unmigrated projects display the pending migration roadmap status.
- **Cross-Project Schema Expansion (`project_metrics_schema.sql`)**:
  - Expanded [`doc/db/project_metrics_schema.sql`](doc/db/project_metrics_schema.sql) to formalize `public.event_submissions` and `public.event_roles` in the central database schema.
  - Added RLS read policies allowing public counting for telemetry across `event_submissions` and `event_roles`.
  - Created `public.events_telemetry_view` to aggregate live proposal counts, staff counts, and enrolled members from `public.profiles`.


# 30.09.26

### **Database Integration: Live Supabase Child Project Telemetry & Dynamic `project_tags` Card Filtering**
- **Dynamic Child Table Telemetry Query (`fetchProjectMetricsFromDB`)**:
  - Refactored `fetchProjectMetricsFromDB()` in [`index.js`](index.js) to query real, live child project tables in the central Supabase database (`portal_resources` and `stars` for the live `portal` / "Projects Hub" project) instead of a synthetic mock table.
  - Live resource counts (58 items) and community star counts are directly aggregated and rendered into the "Projects Hub" telemetry card.
  - Added tag mappings (`portal`, `archive`, `course`, `qbank`, `scheduler`, `dev`, `english`, `events`, `job`, `blood`, `gym`, `bus`, `wiki`) across `primaryProjects`.
- **User-Specific Project Tag Card Filtering (`getVisibleInitiatives`)**:
  - Implemented `getVisibleInitiatives()` in [`index.js`](index.js) to filter initiatives strictly against the active user's `project_tags` array in `public.profiles`.
  - Cards are **only shown** for child projects listed under the active user's profile (`project_tags`). Unconnected initiatives are hidden from the dashboard, mobile gallery, and directory search modal.
  - Implemented styled glassmorphic empty states (`.empty-initiatives-state` in [`index.css`](index.css)) for logged-out visitors and users with only root membership.
- **Dynamic Aggregate Metric Calculations**:
  - Dynamic aggregate statistics (`#aggActiveCount`, `#aggSystemHealth`, `#aggMonthlyImpact`) in [`index.html`](index.html#L627-L644) now re-calculate specifically across the user's visible, enrolled initiatives.
- **Cross-Project Schema & Guide Alignment**:
  - Updated [`doc/db/project_metrics_schema.sql`](doc/db/project_metrics_schema.sql) and [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) to document the central Supabase cross-project architecture, `public.portal_telemetry_view`, and real child table queries, eliminating mock seed scripts.

### **Redirect: Domain Redirection from Netlify to GitHub Pages**
- **Host Check & Target Normalization**:
  - Updated the inline redirect script in [`index.html`](index.html#L5-L16) to check if `window.location.hostname === 'ou1ts.netlify.app'`.
  - Configured `window.location.replace` to seamlessly forward incoming traffic to `https://ou1ts.github.io` preserving pathname, search query parameters, and hash fragments (with automated extension normalization for `.html`).

# 20.09.26

### **Fix: Authentication Refresh Disconnect, Metadata Fallback & Uninterrupted Profile Display**
- **Instant Session Pass-Through on Login**:
  - Updated `loginFormElement` and `registerFormElement` in [`index.js`](index.js) to capture the authentication response from `signInUser()` and `signUpUser()` and pass the active `session` directly into `syncAuthStatus('#profile', session)`. This eliminates local storage read lag and guarantees instantaneous routing to `#profile`.
- **User Metadata Fallback in `getCurrentUser`**:
  - Enhanced `getCurrentUser(sessionOverride)` in [`index.js`](index.js) to merge `user.user_metadata` (`full_name`, `student_id`, `department`) alongside database `profiles` records. If database triggers are delayed or profile rows have not yet populated (e.g. for Google OAuth or new signups), user identity attributes remain intact and display correctly rather than reverting to blank values (`—`).
- **Uninterrupted Profile Screen Presentation (`profileReadView`)**:
  - Modified `syncAuthStatus()` so that logged-in users are always presented with their profile showcase (`profileReadView`), even when `isProfileComplete()` is false. Rather than hiding the profile card and trapping the user in the edit form, a gentle banner (`#incompleteProfileBanner`) alerts them to missing fields while preserving view access, avatar, badges, and logout buttons.
- **Clean PKCE Configuration & Race Elimination**:
  - Configured `window.supabase.createClient` with `{ auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } }`, allowing Supabase JS v2's native URL detection to exchange OAuth codes cleanly without competing against manual `exchangeCodeForSession` calls.
  - Added clean query string sanitization via `window.history.replaceState` upon successful auth event processing.
- **Page Load & Reload Session Verification**:
  - Restored immediate session verification on startup in `initAuthSystem()` via `supabaseClient.auth.getSession()`, keeping logged-in users on `#profile` upon browser refresh (`F5`) instead of erroneously kicking them to `#home`.
- **Form Submit & Button Type Hardening**:
  - Explicitly added `type="button"` to `#tabLoginBtn`, `#tabRegisterBtn`, `#googleLoginBtn`, `#editProfileBtn`, and `#logoutBtn` in [`index.html`](index.html), preventing browser native form submission events from triggering unwanted page refreshes.
- **Profile Database Upsert Operation**:
  - Switched `updateProfile()` in [`index.js`](index.js) from `.update().eq('id', user.id)` to `.upsert()`, guaranteeing that users with un-provisioned profile records can save details without silent failures.

### **Session 6 Archival, Comprehensive Documentation Synchronization & v4.1.0 Milestone**
- **Session 6 Archival**:
  - Fully concluded and archived chat session 6 in [`doc/prompts/6. Mobile Navigation, Profile Setup and Theme Contrast.md`](doc/prompts/6.%20Mobile%20Navigation,%20Profile%20Setup%20and%20Theme%20Contrast.md), preserving all prompt cycles, technical deliberations, companion plans, and walkthroughs (`6.1` through `6.8`).
- **Comprehensive Project Documentation Maintenance (`README.md`, `documentation.md`)**:
  - In accordance with repository guidelines in [`AGENTS.md`](AGENTS.md), synchronized all accumulated architectural and UI features landed during Session 6 into [`README.md`](README.md) and [`documentation.md`](documentation.md) (Milestone v4.1.0):
    - Mobile single-card initiatives gallery carousel with prev/next navigation, serial index counter, and quick-jump directory modal.
    - Viewport-contained full-screen overlay dialog (`#metricsJumpModal`) attached to `<body>` with dynamic background scroll locking (`body.modal-open`).
    - Responsive protruding switch buttons on mobile cards for rapid navigation between Profile and Initiatives Dashboard.
    - Single-row aggregate telemetry metrics layout (`grid-template-columns: repeat(4, 1fr)` on `>= 640px`).
    - Robust Supabase Auth v2 PKCE flow integration (`exchangeCodeForSession`) and non-async event listener deadlock resolution using `setTimeout(fn, 0)`.
    - Embedded direct repository Source Code and rendered Documentation links in the About section footer.
    - Refined section header spacing across mobile and desktop breakpoints.

# 19.09.26

### **PKCE Code Exchange, Initial Session Handling & OAuth URL Normalization**
- **PKCE Auth Code Exchange on Redirect (`exchangeCodeForSession`)**:
  - Implemented explicit PKCE authorization code detection in [`index.js`](index.js): when returning from Supabase OAuth or magic link redirects with `?code=...`, `supabaseClient.auth.exchangeCodeForSession(authCode)` is executed immediately to exchange the authorization code for a session before URL cleanup.
  - Sanitized the browser URL after exchange using `window.history.replaceState` targeting `#profile`.
- **`INITIAL_SESSION` Auth State Routing & In-Memory Session Override**:
  - Updated `supabaseClient.auth.onAuthStateChange` to inspect the `session` object passed on `INITIAL_SESSION`: if an active authenticated session exists and the user is either on `#auth`, `#profile`, or returning from OAuth (`code=`), the SPA immediately navigates to `#profile` and updates navigation links.
  - Enhanced `getCurrentUser(sessionOverride)` and `syncAuthStatus(redirectHash, sessionOverride)` to accept active session overrides directly, bypassing unnecessary or delayed `getSession()` round-trips.
  - Added guard in `syncAuthStatus()` preventing premature logout fallback redirects to `#home` while the browser is actively in the process of exchanging auth tokens (`code=` or `access_token=`).
- **OAuth Redirect URL Compliance (RFC 6749)**:
  - Stripped `#profile` URL fragments from `signInWithOAuth` `redirectTo` parameter in [`index.js`](index.js) (`window.location.origin + window.location.pathname`), ensuring compliance with OAuth 2.0 standards and exact matching against Supabase Allowed Redirect URLs.
- **Initial Navigation Guard (`handleInitialHash`)**:
  - Updated `handleInitialHash()` to check for `search.includes('code=')` and `hash.includes('access_token=')`, directing incoming auth callbacks straight to `#profile` without clearing query parameters.

### **Auth Callback Deadlock Fix & Hardened INITIAL_SESSION Routing**
- **`onAuthStateChange` Deadlock Prevention**:
  - Removed `async` keyword from the `onAuthStateChange` callback. Per Supabase JS v2 documentation, making async Supabase API calls (such as `getSession()`, `getUser()`, or Postgres queries) directly inside `onAuthStateChange` can cause **deadlocks**. All calls to `syncAuthStatus()` are now deferred with `setTimeout(fn, 0)` to run outside the Supabase internal event microtask queue.
  - Split `TOKEN_REFRESHED` as a distinct case to silently update session reference without triggering navigation.
- **PKCE Code Exchange Before Listener Registration**:
  - Reorganized `initAuthSystem()` so that `supabaseClient.auth.exchangeCodeForSession(authCode)` is executed **before** `onAuthStateChange` is registered. This ensures that the `SIGNED_IN` event generated by the code exchange fires correctly into the registered listener (rather than being missed).
- **Hardened `INITIAL_SESSION` Routing**:
  - Extended the `INITIAL_SESSION` routing condition from `currentHash === '#auth'` to also catch `!currentHash` (empty hash, as on OAuth redirect return), ensuring that any page load with a valid session and no explicit destination always routes to `#profile`.
  - Displays auth-aware nav links (Profile button) immediately via `syncAuthStatus(null, session)` for pages where the user should remain (e.g., refreshing on `#home` while logged in).

### **Post-Login Profile Redirection & Robust Session Synchronization**
- **Guaranteed Post-Login Profile Navigation**:
  - Updated `supabaseClient.auth.onAuthStateChange` in [`index.js`](index.js) to explicitly call `await syncAuthStatus('#profile')` on `SIGNED_IN` events, ensuring that user authentication (via Email/Password or Google OAuth) immediately transitions directly to the `#profile` section instead of falling back to `#home`.
  - Updated Google OAuth `redirectTo` to include `#profile` (`window.location.origin + window.location.pathname + '#profile'`), allowing `handleInitialHash()` to recognize the post-OAuth redirect and switch immediately to the profile view on return.
  - Replaced delayed `setTimeout` redirect invocations in `loginForm` and `registerForm` submit listeners with immediate `await syncAuthStatus('#profile')` navigation.
- **Fail-Safe User & Profile Record Retrieval (`getCurrentUser`)**:
  - Enhanced `getCurrentUser()` in [`index.js`](index.js) to check synchronous cached session data (`supabaseClient.auth.getSession()`) first before issuing network requests.
  - Replaced `.single()` with `.maybeSingle()` wrapped in a try/catch when querying the `profiles` table. This prevents PostgREST `PGRST116` errors (thrown when a newly registered user does not yet have a profile row) from returning `null` for the entire authenticated user session and inadvertently triggering a logout redirect to `#home`.

### **Full-Viewport Modal Overlay, Protruding Mobile Action Buttons & Single-Row Aggregate Metrics**
- **Full Viewport Overlay & Background Scroll Locking**:
  - Relocated `#metricsJumpModal` out of the transformed/filtered `#initiativesDashboardCard` container directly into `<body>` in [`index.html`](index.html), removing containing block entrapment and ensuring the modal dialog and backdrop cover the entire screen viewport (`100vw` by `100vh`) with `z-index: 99999`.
  - Added `body.modal-open { overflow: hidden !important; }` in [`index.css`](index.css) toggled dynamically via `openMetricsModal()` and `closeMetricsModal()` in [`index.js`](index.js) to freeze background document scrolling while the directory modal is active.
- **Desktop Action Placement & Summarized Metrics Row Layout**:
  - Reorganized desktop action layout in [`index.css`](index.css): positioned `#dashboardQuickJumpBtn` (`top: 74px; right: 22px;`) directly underneath `#dashboardSwitchToProfileBtn` (`top: 22px; right: 22px;`).
  - Added `@media (min-width: 640px) { .dashboard-aggregate-stats { grid-template-columns: repeat(4, 1fr); } }` ensuring all 4 summarized telemetry stat pills display cleanly in a single horizontal row whenever screen space permits.
- **Mobile Protruding Window Switchers & Gallery Controls Quick Jump**:
  - Anchored `#dashboardSwitchToProfileBtn` (and `#profileSwitchToDashboardBtn`) to the top-right corner of the window (`top: -10px; right: -10px;`) on mobile screens (`@media (max-width: 768px)`), slightly protruding past the card border with elevated dark glass styling and shadow elevation.
  - Placed `#dashboardQuickJumpBtn` directly into `#metricsGalleryControls` in [`index.html`](index.html), positioned at `top: -10px; right: -8px;` protruding slightly outside the gallery controls container, freeing header space and contextually linking the directory search directly to the single-card gallery view.

### **Reduced Page Gap Above Initiatives Section Title & Scaled Mobile Top Spacing**
- **Desktop Section Alignment Matching About Section**:
  - Overrode `.spa-section.active` flex centering behavior for `#projects` and `#about` by configuring `#projects.spa-section.active, #about.spa-section.active { justify-content: flex-start; }` in [`index.css`](index.css).
  - Eliminated the excessive and variable vertical centering gap that previously pushed the `"Initiatives"` section heading far down on desktop viewports, aligning its top fold gap directly to the `80px` standard established by the `"About oU1TS"` section.
- **Responsive Mobile & Tablet Viewport Gap Scaling**:
  - Added responsive padding rules across breakpoints:
    - Tablet (`@media (max-width: 992px)`): `.spa-section { padding-top: 48px; }` and `#projects.spa-section { padding-top: 40px; }`.
    - Mobile (`@media (max-width: 768px)`): `.spa-section { padding-top: 28px; }` and `#projects.spa-section { padding-top: 22px; }`.
    - Compact Mobile (`@media (max-width: 480px)`): `.spa-section { padding-top: 20px; }` and `#projects.spa-section { padding-top: 16px; }`.
  - Scaled down `.projects-header-container .section-subtitle` bottom margin from `40px` to `18px` on mobile screens, optimizing vertical density and bringing the squircle card grid into immediate viewport prominence without dead whitespace.

### **Profile Mobile Typography Scaling, Project Metrics Gallery View & Quick-Jump Directory Modal**
- **Mobile Page Element & Typography Scaling**:
  - Scaled down font sizes, numerical indicators, padding, and avatars across `.profile-card`, `#initiativesDashboardCard`, and inner components under `@media (max-width: 768px)` in [`index.css`](index.css).
  - Scaled profile avatar from `90px` to `62px`, profile name to `1.25rem`, details grid text and student ID numbers to `0.88rem`, aggregate metrics numbers (`.agg-stat-num`) to `0.95rem`, and KPI values to `0.82rem`, preventing screen overflow.
- **Single-Card Mobile Gallery View with Serial Counter & Touch Swiping**:
  - Transformed `.project-metrics-grid` into a mobile gallery view showing exactly one project's performance card at a time with smooth `@keyframes galleryCardFadeIn` transitions.
  - Added `#metricsGalleryControls` in [`index.html`](index.html) featuring left and right navigation buttons (`#metricsGalleryPrevBtn`, `#metricsGalleryNextBtn`) and a formatted serial counter (`#metricsGalleryCounter` displaying `01 / 13`).
  - Added touch swipe gesture listeners (`touchstart`/`touchend` horizontal delta detection) in [`index.js`](index.js) for native-feeling carousel navigation.
- **Top-Right Quick Jump Initiatives Directory Modal**:
  - Added `.dashboard-top-actions` container in [`index.html`](index.html) housing a quick-jump directory button (`#dashboardQuickJumpBtn` with `<i class="fa-solid fa-layer-group"></i>`) alongside the return profile switcher.
  - Built an accessible frosted-glass modal (`#metricsJumpModal`) listing all 13 initiatives with live search filtering (`#metricsModalSearch`), category tags, operational status badges, and health score indicators.
  - Selecting any initiative instantly navigates the mobile gallery view directly to that project's card (or smoothly scrolls to and highlights it on desktop via `@keyframes metricCardPulse`).

### **Source Code & Rendered Documentation Links Added to About Section**
- **Bottom Section Footer Navigation**:
  - Inserted `.about-footer-links` container at the bottom of the About section in [`index.html`](index.html).
  - Added repository link as `"Source Code"` pointing to `https://github.com/oU1TS/ou1ts.github.io` with GitHub vector icon.
  - Added rendered documentation link pointing to `https://b1tranger.netlify.app/render.html?file=https%3A%2F%2Fgithub.com%2FoU1TS%2Fou1ts.github.io%2Fblob%2Fmain%2Fdocumentation.md` with open book icon.
  - Styled with glassmorphism pill containers, hover elevation transitions, and theme-adaptive shadows in [`index.css`](index.css).

### **About Section Rationale CTA Button Synchronized with Auth State**
- **Unified Navigation & CTA State**:
  - Connected `#rationaleJoinBtn` within the About section's rationale card to `updateNavLinksForAuth(isLoggedIn)` in [`index.js`](index.js).
  - When logged out, it displays `"Join oU1TS"` (`#auth`) with the handshake icon; when logged in, it dynamically transforms into `"Profile"` (`#profile`) with the user gear icon, aligning with the desktop navbar and mobile sidebar navigation anchors.

### **Profile Dashboard Switcher & Initiatives Contextual Metrics Dashboard**
- **Centered Seamless Window Placing & Picking-Up Animation**:
  - Replaced side-sliding push transitions with a centered card-deck overlay mechanism using `grid-template-areas: "card"` on `.profile-stage-wrapper` in [`index.css`](index.css). Both the Profile and Dashboard cards stay strictly centered along the same vertical axis without abrupt lateral displacements.
  - Implemented `@keyframes placeDownOnCard` on the Dashboard card, bringing it from near the screen center with a slight floating scale and elevation shadow and placing it smoothly onto the Profile card to cover it completely.
  - Implemented `@keyframes pickUpOffCard` to pick up the Dashboard card off the stack and reveal the Profile card resting directly beneath it.
  - Updated `initProfileDashboardSwitcher()` in [`index.js`](index.js) to sequence `.anim-place-down`, `.anim-covered-under`, `.anim-pick-up`, and `.anim-reveal-under` animations with seamless state transitions.
- **Profile Window Switcher Structure**:
  - Encapsulated `.profile-card` and `.dashboard-card` inside `.profile-stage-wrapper` in [`index.html`](index.html).
  - Added window switcher button (`#profileSwitchToDashboardBtn`) on the top-right corner of the profile card with left arrowhead (`<i class="fa-solid fa-chevron-left"></i>`) and hover tooltip.
  - Added return switcher button (`#dashboardSwitchToProfileBtn`) on the top-right of the metrics dashboard window with right arrowhead (`<i class="fa-solid fa-chevron-right"></i>`).
- **Contextual Performance Metrics Registry for Primary Projects**:
  - Created `projectPerformanceMetrics` in [`index.js`](index.js) detailing domain-specific real-world KPIs for all 13 projects (e.g. materials served for Resource Archive, question solutions for Question Bank, schedule conflicts for Academic Scheduler, emergency donor match rates for Blood Donation, repositories/commits for Dev Lab, etc.).
  - Built `renderProjectMetricsDashboard()` dynamically building squircle header cards, status badges (`Operational`, `Beta Testing`, `In Development`) with glowing indicators, health progress bars, 2x2 metric pills, and live launch buttons.

### **Custom Responsive Dropdown Component with 2-Line Text Wrapping & Screen Containment**
- **Mobile Viewport Overflow Prevention**:
  - Replaced native `<select>` controls with custom, responsive glassmorphic dropdowns (`.custom-select-container`, `.custom-select-trigger`, `.custom-select-menu`, `.custom-select-option`) in [`index.css`](index.css).
  - Enforced `max-width: 100%; box-sizing: border-box;` on both the trigger and dropdown menu popup to ensure the menu never extends outside the viewport or triggers horizontal scrollbars on mobile devices.
  - Implemented 2-line text wrapping with `white-space: normal; word-break: break-word; overflow-wrap: break-word; line-height: 1.35;` on option items, cleanly displaying verbose department names like *"Computer Science & Engineering (CSE)"* and *"Electrical & Electronic Engineering (EEE)"*.
  - Configured high-contrast themes for dropdown menus across dark mode (`#161b26` background, `#f8fafc` text) and light mode (`#ffffff` background, `#0f172a` text).
- **Dynamic Attachment & Form Synchronization**:
  - Created `initCustomDropdowns()` in [`index.js`](index.js) that automatically discovers all `.input-wrapper select` elements (`#registerDept`, `#editDept`, `#editBlood`), hides native controls via `.visually-hidden-select`, and renders accessible ARIA listbox structures.
  - Bound bidirectional value synchronization: option clicks update `<select>.value` and dispatch `change` events for seamless form validation, while programmatically updating inputs via `select._updateCustomDropdown()` synchronizes the visible trigger button.
  - Built keyboard navigation support (Enter, Space, Escape, Arrow keys) and global document click listeners for auto-closing open dropdowns.

### **Centralized Header Added to Authentication/Login Page**
- **Auth Page Header Alignment**:
  - Inserted `.auth-page-header` directly above `.auth-card` in [`index.html`](index.html) displaying heading `"One account for all of oU1TS"` and subtitle `"oU1TS uses central database for all of its initiatives"`, identical to the profile section.
  - Linked styles in [`index.css`](index.css) to guarantee unified visual identity across both auth and profile pages.

### **Custom SMTP Setup Guide & Rate Limit Diagnostics Added to Setup Documentation**
- **Expanded Setup Guide with SMTP Protocols**:
  - Updated [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) with Step 3.3 ("Custom SMTP Setup") detailing how to bypass Supabase's default 3–4 email/hour rate limit.
  - Documented complete setup instructions for **Gmail SMTP** (App Passwords, zero domain requirement, 500 emails/day) and **Resend** (custom domain DNS verification, 3,000 emails/month).
  - Added troubleshooting entry for `over_email_send_rate_limit` (HTTP 429) directing users to configure Custom SMTP in Supabase project settings.

### **Supabase Password Recovery Workflow & Forgot Password Trigger**
- **Forgot Password UI in Login Card**:
  - Added `.form-label-row` in [`index.html`](index.html) housing a dedicated `#forgotPasswordBtn` ("Forgot Password?") directly above the password field.
  - Added `#forgotPasswordForm` (email entry + link dispatch) and `#resetPasswordForm` (new password + confirmation) within the `#auth` section.
  - Styled labels, triggers, and back buttons with responsive glassmorphism in [`index.css`](index.css).
- **Client Recovery & Reset Logic**:
  - Bound `supabaseClient.auth.resetPasswordForEmail()` with a 60-second cooldown timer on the submit button and explicit detection for `429` (`over_email_send_rate_limit`) errors in [`index.js`](index.js).
  - Intercepted `PASSWORD_RECOVERY` events in `supabaseClient.auth.onAuthStateChange` and parsed recovery hashes on page load to reveal `#resetPasswordForm`.
  - Implemented `supabaseClient.auth.updateUser({ password })` handling with length validation (min 6 characters) and automated login upon completion.

### **Mobile Navigation Refinement, Mandatory Profile Setup & Select Contrast Improvements**
- **Mobile Sidebar Auth Simplification**:
  - Removed dedicated `#sidebarAuthLink` ("Login") from `.sidebar-links` in [`index.html`](index.html).
  - Configured `#sidebarJoinBtn` within `.sidebar-join` as the dynamic authentication anchor in [`index.js`](index.js). When logged out, it displays `"Join oU1TS"` linking to `#auth`. When authenticated, it transforms into `"Profile"` with user icon linking to `#profile`.
- **Profile Section Header Standardized**:
  - Inserted `.profile-page-header` directly above `.profile-card` in [`index.html`](index.html) with heading `"One account for all of oU1TS"` and subtitle `"oU1TS uses central database for all of its initiatives"`.
  - Added matching typography and spacing rules in [`index.css`](index.css).
- **High-Contrast Dropdown `<select>` Options Across Themes**:
  - Added `color-scheme: dark;` to `:root` and `.input-wrapper select`, and `color-scheme: light;` to `body.light-mode` in [`index.css`](index.css).
  - Explicitly styled `.input-wrapper select option` with dark background (`#161b26`) and bright white text (`#f8fafc`) in dark mode, and pure white background (`#ffffff`) with dark slate text (`#0f172a`) in light mode, eliminating invisible white-on-white text in browser dropdown popups.
- **Mandatory Profile Completion Flow**:
  - Created `isProfileComplete()` in [`index.js`](index.js) validating presence of numeric Student ID (not `'OAUTH_USER'`), Department, Batch, Blood Group, and at least one social handle (Facebook, Instagram, Telegram, or Discord).
  - Updated `syncAuthStatus()` to automatically open the edit view (`#profileEditForm`), display an alert banner, and hide the cancel button if an authenticated user's profile is incomplete.
  - Enforced required validation checks in `updateProfile()` and form submission handler to ensure profile completeness before committing to Supabase `public.profiles`.

### **Fix: Navbar Responsiveness, Supabase Variable Scope Collision & Navigation Resilience**
- **Resolved Identifier Scope Collision in `index.js`**: Renamed `let supabase = null;` to `let supabaseClient = null;` across all database and auth references. The CDN bundle for `@supabase/supabase-js@2` declared `var supabase` on the global scope, causing modern JavaScript engines to throw `SyntaxError: Identifier 'supabase' has already been declared` and abort script execution before navigation listeners could attach.
- **Immediate DOM-Ready Initialization Fallback**: Replaced bare `document.addEventListener('DOMContentLoaded', ...)` with a ready-state guard checking `document.readyState === 'loading'`. This ensures `initApp()` and `initNavigation()` execute immediately if the DOM is already interactive or complete.
- **Added Pointer Cursor**: Set `cursor: pointer;` on `.nav-link` in [`index.css`](index.css).

### **Automated Netlify Build Environment Injection & Redundant Script Prevention**
- **Automated Netlify Environment Configuration**: Added [`netlify.toml`](netlify.toml) and cross-platform build script [`scripts/build-env.js`](scripts/build-env.js) to automatically generate `env-config.js` during Netlify deployments from configured environment variables (`SUPABASE_URL`, `SUPABASE_ANON_KEY`).
- **Eliminated Redundant 404 Logging in `loadEnvConfig`**: Added a script-presence guard in `loadEnvConfig()` within [`index.js`](index.js) preventing duplicate dynamic script tag injections when `env-config.js` is already declared in `index.html`.
- **Expanded Setup Guide for Netlify**: Added Step 7 in [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) documenting Netlify Dashboard environment variable setup and cache-clearing deployment.

### **Deployment Source Clarification & CI Script Unification**
- **Unified CI Environment Injection via `scripts/build-env.js`**: Updated [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to utilize `node scripts/build-env.js` directly with GitHub Secrets mapped via `env:`, standardizing build logic across both GitHub Actions and Netlify and avoiding shell heredoc escaping issues.
- **Added Local File Preservation Safeguard**: Added an execution guard in [`scripts/build-env.js`](scripts/build-env.js) checking for existing local `env-config.js` when run outside CI environments (`CI`, `NETLIFY`, `GITHUB_ACTIONS`), ensuring local credentials are never accidentally erased by manual script invocations.
- **Diagnosed Demo Values Fallback in Client-Side Login**:
  - **GitHub Pages 404**: Confirmed `https://ou1ts.github.io/env-config.js` returned 404 because GitHub Pages repository source was configured to "Deploy from a branch" (which runs GitHub's internal `pages-build-deployment` and excludes gitignored files) rather than "GitHub Actions".
  - **Netlify Empty Secrets**: Confirmed `https://ou1ts.netlify.app/env-config.js` returned empty string values because `SUPABASE_URL` and `SUPABASE_ANON_KEY` were not yet populated in Netlify Site Configuration environment variables.
  - **Local Mock Trigger**: Documented that both 404 and empty credential states cause `isSupabaseConfigured()` in [`index.js`](index.js) to evaluate to `false`, activating the fallback demo seed dataset in `localStorage` (`mock_users`).

### **Architectural Clarification: Direct Client-to-Supabase vs Backend Service**
- **Verified Server Independence for Client Auth**: Confirmed that client authentication, registration, session management, and profile CRUD execute directly against Supabase's hosted API via `@supabase/supabase-js@2`, requiring zero involvement from `ou1ts-backend`.
- **Confirmed Cause of Mock Fallback**: Reaffirmed that the absence of a running `ou1ts-backend` service does not cause the `env-config.js` 404 or the fallback to demo values; the sole cause is missing client-side environment variables in the static host.

### **Removal of Mock Fallback & Real Authentication Enforcement**
- **Eliminated Local Mock Fallback**: Completely removed mock dataset seeding (`mock_users`) and simulated session state (`mock_session`) from [`index.js`](index.js). Failed logins, invalid credentials, or unconfigured Supabase environments now throw and display authentic error messages (`Unable to log in: Database connection not configured`) directly in the UI alert banner without silently defaulting to demo profiles.
- **Removed Simulated Google OAuth**: Replaced simulated mock OAuth handler for Google login in [`index.js`](index.js) with strict Supabase OAuth dispatch, surfacing explicit configuration errors if the client is not initialized.
- **Purged Legacy Mock Storage**: Added automatic cleanup calls (`localStorage.removeItem('mock_session')`, `localStorage.removeItem('mock_users')`) on app initialization to instantly wipe any leftover demo data from client browsers.
- **Sanitized Profile Card Template**: Replaced hardcoded demo preview strings ("User Name", "0432410005", "CSE • Batch N/A") in [`index.html`](index.html) with clean neutral indicators (`—`).

### **Setup Guide Refinement & Schema Synchronization**
- **Synchronized Trigger Attributes**: Updated `handle_new_user()` in [`doc/db/user_profile_schema.sql`](doc/db/user_profile_schema.sql) and [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) to auto-populate `department` from user registration metadata into `public.profiles`.
- **End-to-End Walkthrough Updated**: Refined [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) with comprehensive instructions covering project creation, SQL schema execution, email confirmation settings, local Live Server verification, and mandatory GitHub Pages Source switching to **GitHub Actions**.
- **Non-Mock Troubleshooting**: Replaced mock mode troubleshooting items with authentic error diagnostics for `Invalid login credentials`, `Email not confirmed`, and missing environment configurations.
- **Security Clarification on `localhost` Redirect URLs**: Documented in [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) why having `localhost:5500` in Supabase Redirect URLs is safe, how loopback routing works, and why database authorization is strictly enforced by PostgreSQL Row Level Security (RLS) rather than caller domains.

### **CI/CD Pipeline Hardening & Live Site 404 Root Cause Resolution**
- **Diagnosed Overwrite by Branch Deployment**: Querying the GitHub Actions API revealed that every push to `main` triggers both `Deploy to GitHub Pages with Env Injection` AND a concurrent `pages build and deployment` (event: `dynamic`). The dynamic job runs GitHub's default Jekyll builder directly against the `main` branch, overwriting the Actions deployment and dropping `env-config.js` (which is gitignored).
- **Added `.nojekyll` Marker**: Created [`.nojekyll`](.nojekyll) in the repository root to suppress default Jekyll processing.
- **Added Generation Validation to Workflow**: Added a verification step in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`test -f env-config.js && ls -lh env-config.js`) to guarantee that `env-config.js` exists and is logged before packaging.
- **Sanitized Secrets Input**: Added `.trim()` to `SUPABASE_URL` and `SUPABASE_ANON_KEY` in [`scripts/build-env.js`](scripts/build-env.js) to safeguard against accidental whitespace or newline characters when copying secrets into GitHub Actions settings.

# 18.09.26

### **Database Schema Alignment, Project AGENTS.md & Step-by-Step Login Setup Guide**
- **Added Blood Group Attribute**: Updated `profiles` schema in [`[DoNotCommit]oU1TS_Central_Database_Guide(from portal repo).md`](doc/idea/[DoNotCommit]oU1TS_Central_Database_Guide(from%20portal%20repo).md), [`user_profile_schema.sql`](doc/db/user_profile_schema.sql), and [`supabase_setup_guide.md`](doc/db/supabase_setup_guide.md) to define `blood_group` with check constraints and auto-insertion in `handle_new_user` trigger.
- **Created Step-by-Step Login Guide**: Added [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) containing an end-to-end guide covering Supabase project creation, SQL script execution, auth redirect configuration, local `env-config.js` testing, and GitHub Actions secret deployment.
- **Adopted Project Rules**: Created [`AGENTS.md`](AGENTS.md) adapted from `b1t-Acad` guidelines establishing rules for changelog maintenance (`doc/history.md`), per-turn prompt archiving (`doc/prompts/`), code quality standards, and commit message suggestions.
- **Session Prompt Archive**: Initialized [`doc/prompts/5. Central Database Setup and Login Integration Guide.md`](doc/prompts/5.%20Central%20Database%20Setup%20and%20Login%20Integration%20Guide.md) archiving user requests, internal reasoning, and assistant responses.

### **Central Backend Architecture Assessment & Gitignored Boilerplate**
- **Gitignore Protection**: Added `ou1ts-backend/` to [`.gitignore`](.gitignore) to allow local development and staging without polluting the static frontend repository.
- **Created Central Backend Starter (`ou1ts-backend`)**: Built a modular, production-ready Node.js/Express service scaffold featuring:
  - Supabase client & admin integration (`@supabase/supabase-js`) with `service_role` security.
  - JWT Bearer auth middleware verifying sessions across all frontend sub-projects.
  - REST endpoints for profiles (`/api/profiles/me`), blood donor directory (`/api/profiles/donors`), and canonical project roster (`/api/projects`).
  - Webhook dispatch handlers for Telegram notifications and Discord emergency blood calls.
  - Supabase SQL schema migrations and Dockerfile for containerized deployment (Render/Fly.io).
- **Environment Credential Separation Clarified**: Clarified that `env-config.js` (`window.__ENV`) is strictly for client-side static frontends, whereas `ou1ts-backend` utilizes standard Node.js `.env` (`process.env`) with `SUPABASE_SERVICE_ROLE_KEY`.

### **Automated Production Deployment Workflow**
- **Created GitHub Actions Workflow**: Added [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) configuring automated `env-config.js` injection from GitHub repository secrets (`SUPABASE_URL`, `SUPABASE_ANON_KEY`) and automated artifact deployment to GitHub Pages.
- **Updated Setup Guide**: Enhanced Step 6 in [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) with instructions to switch GitHub Pages Source to **GitHub Actions**.

### **Rule Enhancement: Full Conversation Retention & Secret Sanitization**
- **Updated Repository Guidelines**: Modified [`AGENTS.md`](AGENTS.md) Section 2 to strictly prohibit summarizing or condensing chat turns, mandating complete unabridged preservation of user inputs, internal thinking, and outputs.
- **Enforced Mandatory Secret Redaction**: Added explicit rule requiring all API keys, database passwords, JWT tokens, and OAuth credentials to be replaced with descriptive placeholders (`<YOUR_SUPABASE_URL>`, `<YOUR_SUPABASE_ANON_KEY>`, `[REDACTED_SECRET]`) across all markdown archives and docs.

### **Fix: Frontend Supabase Client Initialization, Static Script Inclusion & Favicon 404**
- **Resolved Chicken-and-Egg Guard in `isSupabaseConfigured`**: Fixed a bug in [`index.js`](index.js) where `isSupabaseConfigured()` checked `window.supabase` before the Supabase SDK was loaded, erroneously forcing the application into Local Mock mode even when valid credentials were provided.
- **Static Script Preloading**: Added `<script src="env-config.js"></script>` and `<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>` to [`index.html`](index.html) prior to `index.js`, eliminating dynamic script loading race conditions and 404 errors.
- **Added SVG Favicon**: Added an inline SVG favicon `<link rel="icon" ...>` in [`index.html`](index.html), eliminating browser console `/favicon.ico:1 404` errors.
- **Enhanced Setup Guide Troubleshooting**: Added troubleshooting checklist items in [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md) for cache clearing and mock mode fallback.




