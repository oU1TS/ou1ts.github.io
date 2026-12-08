# oU1TS Website Redesign Documentation

Welcome to the technical documentation for the redesigned **oU1TS Student Support Center website** ([ou1ts.github.io](https://ou1ts.github.io/)), the centralized student-centered digital ecosystem for the University of Information Technology & Sciences (UITS).

---

## 🛠️ Architecture & Technology Stack

The oU1TS ecosystem operates as a lightweight, performance-focused **Single Page Application (SPA)** with zero heavy frontend framework dependencies:

1. **Core:** Semantic HTML5, Vanilla JavaScript (ES6+ modular patterns).
2. **Styling:** Custom Vanilla CSS utilizing CSS Custom Variables (`:root` & `body.light-mode`) for runtime design consistency, gradient accents, dynamic glassmorphism, and instant dark/light theme switching.
3. **Icons:** Vector-based icons rendered using **Font Awesome v6.4.0** CDN for unified branding.
4. **Visual Effects:** Lightweight starfield twinkles and drifting bubbles with `requestAnimationFrame`-synced parallax motion and downscaled (`<= 640px`) initiative artwork for low decoded RAM usage.
5. **Centralized Authentication & Data Layer:**
   - **Direct Supabase SDK (`@supabase/supabase-js@2`):** Direct client-to-database communication for student registration, login, session persistence, password recovery, and profile updates.
   - **Row Level Security (RLS) & XSS Hardening:** All student data operations are enforced at the PostgreSQL database layer (`auth.uid() = id`), paired with client-side HTML escaping (`escapeHtml`), URL scheme sanitization (`sanitizeExternalUrl`), `noopener noreferrer` link isolation, and `JSON.stringify` CI env serialization.
   - **Initiatives Telemetry Engine:** Database-driven performance metrics for community initiatives (`public.project_metrics`) with seamless offline client-side fallback.
   - **Authentic Error Propagation:** Strict, transparent UI error reporting (no silent mock fallbacks) notifying users of invalid credentials, unconfirmed emails, or rate limits.
6. **Automated CI/CD:** Cross-platform environment variable injection (`scripts/build-env.js`) for automated zero-downtime deployments via GitHub Actions and Netlify.

---

## 🎨 Layout, Navigation & Animations

### 1. Vertical Snap-Scrolling (Home Fold)
- The primary **Home** section occupies exactly `100vh`.
- Utilizes CSS properties (`scroll-snap-type: y mandatory; overflow-y: auto;`) to enable vertical snap scrolling between the main brand landing card and the quote section: *"Open source isn't just code—it's proof of your potential."*
- Seamlessly resets the scroll position to the top of the fold whenever the user clicks navigations to switch between sections.

### 2. Carousel Grid with Mouse Drag Inertia & Initiative Detail Modal
- The **Primary Projects** grid is structured with 4 rows covering **23 initiatives**.
- **Desktop (>= 1000px):** Compact 4-row horizontal scroller (`grid-auto-columns: 142px; gap: 10px;`) constrained to a centralized `max-width: 1000px` with reduced inter-button gaps.
- **Mobile (< 992px):** Arranged in a **4x3 grid** with scaled cells (`110px` tall).
- **Infinite Carousel Loop:** The projects list is rendered as three cloned sets (`[Copy 1][Copy 2][Copy 3]`). Scrolling is seamlessly repositioned at boundary crossings.
- **Inertial Momentum (Drag & Arrow Navigation):** Dragging calculates scroll displacement velocity; on release, `startInertia()` glides the grid to a stop (`friction = 0.95`). Clicking `#prevArrow` or `#nextArrow` invokes `triggerArrowInertia(direction)` (`impulse = 16`, `maxVelocity = 45`) to feed into the same smooth inertial glide loop.
- **Overlaid Controls:** Circular chevron navigations (`#prevArrow` and `#nextArrow`) sit on the outer gutters, remaining fixed on screen while cells slide beneath.
- **Initiative Detail Modal (`#initiativeDetailModal`):** Clicking any squircle button opens a compact glassmorphic modal showcasing the initiative's background image from `doc/image/`, category badge, motto, description, primary website button, and related platform links (Facebook, Discord, WhatsApp, Telegram, GitHub). All 19 active WhatsApp community groups are wired directly via `chat.whatsapp.com` invite links.

### 3. Hardware-Accelerated Section Transitions
- Sections transition using a performant custom timing matching the home header intro (`sectionFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1)`).
- Animates exclusively opacity (`0` to `1`) and a smooth vertical glide (`translateY(25px)` to `translateY(0)`). This matches the staggered entrance feel of the home logo while remaining fully hardware-accelerated.

### 4. Centered Card-Deck Window Switcher & Elevation Transitions
- **CSS Grid Stacking:** Encapsulates the Profile Card (`.profile-card`) and Initiatives Dashboard Card (`.dashboard-card`) inside `.profile-stage-wrapper` using `grid-template-areas: "card"`. Both windows share identical centered spatial coordinates, preventing awkward horizontal sliding.
- **Realistic Placement & Pick-Up Elevation Animations:**
  - `@keyframes placeDownOnCard`: Brought in from near the center of the screen with subtle elevation scaling (`scale(1.03) translateY(-12px)`), casting a soft shadow, and gracefully settling flat (`scale(1) translateY(0)`) onto the underlying profile card to cover it completely.
  - `@keyframes pickUpOffCard`: Reverses the sequence, lifting the dashboard card off the stack and revealing the profile card resting beneath.
- **Sequential Animation Controllers:** Managed in `initProfileDashboardSwitcher()` (`index.js`) using `.anim-place-down`, `.anim-covered-under`, `.anim-pick-up`, and `.anim-reveal-under` classes with cleanup handlers.
- **Mobile Protruding Switchers:** On screens `<= 768px`, the window switch buttons (`#profileSwitchToDashboardBtn` and `#dashboardSwitchToProfileBtn`) are anchored to the top-right corner (`top: -10px; right: -10px;`), slightly protruding outside the card boundaries with elevated glass styling and high-contrast drop shadows.

### 5. Mobile Initiatives Gallery Carousel & Directory Jump Modal
- **Single-Card Carousel (`@media (max-width: 768px)`):** Transforms the multi-column desktop initiatives grid into a focused single-card showcase showing one initiative at a time.
  - Features dedicated touch-friendly previous (`#galleryPrevBtn`) and next (`#galleryNextBtn`) navigation buttons.
  - Live serial counter (`#galleryCounter`) rendering current position (`1 / 13`, `2 / 13`, etc.).
- **Full-Viewport Quick Jump Directory Modal (`#metricsJumpModal`):**
  - Triggered via top-right directory buttons (`#dashboardQuickJumpBtn` on desktop, `#mobileMetricsJumpBtn` on mobile).
  - Attached directly to `<body>` to eliminate CSS transform/filter container clipping and ensure full-screen coverage (`100vw` by `100vh`) with `z-index: 99999`.
  - Dynamically toggles `body.modal-open { overflow: hidden !important; }` to lock background document scrolling while the directory is open.
  - Clicking any initiative instantly sets the mobile carousel index, scrolls the card into view, and dismisses the modal.

### 6. Desktop Metrics Layout & Single-Row Aggregates
- **Desktop Action Hierarchy:** Aligns `#dashboardQuickJumpBtn` directly beneath `#dashboardSwitchToProfileBtn` in the upper-right corner of the dashboard card.
- **Single-Row Metric Badges:** Uses `@media (min-width: 640px) { .dashboard-aggregate-stats { grid-template-columns: repeat(4, 1fr); } }` to display all four global ecosystem telemetry pills in a single unified horizontal row.

### 7. Custom Responsive Dropdown Listbox Engine
- **Mobile Viewport Containment:** Replaced browser-native `<select>` popups with glassmorphic ARIA listbox components (`.custom-select-container`, `.custom-select-trigger`, `.custom-select-menu`). Rigid `max-width: 100%; box-sizing: border-box;` constraints prevent the menu from ever extending outside narrow mobile viewports.
- **2-Line Text Wrapping:** Option items wrap cleanly across two lines with `line-height: 1.35; word-break: break-word;`, ensuring verbose university department titles (*"Electrical & Electronic Engineering (EEE)"*) display without truncation.
- **Form Synchronization:** Automatically binds bidirectional event synchronization with native hidden `<select>` controls for native form validation, plus full keyboard accessibility (Enter, Space, Escape, Arrow navigation).

### 8. Dynamic Triple-Anchor Navigation Synchronization
- Global auth state changes automatically synchronize three primary navigation anchors:
  1. **Desktop Navbar:** `#navAuthLink` toggles between `"Login"` (`#auth`) and `"Profile"` (`#profile`).
  2. **Mobile Sidebar Drawer:** `#sidebarJoinBtn` within the drawer transitions between `"Join oU1TS"` and `"Profile"`.
  3. **About Rationale Card:** `#rationaleJoinBtn` dynamically switches between `"Join oU1TS"` (`#auth`) and `"Profile"` (`#profile`).

### 9. Responsive Drawer Menu (Mobile)
- Standard navbar links transition to a mobile hamburger toggle button on touch displays.
- Clicking the hamburger slides out a high-blur sidebar drawer (`.sidebar-menu`) with a backdrop overlay.

### 10. Minimal Borderless About Page & Global Scrollbar Hiding
- **Minimal About Design (`#about`):** `#about .section-title` renders a solid `--text-primary` heading without gradient fills, while `.rationale-card`, `.about-card`, `.rationale-join-btn`, `.support-btn`, and `.about-footer-link` omit borders, heavy shadows, and card backgrounds.
- **Social Ecosystem Links:** Includes Facebook, Telegram, GitHub, Reddit, Discord, and the `oU1TS Community` WhatsApp group link.
- **Global Scrollbar Hiding & Spacing:** Visual scrollbars are hidden globally (`scrollbar-width: none` and `::-webkit-scrollbar { display: none; }`) while standard touch gestures, trackpads, and mouse wheel actions remain fully interactive. Section header gap spacing is normalized across Projects and About sections.

---

## 🔐 Authentication, Profiles & Security

### 1. Unified Authentication Flow
- **Supabase Client Initializer (`initSupabase`):** Securely reads `window.__ENV.SUPABASE_URL` and `SUPABASE_ANON_KEY`.
- **Registration Form:** Validates Student ID format (digits only, e.g., `04324100051`), Full Name, Email, and Department. On registration, the PostgreSQL trigger `handle_new_user()` automatically inserts the initial row into `public.profiles`.
- **Centralized Header Branding:** Consistent visual identity across both `#auth` and `#profile` views displaying:
  - Heading: `"One account for all of oU1TS"`
  - Subtitle: `"oU1TS uses central database for all of its initiatives"`

### 2. Mandatory Profile Completeness Guard
- Function `isProfileComplete()` checks authenticated profiles for:
  - Numeric Student ID (replaces OAuth placeholder `'OAUTH_USER'`)
  - Department
  - Academic Batch (e.g., `61`)
  - Valid Blood Group (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`)
  - At least one social handle (Facebook, Instagram, Telegram, or Discord)
- If an authenticated user's profile is incomplete, the system automatically redirects to the `#profile` edit form, presents a reminder banner, and disables the cancel button until required data is saved.

### 3. Self-Service Password Recovery Workflow
- **Forgot Password Form (`#forgotPasswordForm`):** Accessible directly from the login card via "Forgot Password?".
- **Reset Email Dispatch:** Executes `supabaseClient.auth.resetPasswordForEmail()` with automated error catching and a 60-second cooldown timer.
- **Recovery Token Interceptor:** Intercepts `PASSWORD_RECOVERY` events in `onAuthStateChange`, prompts the `#resetPasswordForm`, and executes `supabaseClient.auth.updateUser({ password })`.

### 4. Custom SMTP & Rate Limit Elimination
- Documented in [`doc/step_by_step_login_setup_guide.md`](doc/step_by_step_login_setup_guide.md):
  - **Gmail SMTP:** Enables up to 500 emails/day via Google App Passwords without requiring a custom domain.
  - **Resend SMTP:** Delivers up to 3,000 emails/month for verified custom domains (`@ou1ts.org`).
  - Bypasses Supabase's default shared limit of 3–4 emails/hour, resolving `429 (over_email_send_rate_limit)`.

### 5. OAuth 2.0 PKCE Flow & Deadlock-Free Session Coordination
- **PKCE Authorization Code Exchange (`exchangeCodeForSession`):** Supports OAuth 2.0 PKCE redirects (e.g. Google Sign-In) with `?code=...`. The code is exchanged via `supabaseClient.auth.exchangeCodeForSession(authCode)` prior to listener attachment, and URL query strings are sanitized cleanly using `window.history.replaceState`.
- **Supabase JS v2 Client Deadlock Prevention:** Calling asynchronous Supabase SDK queries directly within an `async` `onAuthStateChange` callback triggers internal event dispatch deadlocks in `@supabase/supabase-js@2`. The listener is declared synchronous, and all state synchronization routines (`syncAuthStatus`) are deferred using `setTimeout(fn, 0)` to run outside the internal event lock.
- **Hardened Initial Session Navigation:** Evaluates `INITIAL_SESSION` state upon page load or reload; if an active session is detected and the user is either on `#auth`, an empty hash (`''`), or returning from an OAuth callback, the router transitions immediately to `#profile`.


---

## 📊 Initiatives Performance Metrics Dashboard

Accessible via the Profile Card window switcher button (`<` left chevron):

### 1. Tag-Driven Visibility & Cross-Project Registry
- **Profile Tag Filtering (`getVisibleInitiatives`):** Dashboard cards, mobile carousel items, and the quick-jump directory modal strictly render only child initiatives listed in the logged-in user's `public.profiles.project_tags` array (excluding `'root'`). Unauthenticated visitors or root-only users see a glassmorphic empty state (`.empty-initiatives-state`).
- **Dynamic Aggregate Counters:** `#aggActiveCount`, `#aggSystemHealth`, `#aggMonthlyImpact`, and `#aggOpenEco` dynamically calculate totals across the user's visible, enrolled initiatives.
- **Ecosystem Roster:** Covers **23 initiatives** across core portals (`Projects Hub`, `Resource Archive`, `Courses Mastery`, `Question Bank`, `Academic Scheduler`, `Dev lab`, `English Speaking`, `Event Raids`, `Job Hunters`, `Blood Donation`, `Gym Bros`, `Bus Tracker`, `Wiki`) and community wings (`UITS Poets Society`, `CS_Debug`, `Olympiad Prep Zone`, `Penguins Cafe`, `AI & ML Discussions`, `IoT & Robotics`, `UITS Researchers`, `Esports Alliance`, `Project Planning`, `Admin Help`).

### 2. Live Child Table Telemetry & Database Views
- **Central Supabase Architecture:** Queries live child project tables directly in the shared Supabase database rather than synthetic mock tables (see [`doc/db/project_metrics_schema.sql`](doc/db/project_metrics_schema.sql)):
  - **Projects Hub (`portal`):** Queries `public.portal_resources` and `public.stars` (backed by `public.portal_telemetry_view`).
  - **Event Raids (`events`):** Queries `public.event_submissions` and `public.event_roles` (backed by `public.events_telemetry_view`), protected with `.catch(() => null)` resilience.
  - **Unmigrated Child Projects:** Initiatives awaiting child table migration display an `"In Development"` roadmap status.
- **RLS Policy:** Public read/count access (`FOR SELECT USING (true)`) on telemetry tables, with writes restricted to authorized roles / `service_role`.

---

## 🚀 CI/CD & Automated Production Deployment

### 1. Build Environment Injection (`scripts/build-env.js`)
- Runs cross-platform via Node.js before web server deployment.
- Reads `SUPABASE_URL` and `SUPABASE_ANON_KEY` from process environment variables and generates `env-config.js` (`window.__ENV = { ... }`).
- Includes a safety guard to prevent accidental overwrite of existing local development configurations.

### 2. GitHub Pages Actions Pipeline (`.github/workflows/deploy.yml`)
- Triggered on pushes to `main`.
- Injects repository secrets via `node scripts/build-env.js`.
- Verifies generation with a `test -f env-config.js` pipeline step.
- Deploys static artifacts using `actions/deploy-pages@v4`.
- Accompanied by [`.nojekyll`](.nojekyll) to suppress default Jekyll build overwrites.

### 3. Netlify Deployment & Domain Redirection (`netlify.toml`, `index.html`)
- Triggers `node scripts/build-env.js` on every build command and serves from repository root with zero container dependencies.
- An inline redirect script in `index.html` checks `window.location.hostname === 'ou1ts.netlify.app'` and redirects traffic via `window.location.replace` to `https://ou1ts.github.io` while preserving pathname (with `.html` normalization), search query parameters, and hash fragments.

---

## 🌓 Theme & Animation Variables

The background starfield and floating bubbles dynamically adapt when toggling Dark and Light modes:

| Variable | Dark Theme (Default) | Light Theme |
|---|---|---|
| `--bg-gradient` | Deep Space Indigo (`#0f0f23` to `#16213e`) | Clean Soft Slate (`#f4f6f9` to `#d8e1f0`) |
| `--star-color` | White (`#ffffff`) | Dark Slate (`#0f172a`) |
| `--star-opacity` | `1` (full visibility) | `0.5` (subtle twinkle) |
| `--circle-opacity` | `0.1` | `0.12` |
| `--circle-gradient` | Cyan to Pink glow | Soft Slate to Blue |
| `--card-shadow` | Classic soft drop shadow | High contrast Slate drop shadow |
| `--text-color` | Bright Slate (`#f8fafc`) | Midnight Navy (`#0f172a`) |
| `--card-bg` | Frosted Dark Glass (`rgba(17, 24, 39, 0.75)`) | Frosted Light Glass (`rgba(255, 255, 255, 0.85)`) |

---

## 📜 Version History

### **v4.3.1 (UITS Poets Society Node & Ecosystem Structure)**
- **23-Initiative Roster (`primaryProjects`):**
  - Added `UITS Poets Society` (`poets-society`) as a creative sanctuary and parent wing to English Enthusiasts, bringing the ecosystem grid to **23 initiatives** and **19 WhatsApp community groups**, with background artwork mapped to `doc/image/UITS_Poets_Society.webp`.
- **Current Ecosystem Structure (`#projects`):**
  - Added `.ecosystem-structure-wrapper` and `.ecosystem-tree-card` below the initiatives scroller in `index.html` / `index.css` to display the full `oU1TS Ecosystem` parent-child hierarchy tree.

### **v4.3.0 (Initiatives Expansion, Detail Modal, Inertial Arrows & Minimal About Page)**
- **22-Initiative Roster & Artwork Mapping (`primaryProjects`):**
  - Expanded the ecosystem grid from 13 to **22 initiatives** adding `CS_Debug`, `Olympiad Prep Zone`, `Penguins Cafe`, `AI & ML Discussions`, `IoT & Robotics`, `UITS Researchers`, `Esports Alliance`, `Project Planning`, and `Admin Help`.
  - Mapped background artwork from `doc/image/` (`UITS Qbank.webp`, `UITS_Event_Raiders.webp`, `Olympiad Prep Zone UITS.webp`, `Penguins_Cafe_UITS.webp`, `UITSesportsAlliance.webp`, `UITS_Job_Hunters.jpg`, `CS_debug.webp`, `uits_course_mastery-logo.webp`) and wired 18 `chat.whatsapp.com` group invite links.
- **Initiative Detail Modal (`#initiativeDetailModal`) & Compact Desktop Grid:**
  - Replaced direct squircle redirects with `<button type="button">` triggers opening `#initiativeDetailModal`, showcasing background artwork, category badge, motto, description, primary website CTA, and related platform pills (Facebook, Discord, WhatsApp, Telegram, GitHub).
  - Reduced desktop squircle gaps in `.projects-grid-container` (`grid-template-rows: repeat(4, 136px)`, `grid-auto-columns: 142px`, `gap: 10px`).
- **Inertial Arrow Navigation:**
  - Updated `#prevArrow` and `#nextArrow` to use `triggerArrowInertia(direction)` feeding into `startInertia()` (`friction = 0.95`) for smooth horizontal glide.
- **Minimal Borderless About Page:**
  - Removed gradient text fill from `#about .section-title`, removed borders/shadows/card backgrounds across `#about` sections and buttons, and added the `oU1TS Community` WhatsApp link.

### **v4.2.0 (Multi-Project Live Database Telemetry, Tag-Driven Visibility & Domain Redirection Milestone)**
- **Multi-Project Live Database Telemetry (`portal` & `events`)**:
  - Connected the Initiatives Performance Metrics engine directly to live child project database tables in the central Supabase database instance.
  - Telemetry for **Projects Hub** (`portal`) queries `public.portal_resources` and `public.stars` for live community contributions.
  - Telemetry for **Event Raids** (`events`) queries `public.event_submissions` and `public.event_roles`, rendering live proposal flows and moderation staff counts with a 99.4% health score.
  - Hardened asynchronous queries with individual `.catch(() => null)` safeguards to ensure full dashboard resilience against network or permission interruptions.
  - Truly unmigrated initiatives continue to reflect developmental roadmap readiness (`"Awaiting child database table migration"`).
- **Dynamic Tag-Driven Card Visibility (`getVisibleInitiatives`)**:
  - Filtered initiatives strictly against the active user's `project_tags` array in `public.profiles`.
  - Non-enrolled initiatives are cleanly hidden from the dashboard, mobile carousel, and quick-jump directory modal.
  - Integrated glassmorphic empty state (`.empty-initiatives-state`) for unauthenticated visitors and root-only members.
- **Dynamic Aggregate Metric Calculations**:
  - Re-computed aggregate summary counters (`#aggActiveCount`, `#aggSystemHealth`, `#aggMonthlyImpact`) dynamically across the user's active, visible initiatives.

### **v4.1.0 (Mobile Initiatives Gallery, Quick Jump Modal, PKCE Auth Flow & Deadlock Resolution Milestone)**
- **Mobile Initiatives Single-Card Gallery Carousel**:
  - Transformed multi-column metrics grid on mobile screens (`<= 768px`) into an intuitive single-card carousel with touch-friendly navigation arrows and serial position counter (`X / 13`).
  - Implemented `#metricsJumpModal` full-screen directory overlay attached to `<body>` (`100vw` by `100vh`, `z-index: 99999`) with background document scroll locking (`body.modal-open`).
  - Added protruding top-right card switcher buttons (`#profileSwitchToDashboardBtn`, `#dashboardSwitchToProfileBtn`) on mobile cards.
  - Formatted aggregate telemetry pills to display in a unified single row for viewports `>= 640px`.
- **OAuth 2.0 PKCE Flow & Supabase JS v2 Deadlock Resolution**:
  - Implemented PKCE authorization code exchange (`exchangeCodeForSession`) on return from OAuth / magic link redirects.
  - Resolved internal client event dispatch deadlocks in `@supabase/supabase-js@2` by switching `onAuthStateChange` to a synchronous callback and deferring downstream async state synchronization routines using `setTimeout(fn, 0)`.
  - Hardened `INITIAL_SESSION` routing to automatically navigate to `#profile` upon successful authentication when landing with an empty URL hash.
- **Section Spacing & Ecosystem Repository Links**:
  - Added verified direct external links for repository **Source Code** and rendered **Documentation** to the About section footer.
  - Normalized section header spacing between Projects and About sections on both mobile and desktop viewports.

### **v4.0.0 (Initiatives Metrics Dashboard, Custom Dropdown Engine & Production Auth Milestone)**
- **Initiatives Performance Metrics Dashboard**:
  - Implemented `.dashboard-card` inside `.profile-stage-wrapper` displaying domain KPIs for all 13 ecosystem projects.
  - Added centered card-deck elevation animations (`placeDownOnCard`, `pickUpOffCard`) for seamless window switching between profile and metrics views.
  - Created PostgreSQL database schema and seed data in `public.project_metrics` with RLS read access and live frontend queries.
- **Custom Responsive Dropdown Listbox Engine**:
  - Replaced native `<select>` controls with custom glassmorphic ARIA listboxes preventing viewport overflow on mobile devices.
  - Added 2-line option text wrapping and high-contrast styling across dark and light themes.
  - Full keyboard accessibility (Enter, Space, Escape, Arrow keys) and bidirectional form sync.
- **Centralized Authentication & Mandatory Profile Setup**:
  - Real Supabase authentication enforcement, removing mock dataset fallbacks in favor of authentic API feedback.
  - Mandatory profile completeness checks (`isProfileComplete()`) requiring numeric Student ID, Department, Batch, Blood Group, and social handle.
  - Implemented Self-Service Password Recovery workflow (`resetPasswordForEmail`, token recovery listener, and `updateUser({ password })`).
  - Added centralized branding header (`"One account for all of oU1TS"`) across both Auth and Profile views.
  - Unified dynamic navigation states across navbar, mobile sidebar drawer (`#sidebarJoinBtn`), and About section rationale CTA (`#rationaleJoinBtn`).
- **Production CI/CD & SMTP Infrastructure**:
  - Built automated environment variable injector (`scripts/build-env.js`) for GitHub Actions and Netlify.
  - Documented Custom SMTP setup (Gmail App Passwords & Resend) to eliminate default email rate limits.
  - Hardened GitHub Pages deployment with `.nojekyll` and workflow build artifact validation.

### **v3.0.0 (Authentication & Profile Milestone)**
- Introduced the **User Authentication & Profile Engine** supporting user logins, registration, profile viewing, and profile updates.
- Added strict format constraints for Student IDs (numeric) and Blood Groups (alphabetical + symbol).
- Added `Civil` and `IT` departments to registration forms.
- Replaced manual hash redirects with a global `window.switchTab` transition engine.
- Wrapped `pushState` in safety handlers to support local `file://` runs without console crashes.
- Implemented hardware-accelerated fade-in/slide-up section transitions.

### **v2.0.0 (Redesign Milestone)**
- Migrated multi-page structures into a fluid Single Page Application (SPA).
- Relocated UITS Rationale text card to the **About** section.
- Added vertical snap-scrolling to the **Home** section.
- Added momentum-decay glide to the **Primary Projects** scroller.
- Redesigned Projects carousel into a 4-row layout supporting 4x4 (desktop) and 4x3 (mobile) cell views.
- Upgraded SVG inline icons and raw text tags to **Font Awesome v6.4.0** vector icons.
- Positioned scroller chevrons statically over the outer gutters to prevent clipping.
- Enabled dark-slate twinkling stars and bubble drift animations in **Light Mode**.
