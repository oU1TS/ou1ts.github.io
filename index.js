// Security helpers for safe DOM rendering & URL validation
function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function sanitizeExternalUrl(rawUrl, defaultScheme = 'https://') {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed || trimmed === '#') return '';
    const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) ? trimmed : `${defaultScheme}${trimmed}`;
    try {
        const parsed = new URL(candidate);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.href;
        }
    } catch (_) {
        return '';
    }
    return '';
}

// Project Roster
const primaryProjects = [
    {
        name: "Projects Hub",
        tag: "portal",
        icon: "fa-solid fa-globe",
        url: "https://ou1ts.github.io/portal",
        category: "Ecosystem Core",
        motto: "Our Community, Our Ecosystem",
        description: "Central gateway and open-source directory uniting student-made software, utilities, and academic portals across UITS.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/JuETi70a7DeIk3gq3YSTea",
            telegram: "https://t.me/s/oUITS_ORnU",
            github: "https://github.com/oU1TS"
        }
    },
    {
        name: "Resource Archive",
        tag: "archive",
        icon: "fa-solid fa-boxes-packing",
        url: "https://b1tacad.netlify.app/",
        category: "Academic Utility",
        motto: "Open-Source Study Materials",
        description: "Unofficial online resource archiver centralizing department- and semester-wise PDFs, lecture slides, lab works, and study notes under Apache 2.0.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "",
            github: "https://github.com/oU1TS"
        }
    },
    {
        name: "Courses Mastery",
        tag: "course",
        icon: "fa-regular fa-compass",
        url: "https://ou1ts.github.io/course/",
        image: "doc/image/uits_course_mastery-logo.jpg",
        category: "Academic Guild",
        motto: "Ask seniors. Reverse-engineer the exams. Focus on what matters.",
        description: "Open-source academic optimization initiative analyzing past exam structures to isolate high-impact topics with senior-led mentorship, notes, and recordings.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/G3bqADtI2XJGIe9YdQrnb2"
        }
    },
    {
        name: "Question Bank",
        tag: "qbank",
        icon: "fa-solid fa-file-circle-question",
        url: "https://ou1ts.github.io/qbank/",
        image: "doc/image/UITS Qbank.jpg",
        category: "Examination Prep",
        motto: "Previous-Year Exam Archive",
        description: "Centralized database of previous-year midterm and final exam questions organized by department, semester, and exam type to help students master exam patterns.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/EnfqRkx6maeDomgLDiVt5w"
        }
    },
    {
        name: "Academic Scheduler",
        tag: "scheduler",
        icon: "fa-solid fa-calendar-days",
        url: "https://b1tsched.netlify.app/",
        category: "Smart Campus",
        motto: "Plan & Track Your Semester",
        description: "Web-based dashboard for planning conflict-free timetables, tracking academic tasks, class notices, and semester reminders.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: ""
        }
    },
    {
        name: "Dev lab",
        tag: "dev",
        icon: "fa-solid fa-code",
        url: "https://ou1ts.github.io/dev/",
        category: "Engineering & OSS",
        motto: "Zero-Friction Setup & Real Builds",
        description: "Developer collective eliminating technical setup friction with verified configurations, setup guides, shared dev tools, and collaborative open-source builds.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/LJxfCrJm1AFBViwE7x9sCC",
            github: "https://github.com/oU1TS"
        }
    },
    {
        name: "CS_Debug",
        tag: "cs-debug",
        icon: "fa-solid fa-bug",
        url: "#",
        image: "doc/image/CS_debug.jpg",
        category: "Technical Guild",
        motto: "Peer Troubleshooting & Coding Help",
        description: "Primary general computer science troubleshooting, debugging, coding help, and peer technical support guild with 135+ active student members.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/CzoKR0AGL5eDvgElpiOHOr"
        }
    },
    {
        name: "UITS Poets Society",
        tag: "poets-society",
        icon: "fa-solid fa-feather-pointed",
        url: "https://ou1ts.github.io/poet/",
        image: "doc/image/UITS_Poets_Society.jpg",
        category: "Creative Sanctuary",
        motto: "Think and express independently.",
        description: "Inspired by Dead Poets Society, a student-driven creative sanctuary revolting against static, backdated, and formulaic education. Serving as the parent wing to English Enthusiasts, it empowers UITS students to break free from rote academic conformity—sharing original poetry, prose, spoken word, and authentic voices while encouraging one another to think and express independently.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/FrF1mZ2yMbs4uMr9VUO9qq"
        }
    },
    {
        name: "English Speaking",
        tag: "english",
        icon: "fa-regular fa-comments",
        url: "https://ou1ts.github.io/english/",
        category: "Skill Development",
        motto: "Fluency & Presentation Confidence",
        description: "Dedicated peer practice space (100+ members) focused on improving spoken English, communication skills, and presentation confidence.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/EnfqRkx6maeDomgLDiVt5w"
        }
    },
    {
        name: "Event Raids",
        tag: "events",
        icon: "fa-solid fa-location-dot",
        url: "https://ou1ts.github.io/events/",
        image: "doc/image/UITS_Event_Raiders.jpg",
        category: "ECA Guild",
        motto: "Assemble the Squad. Raid the Next Event.",
        description: "Unofficial Extra-Curricular Activity guild (60+ members) tracking hackathons, competitions, and symposiums while organizing student squads to compete.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/GWtWidJqEkA8Ak8k8q7JkL"
        }
    },
    {
        name: "Olympiad Prep Zone",
        tag: "olympiad",
        icon: "fa-solid fa-trophy",
        url: "#",
        image: "doc/image/Olympiad Prep Zone UITS.jpg",
        category: "Event Raiders Wing",
        motto: "Competitive Programming & Math",
        description: "Peer preparation wing under Event Raiders for competitive programming, mathematics, and undergraduate olympiads.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/Ged8pFdsatVJKX1L1oDIQX"
        }
    },
    {
        name: "Penguins Cafe",
        tag: "penguins",
        icon: "fa-brands fa-linux",
        url: "#",
        image: "doc/image/Penguins_Cafe_UITS.jpg",
        category: "Event Raiders Wing",
        motto: "FOSS, Linux & Digital Privacy",
        description: "Newcomer-friendly space dedicated to Free and Open-Source Software (FOSS), Linux fundamentals, and digital privacy alongside the UITS Cyber Security Wing & TPC.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/LTSn8qSTNPiAqJlr0r48jp"
        }
    },
    {
        name: "AI & ML Discussions",
        tag: "aiml",
        icon: "fa-solid fa-brain",
        url: "#",
        category: "Event Raiders Wing",
        motto: "Artificial Intelligence & Data Science",
        description: "Special interest wing focused on artificial intelligence, machine learning models, neural architectures, and data science exploration.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/JcwDXvjGdh70lcMUX0Smv1"
        }
    },
    {
        name: "IoT & Robotics",
        tag: "iot",
        icon: "fa-solid fa-microchip",
        url: "#",
        category: "Event Raiders Wing",
        motto: "Hardware Prototyping & Embedded Systems",
        description: "Technical wing dedicated to hardware prototyping, microcontrollers, embedded systems, IoT deployments, and robotics projects.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/LZQaQs19YX60H09tbMyEyB"
        }
    },
    {
        name: "UITS Researchers",
        tag: "researchers",
        icon: "fa-solid fa-microscope",
        url: "#",
        category: "Academic Research",
        motto: "Papers, Citations & Exploration",
        description: "Collaborative research group (25+ members) connecting UITS students interested in academic research, paper writing, and technical exploration.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/DB3P0i4amBB4X0Ndmjr2oL"
        }
    },
    {
        name: "Esports Alliance",
        tag: "esports",
        icon: "fa-solid fa-gamepad",
        url: "#",
        image: "doc/image/UITSesportsAlliance.jpg",
        category: "Gaming & Tournaments",
        motto: "Competitive Campus Esports",
        description: "Student gaming and esports collective organizing inter-batch tournaments, scrims, and competitive university rosters.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/DGE1eIZdnJCFOJ15QL6F1Q"
        }
    },
    {
        name: "Job Hunters",
        tag: "job",
        icon: "fa-solid fa-briefcase",
        url: "https://ou1ts.github.io/job/",
        image: "doc/image/UITS_Job_Hunters.jpg",
        category: "Career & Placement",
        motto: "Seek. Strive. Succeed.",
        description: "Proactive career launchpad emphasizing a problem-first mindset, daily GitHub accountability, curated tech roadmaps, mock interviews, and a vetted talent directory.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/HSiTMWTNUqHHB6zKWm3kI9"
        }
    },
    {
        name: "Blood Donation",
        tag: "blood",
        icon: "fa-solid fa-droplet",
        url: "https://bd-ou1ts.netlify.app/",
        category: "Community Welfare",
        motto: "Verified Student Donor Network",
        description: "Privacy-focused, verified student blood donor network tracking 120-day medical eligibility intervals and verified donation records to eliminate emergency delays.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/Im4pWAggTYJ5MLgTV5q8mB"
        }
    },
    {
        name: "Gym Bros",
        tag: "gym",
        icon: "fa-solid fa-dumbbell",
        url: "#",
        category: "Fitness & Wellness",
        motto: "Physical Conditioning & Consistency",
        description: "Student fitness and wellness community encouraging physical conditioning, workout splits, and healthy lifestyle habits alongside university life.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/FGGu6UNQZfVGeUk6C16voE"
        }
    },
    {
        name: "Bus Tracker",
        tag: "bus",
        icon: "fa-solid fa-van-shuttle",
        url: "#",
        category: "Campus Utility",
        motto: "University Transport Telemetry",
        description: "Student utility tool under the Project Hub ecosystem designed to help UITS students track university transport schedules and bus routes.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: ""
        }
    },
    {
        name: "Project Planning",
        tag: "planning",
        icon: "fa-solid fa-diagram-project",
        url: "#",
        category: "Collaboration",
        motto: "Theory is just the trailer.",
        description: "Cross-disciplinary project ideation and squad formation group turning classroom theory into real-world software and hardware builds.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/FeazKIfMHC99lNCTsfjR9b"
        }
    },
    {
        name: "Admin Help",
        tag: "admin-help",
        icon: "fa-solid fa-headset",
        url: "#",
        category: "Community Support",
        motto: "Guidance, Onboarding & Moderation",
        description: "Direct support channel connecting students with oU1TS maintainers and community admins for onboarding, feedback, and coordination.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "https://chat.whatsapp.com/Hd63vSaPtCCJcozL258LOd"
        }
    },
    {
        name: "Wiki",
        tag: "wiki",
        icon: "fa-solid fa-book",
        url: "wiki.html",
        category: "Knowledge Base",
        motto: "Guides & Onboarding Docs",
        description: "Collaborative knowledge base hosting step-by-step tutorials, Git guides, campus FAQs, and onboarding documentation for UITS students.",
        platforms: {
            facebook: "https://facebook.com/groups/1074592960836263/",
            discord: "https://discord.gg/BdmArz6FHY",
            whatsapp: "",
            github: "https://github.com/oU1TS"
        }
    }
];

// Create animated stars (3 layered box-shadow groups instead of 80 individual DOM nodes)
function createStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;
    starsContainer.innerHTML = '';

    const layers = 3;
    const starsPerLayer = 22;

    for (let l = 0; l < layers; l++) {
        const layer = document.createElement('div');
        layer.className = 'star';
        layer.style.left = '0';
        layer.style.top = '0';
        layer.style.animationDelay = `${l}s`;

        const shadows = [];
        for (let i = 0; i < starsPerLayer; i++) {
            const x = (Math.random() * 100).toFixed(2);
            const y = (Math.random() * 100).toFixed(2);
            shadows.push(`${x}vw ${y}vh 0 0 currentColor`);
        }
        layer.style.color = 'var(--star-color)';
        layer.style.boxShadow = shadows.join(', ');
        starsContainer.appendChild(layer);
    }
}

// Create floating elements
function createFloatingElements() {
    const container = document.querySelector('.floating-elements');
    if (!container) return;
    const elementCount = 6;

    for (let i = 0; i < elementCount; i++) {
        const circle = document.createElement('div');
        circle.className = 'floating-circle';
        const size = Math.random() * 80 + 40;
        circle.style.width = size + 'px';
        circle.style.height = size + 'px';
        circle.style.left = Math.random() * 100 + '%';
        circle.style.top = Math.random() * 100 + '%';
        circle.style.animationDelay = Math.random() * 6 + 's';
        circle.style.animationDuration = (Math.random() * 6 + 6) + 's';
        container.appendChild(circle);
    }
}

// Render dynamic project cells in a 4-row grid copy setup
function renderProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    // 1. Prepare projects list with blank padding
    let items = [...primaryProjects];
    const minCells = 16; // 4x4 desktop grid view requirement

    // Pad to multiple of 4 (for 4 rows)
    while (items.length % 4 !== 0) {
        items.push({ isBlank: true });
    }

    // Pad to ensure it covers at least the minimum cells
    while (items.length < minCells) {
        items.push({ isBlank: true });
        items.push({ isBlank: true });
        items.push({ isBlank: true });
        items.push({ isBlank: true });
    }

    // 2. Clone the column set twice for infinite scrolling: [Copy 1][Copy 2][Copy 3]
    const tripleItems = [...items, ...items, ...items];

    // 3. Render HTML in a single DocumentFragment batch
    grid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    tripleItems.forEach(item => {
        const cell = document.createElement('div');
        cell.className = 'project-cell';

        if (item.isBlank) {
            cell.innerHTML = `
                <div class="project-squircle-link blank">
                    <span class="cell-icon"></span>
                    <span class="cell-title"></span>
                </div>
            `;
        } else {
            const bgAttr = item.image
                ? ` style="--squircle-bg: url('${item.image}')"`
                : '';
            const bgClass = item.image ? ' has-bg' : '';
            cell.innerHTML = `
                <button type="button" class="project-squircle-link${bgClass}" data-project-tag="${item.tag}" aria-label="View details for ${item.name}"${bgAttr}>
                    <span class="cell-icon"><i class="${item.icon}"></i></span>
                    <span class="cell-title">${item.name}</span>
                </button>
            `;
        }
        fragment.appendChild(cell);
    });
    grid.appendChild(fragment);
}

let projectsGridInitialized = false;
function ensureProjectsInitialized() {
    if (projectsGridInitialized) return;
    projectsGridInitialized = true;
    renderProjectsGrid();
    initInfiniteScroller();
    initEcosystemTree();
}

// Ecosystem Tree (loaded dynamically from json/ecosystem.json)
const ecosystemNodeRegistry = new Map();
let ecosystemTreeLoaded = false;

function createEcosystemNodeButton(node, { isRoot = false, isParent = false } = {}) {
    const nodeId = `eco-${ecosystemNodeRegistry.size}`;
    ecosystemNodeRegistry.set(nodeId, node);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isRoot
        ? 'tree-root-badge tree-node-btn'
        : `tree-node tree-node-btn${isParent ? ' tree-parent' : ''}`;
    btn.dataset.ecoId = nodeId;
    if (node.tag) btn.dataset.projectTag = node.tag;
    btn.setAttribute('aria-label', `Open details for ${node.name}`);

    if (node.icon) {
        const icon = document.createElement('i');
        icon.className = node.icon;
        icon.setAttribute('aria-hidden', 'true');
        btn.appendChild(icon);
        btn.appendChild(document.createTextNode(' '));
    }

    const label = document.createElement('span');
    label.className = 'tree-node-label';
    label.textContent = node.name;
    btn.appendChild(label);

    const indicator = document.createElement('i');
    indicator.className = 'fa-solid fa-arrow-up-right-from-square tree-node-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    btn.appendChild(indicator);

    return btn;
}

function buildEcosystemBranch(nodes) {
    const ul = document.createElement('ul');
    nodes.forEach(node => {
        const li = document.createElement('li');
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;
        if (hasChildren) li.className = 'has-children';

        li.appendChild(createEcosystemNodeButton(node, { isParent: hasChildren }));

        if (hasChildren) {
            li.appendChild(buildEcosystemBranch(node.children));
        }
        ul.appendChild(li);
    });
    return ul;
}

async function initEcosystemTree() {
    if (ecosystemTreeLoaded) return;
    const card = document.getElementById('ecosystemTreeCard');
    const rootContainer = document.getElementById('ecosystemTreeRoot');
    const treeList = document.getElementById('ecosystemTree');
    if (!card || !rootContainer || !treeList) return;

    ecosystemTreeLoaded = true;

    try {
        const response = await fetch('json/ecosystem.json');
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();

        ecosystemNodeRegistry.clear();
        rootContainer.innerHTML = '';
        treeList.innerHTML = '';

        rootContainer.appendChild(createEcosystemNodeButton(data, { isRoot: true }));

        if (Array.isArray(data.children)) {
            const fragment = document.createDocumentFragment();
            data.children.forEach(child => {
                const li = document.createElement('li');
                const hasChildren = Array.isArray(child.children) && child.children.length > 0;
                if (hasChildren) li.className = 'has-children';

                li.appendChild(createEcosystemNodeButton(child, { isParent: hasChildren }));

                if (hasChildren) {
                    li.appendChild(buildEcosystemBranch(child.children));
                }
                fragment.appendChild(li);
            });
            treeList.appendChild(fragment);
        }

        if (!card.dataset.clickBound) {
            card.dataset.clickBound = 'true';
            card.addEventListener('click', (e) => {
                const btn = e.target.closest('button.tree-node-btn[data-eco-id]');
                if (!btn) return;
                const node = ecosystemNodeRegistry.get(btn.dataset.ecoId);
                if (!node) return;
                const matched = node.tag ? primaryProjects.find(p => p.tag === node.tag) : null;
                if (matched) {
                    openInitiativeModal(matched.tag);
                } else {
                    openInitiativeModal({
                        name: node.name,
                        icon: node.icon || 'fa-solid fa-diagram-project',
                        category: node.category || 'Ecosystem Node',
                        motto: node.motto || '',
                        description: node.description || 'Part of the oU1TS student-led open-source ecosystem.',
                        url: node.url || '#',
                        platforms: node.platforms || {}
                    });
                }
            });
        }
    } catch (err) {
        ecosystemTreeLoaded = false;
        console.error('Failed to load ecosystem tree from json/ecosystem.json:', err);
        treeList.innerHTML = '';
        const fallbackLi = document.createElement('li');
        const fallbackMsg = document.createElement('span');
        fallbackMsg.className = 'tree-node';
        fallbackMsg.textContent = 'Unable to load ecosystem structure right now.';
        fallbackLi.appendChild(fallbackMsg);
        treeList.appendChild(fallbackLi);
    }
}

// Initiative Detail Modal State & Helpers
function openInitiativeModal(projectOrTag) {
    const modal = document.getElementById('initiativeDetailModal');
    if (!modal) return;

    const project = typeof projectOrTag === 'object' && projectOrTag !== null
        ? projectOrTag
        : primaryProjects.find(p => p.tag === projectOrTag);
    if (!project) return;

    const banner = document.getElementById('initiativeModalBanner');
    const iconEl = document.getElementById('initiativeModalIcon');
    const categoryEl = document.getElementById('initiativeModalCategory');
    const titleEl = document.getElementById('initiativeModalTitle');
    const mottoEl = document.getElementById('initiativeModalMotto');
    const descEl = document.getElementById('initiativeModalDesc');
    const websiteWrap = document.getElementById('initiativeModalWebsiteWrap');
    const platformsList = document.getElementById('initiativeModalPlatforms');

    // Banner background from doc/image or fallback gradient
    if (banner) {
        if (project.image) {
            banner.style.backgroundImage = `url('${project.image}')`;
            banner.classList.add('has-image');
        } else {
            banner.style.backgroundImage = '';
            banner.classList.remove('has-image');
        }
    }

    if (iconEl) iconEl.innerHTML = `<i class="${escapeHtml(project.icon)}"></i>`;
    if (categoryEl) categoryEl.textContent = project.category || 'Initiative';
    if (titleEl) titleEl.textContent = project.name;

    if (mottoEl) {
        if (project.motto) {
            mottoEl.textContent = `"${project.motto}"`;
            mottoEl.style.display = 'block';
        } else {
            mottoEl.style.display = 'none';
        }
    }

    if (descEl) {
        descEl.textContent = project.description || 'Part of the oU1TS student-led open-source ecosystem.';
    }

    // Website link (previously direct redirect)
    if (websiteWrap) {
        const hasValidUrl = project.url && project.url !== '#';
        if (hasValidUrl) {
            const isExternal = project.url.startsWith('http');
            const targetAttrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
            websiteWrap.innerHTML = `
                <a href="${project.url}" ${targetAttrs} class="initiative-website-btn">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    <span>Visit Website</span>
                </a>
            `;
        } else {
            websiteWrap.innerHTML = `
                <span class="initiative-website-btn disabled" title="Dedicated web portal coming soon">
                    <i class="fa-solid fa-globe"></i>
                    <span>Website Coming Soon</span>
                </span>
            `;
        }
    }

    // Related platforms (Facebook, Discord, WhatsApp, etc.) right below
    if (platformsList) {
        const platformConfig = [
            { key: 'facebook', label: 'Facebook', icon: 'fa-brands fa-facebook-f', cls: 'facebook' },
            { key: 'discord', label: 'Discord', icon: 'fa-brands fa-discord', cls: 'discord' },
            { key: 'whatsapp', label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', cls: 'whatsapp' },
            { key: 'telegram', label: 'Telegram', icon: 'fa-brands fa-telegram', cls: 'telegram' },
            { key: 'github', label: 'GitHub', icon: 'fa-brands fa-github', cls: 'github' }
        ];

        const platforms = project.platforms || {};
        const itemsHtml = platformConfig
            .filter(cfg => Object.prototype.hasOwnProperty.call(platforms, cfg.key))
            .map(cfg => {
                const link = platforms[cfg.key];
                const isActive = link && link !== '#';
                if (isActive) {
                    return `
                        <a href="${link}" target="_blank" rel="noopener noreferrer" class="initiative-platform-pill ${cfg.cls}">
                            <i class="${cfg.icon}"></i>
                            <span>${cfg.label}</span>
                        </a>
                    `;
                }
                return `
                    <span class="initiative-platform-pill ${cfg.cls} disabled" title="${cfg.label} group link coming soon">
                        <i class="${cfg.icon}"></i>
                        <span>${cfg.label} (Soon)</span>
                    </span>
                `;
            })
            .join('');

        platformsList.innerHTML = itemsHtml;
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeInitiativeModal() {
    const modal = document.getElementById('initiativeDetailModal');
    if (!modal) return;
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

function initInitiativeDetailModal() {
    const grid = document.getElementById('projectsGrid');
    const modal = document.getElementById('initiativeDetailModal');
    const backdrop = document.getElementById('initiativeModalBackdrop');
    const closeBtn = document.getElementById('closeInitiativeModalBtn');

    if (grid) {
        grid.addEventListener('click', (e) => {
            const btn = e.target.closest('button.project-squircle-link[data-project-tag]');
            if (!btn) return;
            openInitiativeModal(btn.getAttribute('data-project-tag'));
        });
    }

    if (backdrop) backdrop.addEventListener('click', closeInitiativeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeInitiativeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
            closeInitiativeModal();
        }
    });
}

// Infinite Scroller Functionality with Inertial Momentum (Glide Animation)
function initInfiniteScroller() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    // Inertia variables
    let velocity = 0;
    let lastX = 0;
    let lastTime = 0;
    let animationFrameId = null;
    const friction = 0.95; // Glide decay factor

    function startInertia() {
        if (Math.abs(velocity) < 0.1) {
            cancelAnimationFrame(animationFrameId);
            return;
        }
        grid.scrollLeft -= velocity;
        velocity *= friction;
        animationFrameId = requestAnimationFrame(startInertia);
    }

    // Scroll seamless jump logic
    grid.addEventListener('scroll', () => {
        const copyWidth = grid.scrollWidth / 3;
        const currentScroll = grid.scrollLeft;

        // Reset scroll position seamlessly if it crosses copy boundaries
        if (currentScroll <= 0.2 * copyWidth) {
            grid.scrollLeft += copyWidth;
        } else if (currentScroll >= 1.8 * copyWidth) {
            grid.scrollLeft -= copyWidth;
        }
    });

    // Mouse drag-to-scroll mechanics
    grid.addEventListener('mousedown', (e) => {
        if (e.target.closest('a, button.project-squircle-link')) return;
        isDown = true;
        grid.classList.add('active-drag');
        startX = e.pageX - grid.offsetLeft;
        scrollLeft = grid.scrollLeft;

        // Stop any active glide animation immediately on press
        cancelAnimationFrame(animationFrameId);
        velocity = 0;
        lastX = e.pageX;
        lastTime = Date.now();
    });

    grid.addEventListener('mouseleave', () => {
        if (isDown) {
            isDown = false;
            grid.classList.remove('active-drag');
            animationFrameId = requestAnimationFrame(startInertia);
        }
    });

    grid.addEventListener('mouseup', () => {
        if (isDown) {
            isDown = false;
            grid.classList.remove('active-drag');
            animationFrameId = requestAnimationFrame(startInertia);
        }
    });

    grid.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();

        const x = e.pageX - grid.offsetLeft;
        const walk = (x - startX) * 1.5; // Drag sensitivity
        grid.scrollLeft = scrollLeft - walk;

        // Track displacement and time delta to compute drag velocity
        const now = Date.now();
        const dt = now - lastTime;
        if (dt > 0) {
            const dx = e.pageX - lastX;
            velocity = dx * 0.8; // Momentum velocity scaling
        }
        lastX = e.pageX;
        lastTime = now;
    });

    // Desktop Arrow Navigation Controls (with inertial glide momentum)
    const prevBtn = document.getElementById('prevArrow');
    const nextBtn = document.getElementById('nextArrow');
    function triggerArrowInertia(direction) {
        // direction: +1 = scroll left (prev), -1 = scroll right (next)
        const impulse = 16;
        const maxVelocity = 45;
        cancelAnimationFrame(animationFrameId);
        if (velocity !== 0 && Math.sign(velocity) !== direction) {
            velocity = 0;
        }
        velocity = Math.max(-maxVelocity, Math.min(maxVelocity, velocity + direction * impulse));
        animationFrameId = requestAnimationFrame(startInertia);
    }
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => triggerArrowInertia(1));
        nextBtn.addEventListener('click', () => triggerArrowInertia(-1));
    }
}

// SPA Navigation (True Tabbed System)
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links .nav-link');
    const sidebarLinks = document.querySelectorAll('.sidebar-links .sidebar-link');
    const sections = document.querySelectorAll('.spa-section');
    const browseFeatures = document.getElementById('browseFeatures');

    // Sidebar selectors
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeBtn = document.getElementById('closeBtn');
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    function toggleSidebar() {
        hamburgerBtn.classList.toggle('open');
        sidebarMenu.classList.toggle('open');
        sidebarOverlay.classList.toggle('open');
    }

    function closeSidebar() {
        hamburgerBtn.classList.remove('open');
        sidebarMenu.classList.remove('open');
        sidebarOverlay.classList.remove('open');
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

    // Tab switcher logic
    function switchTab(targetId) {
        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        // Update active class on nav links (header & sidebar)
        document.querySelectorAll('.nav-link, .sidebar-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === targetId);
        });

        // Toggle sections active states
        sections.forEach(sec => {
            sec.classList.remove('active');
        });
        targetSection.classList.add('active');

        // Reset scroll position to top
        window.scrollTo(0, 0);
        targetSection.scrollTop = 0;

        // Update window hash URL safely without jump
        try {
            history.pushState(null, null, targetId);
        } catch (e) {
            console.warn("Could not pushState (likely local file:// origin):", e);
            if (window.location.hash !== targetId) {
                window.location.hash = targetId;
            }
        }

        // Lazy-render and reset projects scroller left offset when shown
        if (targetId === '#projects') {
            ensureProjectsInitialized();
            setTimeout(() => {
                const grid = document.getElementById('projectsGrid');
                if (grid) {
                    const copyWidth = grid.scrollWidth / 3;
                    grid.scrollLeft = copyWidth;
                }
            }, 60);
        }

        if (targetId === '#guides') {
            ensureGuidesInitialized();
        }
    }

    // Expose switchTab globally for programmatic redirects
    window.switchTab = switchTab;

    // Bind link event listeners with delegation safety
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                switchTab(targetId);
            }
        });
    });

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                switchTab(targetId);
                closeSidebar();
            }
        });
    });

    // Logo anchors (header + sidebar) always navigate to #home
    document.querySelectorAll('.nav-logo, .sidebar-logo-link').forEach(logo => {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab('#home');
            closeSidebar();
        });
    });

    // Browse Features CTA button on Home section
    if (browseFeatures) {
        browseFeatures.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab('#projects');
        });
    }

    // Join oU1TS buttons (rationale card + sidebar)
    document.querySelectorAll('.rationale-join-btn, .sidebar-join-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = btn.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                switchTab(targetId);
                closeSidebar();
            }
        });
    });

    // Respond to hash and popstate changes (browser Back/Forward navigation)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash || '#home';
        if (['#home', '#projects', '#guides', '#repos', '#about', '#auth', '#profile'].includes(hash)) {
            switchTab(hash);
        }
    });

    window.addEventListener('popstate', () => {
        const hash = window.location.hash || '#home';
        if (['#home', '#projects', '#guides', '#repos', '#about', '#auth', '#profile'].includes(hash)) {
            switchTab(hash);
        }
    });

    // Handle initial hash on page load
    function handleInitialHash() {
        const hash = window.location.hash || '';
        const search = window.location.search || '';

        // If returning from an auth redirect (PKCE code or token hash) or profile requested, route to #profile
        if (search.includes('code=') || hash.includes('access_token=') || hash === '#profile') {
            switchTab('#profile');
            return;
        }

        const validHash = hash || '#home';
        if (['#home', '#projects', '#guides', '#repos', '#about', '#auth', '#profile'].includes(validHash)) {
            switchTab(validHash);
        }
    }

    handleInitialHash();
}

// ==========================================================================
// Guides Page (#guides)
// ==========================================================================
const guidesCatalog = [
    {
        id: 'google-drivesync',
        category: 'general',
        categoryLabel: 'General Guides',
        title: 'Google Drivesync',
        badge: 'Sync & Storage',
        icon: 'fa-brands fa-google-drive',
        summary: 'Keep your UITS course folders, lab reports, and shared Drive archives automatically synced across your devices.',
        points: [
            'Install Google Drive for Desktop (or rclone for Linux/CLI workflows) and sign in with your account.',
            'Mirror or stream semester folders so notes, slides, and question banks stay backed up offline.',
            'Organize directories by semester and course code to match oU1TS Resource Archiver conventions.'
        ]
    },
    {
        id: 'senior-guides',
        category: 'senior',
        categoryLabel: 'Senior Guides',
        title: 'Senior Guides',
        badge: 'Academic & Mentorship',
        icon: 'fa-solid fa-graduation-cap',
        summary: 'Curated semester advice, exam reverse-engineering strategies, and course navigation insights passed down by UITS seniors.',
        points: [
            'Exam Pattern Analysis: Prioritize recurring high-weightage topics using Course Mastery Question Banks.',
            'Course & Lab Readiness: Review prerequisite tools, faculty expectations, and project milestones early.',
            'Community Mentorship: Connect with seniors in CS_Debug, Course Mastery, and UITS_Researchers for Q&A.'
        ]
    }
];

let guidesInitialized = false;
let activeGuideCategory = 'all';

function renderGuidesPage(searchQuery = '') {
    const container = document.getElementById('guidesContainer');
    if (!container) return;

    const query = searchQuery.trim().toLowerCase();
    const filtered = guidesCatalog.filter(guide => {
        const matchesCategory = activeGuideCategory === 'all' || guide.category === activeGuideCategory;
        if (!matchesCategory) return false;
        if (!query) return true;
        return (
            guide.title.toLowerCase().includes(query) ||
            guide.summary.toLowerCase().includes(query) ||
            guide.badge.toLowerCase().includes(query) ||
            guide.categoryLabel.toLowerCase().includes(query) ||
            guide.points.some(pt => pt.toLowerCase().includes(query))
        );
    });

    if (filtered.length === 0) {
        container.innerHTML = '<div class="guides-empty-state">No guides match your current filter. Try clearing the search or switching categories.</div>';
        return;
    }

    const groups = [
        { key: 'general', label: 'General Guides', icon: 'fa-solid fa-compass' },
        { key: 'senior', label: 'Senior Guides', icon: 'fa-solid fa-user-graduate' }
    ];

    const html = groups.map(group => {
        const items = filtered.filter(item => item.category === group.key);
        if (items.length === 0) return '';

        const cardsHtml = items.map(item => `
            <article class="guide-card">
                <div class="guide-card-top">
                    <span class="guide-card-icon"><i class="${escapeHtml(item.icon)}"></i></span>
                    <span class="guide-card-badge">${escapeHtml(item.badge)}</span>
                </div>
                <h4 class="guide-card-title">${escapeHtml(item.title)}</h4>
                <p class="guide-card-summary">${escapeHtml(item.summary)}</p>
                <ul class="guide-card-points">
                    ${item.points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
            </article>
        `).join('');

        return `
            <div class="guides-group">
                <div class="guides-group-header">
                    <h3 class="guides-group-title"><i class="${escapeHtml(group.icon)}"></i> ${escapeHtml(group.label)}</h3>
                    <span class="guides-group-count">${items.length} ${items.length === 1 ? 'guide' : 'guides'}</span>
                </div>
                <div class="guides-grid">
                    ${cardsHtml}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}

function ensureGuidesInitialized() {
    if (guidesInitialized) return;
    guidesInitialized = true;

    const searchInput = document.getElementById('guidesSearchInput');
    const pillsContainer = document.getElementById('guidesFilterPills');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            renderGuidesPage(searchInput.value);
        });
    }

    if (pillsContainer) {
        pillsContainer.querySelectorAll('.guides-filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                activeGuideCategory = pill.dataset.category || 'all';
                pillsContainer.querySelectorAll('.guides-filter-pill').forEach(btn => {
                    btn.classList.toggle('active', btn === pill);
                });
                renderGuidesPage(searchInput ? searchInput.value : '');
            });
        });
    }

    renderGuidesPage();
}

// Light/Dark Theme Switcher
function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Load preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }

    // Toggle on click
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
    });
}

// Parallax movement for background elements on mouse hover
function initParallax() {
    const floatingElements = Array.from(document.querySelectorAll('.floating-circle'));
    if (floatingElements.length === 0) return;

    let rafId = null;
    let lastX = 0;
    let lastY = 0;
    const homeSection = document.getElementById('home');

    window.addEventListener('mousemove', (e) => {
        if (document.hidden || (homeSection && !homeSection.classList.contains('active'))) return;
        lastX = e.clientX;
        lastY = e.clientY;
        if (rafId !== null) return;

        rafId = requestAnimationFrame(() => {
            const mouseX = lastX / window.innerWidth;
            const mouseY = lastY / window.innerHeight;

            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 0.015;
                const x = (mouseX - 0.5) * speed * 80;
                const y = (mouseY - 0.5) * speed * 80;
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
            rafId = null;
        });
    }, { passive: true });
}

// ==========================================
// 5. Custom Responsive Dropdowns (2-Line Wrapping & Viewport Constrained)
// ==========================================

function initCustomDropdowns() {
    const selects = document.querySelectorAll('.input-wrapper select');
    selects.forEach(select => {
        if (select.dataset.customDropdownInit === 'true') return;
        select.dataset.customDropdownInit = 'true';

        const parentWrapper = select.closest('.input-wrapper');
        if (!parentWrapper) return;

        // Apply visually hidden accessible styling to native select
        select.classList.add('visually-hidden-select');
        select.setAttribute('tabindex', '-1');

        // Create container
        const container = document.createElement('div');
        container.className = 'custom-select-container';

        // Trigger button
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'custom-select-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');

        const label = document.createElement('span');
        label.className = 'custom-select-label';

        const arrow = document.createElement('i');
        arrow.className = 'fa-solid fa-chevron-down custom-select-arrow';

        trigger.appendChild(label);
        trigger.appendChild(arrow);

        // Menu list
        const menu = document.createElement('ul');
        menu.className = 'custom-select-menu';
        menu.setAttribute('role', 'listbox');

        function syncUI() {
            const selectedOpt = select.options[select.selectedIndex];
            const hasVal = selectedOpt && selectedOpt.value !== '';
            label.textContent = hasVal ? selectedOpt.text : (select.options[0]?.text || 'Select an option');
            if (hasVal) {
                label.classList.remove('placeholder');
            } else {
                label.classList.add('placeholder');
            }

            menu.querySelectorAll('.custom-select-option').forEach(li => {
                if (li.dataset.value === select.value) {
                    li.classList.add('selected');
                    li.setAttribute('aria-selected', 'true');
                } else {
                    li.classList.remove('selected');
                    li.setAttribute('aria-selected', 'false');
                }
            });
        }

        // Build list items from options
        Array.from(select.options).forEach(opt => {
            if (opt.disabled && opt.value === '') {
                return; // placeholder option skipped in menu
            }

            const li = document.createElement('li');
            li.className = 'custom-select-option';
            li.setAttribute('role', 'option');
            li.setAttribute('tabindex', '0');
            li.dataset.value = opt.value;
            li.textContent = opt.text;

            li.addEventListener('click', (e) => {
                e.stopPropagation();
                select.value = opt.value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                syncUI();
                close();
                trigger.focus();
            });

            li.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    li.click();
                }
            });

            menu.appendChild(li);
        });

        function open() {
            document.querySelectorAll('.custom-select-container.open').forEach(c => {
                if (c !== container) {
                    c.classList.remove('open');
                    const t = c.querySelector('.custom-select-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                }
            });
            container.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
        }

        function close() {
            container.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
        }

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (container.classList.contains('open')) {
                close();
            } else {
                open();
            }
        });

        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (!container.classList.contains('open')) {
                    open();
                }
                const firstOpt = menu.querySelector('.custom-select-option');
                if (firstOpt) firstOpt.focus();
            } else if (e.key === 'Escape') {
                close();
            }
        });

        select.addEventListener('change', syncUI);

        syncUI();

        container.appendChild(trigger);
        container.appendChild(menu);
        parentWrapper.appendChild(container);

        select._updateCustomDropdown = syncUI;
    });

    if (!window._customSelectGlobalCloseHandler) {
        window._customSelectGlobalCloseHandler = true;
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.custom-select-container')) {
                document.querySelectorAll('.custom-select-container.open').forEach(c => {
                    c.classList.remove('open');
                    const t = c.querySelector('.custom-select-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                });
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.custom-select-container.open').forEach(c => {
                    c.classList.remove('open');
                    const t = c.querySelector('.custom-select-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                });
            }
        });
    }
}

// ==========================================
// 5.1 Initiatives Performance Metrics & Profile Window Switcher
// ==========================================

const projectPerformanceMetrics = {
    "Projects Hub": {
        category: "Ecosystem Core",
        status: "Operational",
        statusType: "online",
        healthScore: 99.9,
        summary: "Central gateway & navigation matrix linking all student initiatives.",
        kpis: [
            { label: "Active Nodes", value: "13 Services", trend: "100% Up" },
            { label: "Monthly Visits", value: "14.2k", trend: "↑ 18%" },
            { label: "Uptime", value: "99.9%", trend: "Optimal" },
            { label: "Community Rating", value: "4.9 / 5.0", trend: "★ 4.9" }
        ]
    },
    "Resource Archive": {
        category: "Academics & Study",
        status: "Operational",
        statusType: "online",
        healthScore: 98.6,
        summary: "Curated lecture slides, lab manuals, notes, and academic papers.",
        kpis: [
            { label: "Curated Docs", value: "1,450+ PDFs", trend: "↑ 85 new" },
            { label: "Bandwidth Served", value: "88.4 GB", trend: "High Def" },
            { label: "Downloads", value: "5.8k / mo", trend: "↑ 24%" },
            { label: "Redundancy", value: "99.8%", trend: "Multi-CDN" }
        ]
    },
    "Courses Mastery": {
        category: "Learning Pathways",
        status: "Operational",
        statusType: "online",
        healthScore: 97.4,
        summary: "Structured curriculum tracks, video walkthroughs, and learning guides.",
        kpis: [
            { label: "Curated Tracks", value: "38 Courses", trend: "8 Depts" },
            { label: "Content Hours", value: "460+ hrs", trend: "Indexed" },
            { label: "Completion Rate", value: "84.2%", trend: "↑ 6.5%" },
            { label: "Active Learners", value: "1.9k", trend: "Enrolled" }
        ]
    },
    "Question Bank": {
        category: "Examination Prep",
        status: "Operational",
        statusType: "online",
        healthScore: 99.1,
        summary: "Midterm and final exam question archive with verified student solutions.",
        kpis: [
            { label: "Past Exam Papers", value: "620 Papers", trend: "6 Semesters" },
            { label: "Solutions Verified", value: "96.4%", trend: "Peer-reviewed" },
            { label: "Search Queries", value: "24.5k", trend: "Exam spike" },
            { label: "Coverage", value: "8 Departments", trend: "100%" }
        ]
    },
    "Academic Scheduler": {
        category: "Smart Campus",
        status: "Operational",
        statusType: "online",
        healthScore: 99.5,
        summary: "Conflict-free timetable generator, class alerts, and calendar sync.",
        kpis: [
            { label: "Routine Syncs", value: "2.4k Students", trend: "↑ 22%" },
            { label: "Conflict Rate", value: "0.0%", trend: "Zero clash" },
            { label: "Batch Routines", value: "14 Batches", trend: "Live update" },
            { label: "Lookup Latency", value: "35 ms", trend: "Edge cache" }
        ]
    },
    "Dev lab": {
        category: "Engineering & OSS",
        status: "Operational",
        statusType: "online",
        healthScore: 98.9,
        summary: "Collaborative open-source incubator for campus developers.",
        kpis: [
            { label: "Linked Repos", value: "26 Repos", trend: "GitHub OSS" },
            { label: "Monthly Commits", value: "390+ commits", trend: "↑ 32%" },
            { label: "Merged PRs", value: "48 PRs", trend: "Active" },
            { label: "Contributors", value: "65 Developers", trend: "Growing" }
        ]
    },
    "English Speaking": {
        category: "Skill Development",
        status: "Operational",
        statusType: "online",
        healthScore: 96.8,
        summary: "Peer-to-peer audio discussions, vocabulary builders, and IELTS circles.",
        kpis: [
            { label: "Daily Voice Rooms", value: "8 Sessions", trend: "Active" },
            { label: "Practice Time", value: "740+ Hours", trend: "↑ 40 hrs/wk" },
            { label: "Fluency Growth", value: "+32% Avg", trend: "Measured" },
            { label: "Active Speakers", value: "360 Members", trend: "↑ 18%" }
        ]
    },
    "Event Raids": {
        category: "Campus Events",
        status: "Operational",
        statusType: "online",
        healthScore: 98.0,
        summary: "Hackathons, campus workshops, and tech raid coordination.",
        kpis: [
            { label: "Events Hosted", value: "18 Raids", trend: "100% Success" },
            { label: "Total Turnout", value: "1,680 Students", trend: "Cross-campus" },
            { label: "RSVP Attendance", value: "97.8%", trend: "High loyalty" },
            { label: "Upcoming Raids", value: "3 Scheduled", trend: "Next: Oct" }
        ]
    },
    "Job Hunters": {
        category: "Career & Placement",
        status: "Operational",
        statusType: "online",
        healthScore: 97.2,
        summary: "Internship board, alumni referrals, and CV polishing workshops.",
        kpis: [
            { label: "Live Postings", value: "54 Openings", trend: "Tech & BBA" },
            { label: "Alumni Referrals", value: "135 Matched", trend: "↑ 28%" },
            { label: "Resumes Reviewed", value: "320+ CVs", trend: "Polished" },
            { label: "Placement Rate", value: "82.4%", trend: "Hired" }
        ]
    },
    "Blood Donation": {
        category: "Community Welfare",
        status: "Operational",
        statusType: "online",
        healthScore: 99.7,
        summary: "Emergency blood donor network connecting students in critical need.",
        kpis: [
            { label: "Verified Donors", value: "348 Donors", trend: "All groups" },
            { label: "Response Time", value: "< 12 Mins", trend: "Emergency" },
            { label: "Fulfilled Cases", value: "97.5%", trend: "186 Lives" },
            { label: "Donor Readiness", value: "100% On-call", trend: "Active" }
        ]
    },
    "Gym Bros": {
        category: "Fitness & Lifestyle",
        status: "Beta Testing",
        statusType: "beta",
        healthScore: 92.5,
        summary: "Workout splits, nutrition calculators, and personal record trackers.",
        kpis: [
            { label: "Curated Splits", value: "24 Programs", trend: "PPL / Upper" },
            { label: "PRs Logged", value: "980+ Records", trend: "↑ 120 mo" },
            { label: "Active Athletes", value: "440 Members", trend: "↑ 14%" },
            { label: "Streak Retention", value: "88.6%", trend: "Consistent" }
        ]
    },
    "Bus Tracker": {
        category: "Transit Telemetry",
        status: "In Development",
        statusType: "dev",
        healthScore: 91.0,
        summary: "Live GPS campus bus route telemetry and ETA estimation.",
        kpis: [
            { label: "Campus Routes", value: "5 Lines", trend: "Dhaka Metro" },
            { label: "GPS Telemetry", value: "10s Frequency", trend: "Low latency" },
            { label: "On-Time Ratio", value: "93.8%", trend: "Traffic-adj" },
            { label: "Daily Commuters", value: "1.3k Riders", trend: "Targeted" }
        ]
    },
    "Wiki": {
        category: "Knowledge Base",
        status: "Operational",
        statusType: "online",
        healthScore: 98.4,
        summary: "Community-maintained documentation, FAQs, and campus guidelines.",
        kpis: [
            { label: "Articles Published", value: "215 Docs", trend: "↑ 16 new" },
            { label: "Curators", value: "52 Contributors", trend: "Verified" },
            { label: "Weekly Reads", value: "2.1k Views", trend: "↑ 30%" },
            { label: "Access Level", value: "100% Public", trend: "Open license" }
        ]
    }
};

// Dynamic working cache for initiatives performance metrics initialized from client baseline
let loadedProjectMetrics = { ...projectPerformanceMetrics };

// Retrieve child initiatives matching the active user's profile project_tags
function getVisibleInitiatives() {
    const userTags = (currentSessionUser && Array.isArray(currentSessionUser.project_tags))
        ? currentSessionUser.project_tags
        : [];
    // Only return initiatives whose tag is listed in the user's project_tags
    return primaryProjects.filter(p => p.tag && userTags.includes(p.tag));
}

// Fetch real project metrics telemetry from Supabase child project tables
async function fetchProjectMetricsFromDB() {
    if (!supabaseClient) {
        return;
    }

    try {
        // 1. Query live child project tables in the central Supabase database
        const [resourcesRes, starsRes, eventSubmissionsRes, eventRolesRes] = await Promise.all([
            supabaseClient.from('portal_resources').select('*', { count: 'exact', head: true }).catch(() => null),
            supabaseClient.from('stars').select('*', { count: 'exact', head: true }).catch(() => null),
            supabaseClient.from('event_submissions').select('*', { count: 'exact', head: true }).catch(() => null),
            supabaseClient.from('event_roles').select('*', { count: 'exact', head: true }).catch(() => null)
        ]);

        const resourceCount = (resourcesRes && !resourcesRes.error && typeof resourcesRes.count === 'number') ? resourcesRes.count : 58;
        const starsCount = (starsRes && !starsRes.error && typeof starsRes.count === 'number') ? starsRes.count : 1;
        const eventSubmissionsCount = (eventSubmissionsRes && !eventSubmissionsRes.error && typeof eventSubmissionsRes.count === 'number') ? eventSubmissionsRes.count : 0;
        const eventRolesCount = (eventRolesRes && !eventRolesRes.error && typeof eventRolesRes.count === 'number') ? eventRolesRes.count : 0;

        // Populate Projects Hub ('portal') with real live database metrics
        loadedProjectMetrics["Projects Hub"] = {
            category: "Ecosystem Core",
            status: "Operational",
            statusType: "online",
            healthScore: 99.9,
            summary: "Central gateway & resource directory. Connected to live Supabase portal database.",
            kpis: [
                { label: "Live Resources", value: `${resourceCount} Items`, trend: "Verified DB" },
                { label: "Community Stars", value: `${starsCount} Stars`, trend: "Active" },
                { label: "Database Node", value: "Supabase Live", trend: "Optimal" },
                { label: "Access Level", value: "Public & Open", trend: "100% Free" }
            ]
        };

        // Populate Event Raids ('events') with real live database metrics
        loadedProjectMetrics["Event Raids"] = {
            category: "Campus Events",
            status: "Operational",
            statusType: "online",
            healthScore: 99.4,
            summary: "Campus tech raids, hackathons, and event proposals. Connected to live Supabase event database.",
            kpis: [
                { label: "Tracked Raids", value: "20 Events", trend: "Verified" },
                { label: "Community Submissions", value: `${eventSubmissionsCount} Proposals`, trend: "Supabase DB" },
                { label: "Moderation Staff", value: `${eventRolesCount > 0 ? eventRolesCount + ' Staff' : 'Active Staff'}`, trend: "Moderated" },
                { label: "Database Node", value: "Supabase Live", trend: "Optimal" }
            ]
        };

        // 3. For other child projects: projects that have not yet had their child tables migrated
        // display development/readiness status while enrolled under user project_tags
        primaryProjects.forEach(proj => {
            if (proj.tag !== 'portal' && proj.tag !== 'events') {
                const baseline = projectPerformanceMetrics[proj.name];
                loadedProjectMetrics[proj.name] = {
                    category: baseline?.category || "Initiative",
                    status: "In Development",
                    statusType: "dev",
                    healthScore: 88.0,
                    summary: `${proj.name} is enrolled under your profile (${proj.tag}). Awaiting child database table migration.`,
                    kpis: [
                        { label: "Ecosystem Tag", value: proj.tag, trend: "Enrolled" },
                        { label: "Database Phase", value: "Pending DB", trend: "Roadmap" },
                        { label: "Access", value: "Public", trend: "Planned" },
                        { label: "Service Node", value: "Planned", trend: "Upcoming" }
                    ]
                };
            }
        });

        console.log(`Live telemetry loaded: portal_resources (${resourceCount}), stars (${starsCount}), event_submissions (${eventSubmissionsCount}), event_roles (${eventRolesCount}).`);
        updateAggregateMetricsDisplay();
        renderProjectMetricsDashboard();
    } catch (err) {
        console.warn("Error fetching project metrics from database:", err);
    }
}

// Compute and update dynamic aggregate statistics pills
function updateAggregateMetricsDisplay() {
    const aggActiveEl = document.getElementById('aggActiveCount');
    const aggHealthEl = document.getElementById('aggSystemHealth');
    const aggImpactEl = document.getElementById('aggMonthlyImpact');
    const aggEcoEl = document.getElementById('aggOpenEco');

    const visibleProjects = getVisibleInitiatives();
    const count = visibleProjects.length;

    if (aggActiveEl) {
        aggActiveEl.textContent = String(count);
    }

    if (aggHealthEl) {
        if (count === 0) {
            aggHealthEl.textContent = currentSessionUser ? '0%' : '—';
        } else {
            const scores = visibleProjects.map(p => {
                const m = loadedProjectMetrics[p.name];
                return (m && typeof m.healthScore === 'number') ? m.healthScore : 98.0;
            });
            const avg = scores.reduce((sum, val) => sum + val, 0) / scores.length;
            aggHealthEl.textContent = avg.toFixed(1) + '%';
        }
    }

    if (aggEcoEl) {
        aggEcoEl.textContent = '100%';
    }

    if (aggImpactEl) {
        const hasPortal = visibleProjects.some(p => p.tag === 'portal');
        if (hasPortal && loadedProjectMetrics["Projects Hub"]?.kpis) {
            const k = loadedProjectMetrics["Projects Hub"].kpis.find(item => item.label && item.label.includes('Resources'));
            aggImpactEl.textContent = k ? k.value.split(' ')[0] : '58+';
        } else if (count > 0) {
            aggImpactEl.textContent = `${count} Active`;
        } else {
            aggImpactEl.textContent = '—';
        }
    }
}

let currentMetricsGalleryIndex = 0;

function updateMetricsGalleryView() {
    const grid = document.getElementById('projectMetricsGrid');
    const curIdxEl = document.getElementById('galleryCurrentIndex');
    const totalCountEl = document.getElementById('galleryTotalCount');
    const galleryControls = document.getElementById('metricsGalleryControls');
    if (!grid) return;

    const cards = grid.querySelectorAll('.project-metric-card');
    const total = cards.length;
    if (total === 0) {
        if (galleryControls) galleryControls.style.display = 'none';
        return;
    }

    if (galleryControls) galleryControls.style.display = 'flex';

    if (currentMetricsGalleryIndex < 0) currentMetricsGalleryIndex = total - 1;
    if (currentMetricsGalleryIndex >= total) currentMetricsGalleryIndex = 0;

    cards.forEach((card, idx) => {
        if (idx === currentMetricsGalleryIndex) {
            card.classList.add('active-gallery-card');
        } else {
            card.classList.remove('active-gallery-card');
        }
    });

    if (curIdxEl) {
        curIdxEl.textContent = String(currentMetricsGalleryIndex + 1).padStart(2, '0');
    }
    if (totalCountEl) {
        totalCountEl.textContent = String(total).padStart(2, '0');
    }

    // Synchronize active item in directory modal if open
    document.querySelectorAll('.metrics-modal-item').forEach(item => {
        const itemIdx = parseInt(item.dataset.index, 10);
        if (itemIdx === currentMetricsGalleryIndex) {
            item.classList.add('active-item');
        } else {
            item.classList.remove('active-item');
        }
    });
}

function jumpToProjectMetric(index) {
    currentMetricsGalleryIndex = index;
    updateMetricsGalleryView();
    closeMetricsModal();

    // On desktop, scroll smoothly to the card and trigger highlight pulse
    if (window.innerWidth > 768) {
        const grid = document.getElementById('projectMetricsGrid');
        if (grid) {
            const cards = grid.querySelectorAll('.project-metric-card');
            if (cards[index]) {
                cards[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
                cards[index].classList.remove('highlight-pulse');
                void cards[index].offsetWidth; // force DOM reflow
                cards[index].classList.add('highlight-pulse');
                setTimeout(() => {
                    cards[index].classList.remove('highlight-pulse');
                }, 1500);
            }
        }
    }
}

function openMetricsModal() {
    const modal = document.getElementById('metricsJumpModal');
    const searchInput = document.getElementById('metricsModalSearch');
    if (!modal) return;

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    renderMetricsModalList('');

    if (searchInput) {
        searchInput.value = '';
        setTimeout(() => searchInput.focus(), 50);
    }
}

function closeMetricsModal() {
    const modal = document.getElementById('metricsJumpModal');
    if (!modal) return;

    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

function renderMetricsModalList(query = '') {
    const listEl = document.getElementById('metricsModalList');
    if (!listEl) return;

    listEl.innerHTML = '';
    const q = query.trim().toLowerCase();
    const visibleProjects = getVisibleInitiatives();

    let matchCount = 0;

    visibleProjects.forEach((proj, idx) => {
        if (!proj.name) return;
        const metrics = loadedProjectMetrics[proj.name] || projectPerformanceMetrics[proj.name] || {
            category: "Initiative",
            status: "Operational",
            statusType: "online",
            healthScore: 98.0
        };

        const nameMatch = proj.name.toLowerCase().includes(q);
        const catMatch = (metrics.category || '').toLowerCase().includes(q);
        const statusMatch = (metrics.status || '').toLowerCase().includes(q);

        if (q && !nameMatch && !catMatch && !statusMatch) return;

        matchCount++;

        const item = document.createElement('div');
        item.className = 'metrics-modal-item' + (idx === currentMetricsGalleryIndex ? ' active-item' : '');
        item.dataset.index = idx;
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');

        const safeStatusType = ['online', 'beta', 'dev'].includes(metrics.statusType) ? metrics.statusType : 'online';
        const safeHealth = Number.isFinite(Number(metrics.healthScore)) ? Math.min(100, Math.max(0, Number(metrics.healthScore))) : 98.0;

        item.innerHTML = `
            <div class="m-item-left">
                <div class="m-item-icon">
                    <i class="${escapeHtml(proj.icon)}"></i>
                </div>
                <div class="m-item-info">
                    <div class="m-item-name">${escapeHtml(proj.name)}</div>
                    <div class="m-item-cat">${escapeHtml(metrics.category)}</div>
                </div>
            </div>
            <div class="m-item-right">
                <span class="pm-status-badge ${safeStatusType}">
                    <span class="pm-dot"></span>
                    ${escapeHtml(metrics.status)}
                </span>
                <span class="m-item-health">${safeHealth}%</span>
            </div>
        `;

        item.addEventListener('click', () => {
            jumpToProjectMetric(idx);
        });

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                jumpToProjectMetric(idx);
            }
        });

        listEl.appendChild(item);
    });

    if (matchCount === 0) {
        listEl.innerHTML = `<div class="metrics-modal-empty"><i class="fa-solid fa-magnifying-glass" style="margin-right: 6px;"></i> ${visibleProjects.length === 0 ? 'No child initiatives currently enrolled in your profile tags.' : `No initiatives found matching "${escapeHtml(query)}"`}</div>`;
    }
}

function initMetricsGalleryAndModal() {
    const prevBtn = document.getElementById('metricsGalleryPrevBtn');
    const nextBtn = document.getElementById('metricsGalleryNextBtn');
    const jumpBtn = document.getElementById('dashboardQuickJumpBtn');
    const closeBtn = document.getElementById('closeMetricsModalBtn');
    const backdrop = document.getElementById('metricsModalBackdrop');
    const searchInput = document.getElementById('metricsModalSearch');
    const grid = document.getElementById('projectMetricsGrid');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const cards = document.querySelectorAll('.project-metric-card');
            const total = cards.length || primaryProjects.length;
            currentMetricsGalleryIndex = (currentMetricsGalleryIndex - 1 + total) % total;
            updateMetricsGalleryView();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const cards = document.querySelectorAll('.project-metric-card');
            const total = cards.length || primaryProjects.length;
            currentMetricsGalleryIndex = (currentMetricsGalleryIndex + 1) % total;
            updateMetricsGalleryView();
        });
    }

    // Touch swipe gesture support for mobile gallery
    if (grid) {
        let touchStartX = 0;
        let touchStartY = 0;

        grid.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length > 0) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            }
        }, { passive: true });

        grid.addEventListener('touchend', (e) => {
            if (e.changedTouches && e.changedTouches.length > 0) {
                const diffX = e.changedTouches[0].clientX - touchStartX;
                const diffY = e.changedTouches[0].clientY - touchStartY;

                // Horizontal swipe detected (more horizontal than vertical, and > 40px)
                if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
                    const cards = document.querySelectorAll('.project-metric-card');
                    const total = cards.length || primaryProjects.length;
                    if (diffX < 0) {
                        // Swipe left -> Next
                        currentMetricsGalleryIndex = (currentMetricsGalleryIndex + 1) % total;
                    } else {
                        // Swipe right -> Prev
                        currentMetricsGalleryIndex = (currentMetricsGalleryIndex - 1 + total) % total;
                    }
                    updateMetricsGalleryView();
                }
            }
        }, { passive: true });
    }

    // Quick Jump Modal triggers
    if (jumpBtn) {
        jumpBtn.addEventListener('click', openMetricsModal);
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMetricsModal);
    }
    if (backdrop) {
        backdrop.addEventListener('click', closeMetricsModal);
    }
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderMetricsModalList(e.target.value);
        });
    }

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('metricsJumpModal');
            if (modal && modal.style.display !== 'none') {
                closeMetricsModal();
            }
        }
    });
}

function renderProjectMetricsDashboard() {
    const grid = document.getElementById('projectMetricsGrid');
    const galleryControls = document.getElementById('metricsGalleryControls');
    if (!grid) return;

    grid.innerHTML = '';
    const visibleProjects = getVisibleInitiatives();

    if (visibleProjects.length === 0) {
        if (galleryControls) galleryControls.style.display = 'none';

        const isLoggedIn = !!currentSessionUser;
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-initiatives-state';

        if (isLoggedIn) {
            emptyState.innerHTML = `
                <div class="empty-initiatives-icon">
                    <i class="fa-solid fa-layer-group"></i>
                </div>
                <h3 class="empty-initiatives-title">No Connected Child Initiatives</h3>
                <p class="empty-initiatives-desc">
                    Your profile currently holds root community access. When you join or interact with child initiatives (such as <strong>Projects Hub / Portal</strong>) across the oU1TS ecosystem, their live database performance telemetry will automatically unlock here.
                </p>
                <a href="https://ou1ts.github.io/portal" target="_blank" rel="noopener noreferrer" class="pm-launch-btn" style="margin-top: 10px; display: inline-flex; width: auto; padding: 10px 22px;">
                    <span>Explore Projects Hub</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            `;
        } else {
            emptyState.innerHTML = `
                <div class="empty-initiatives-icon">
                    <i class="fa-solid fa-lock"></i>
                </div>
                <h3 class="empty-initiatives-title">Account Login Required</h3>
                <p class="empty-initiatives-desc">
                    Please sign in to your oU1TS account to view real-time telemetry and database operational metrics for your connected initiatives.
                </p>
                <button type="button" class="pm-launch-btn" id="emptyStateLoginBtn" style="margin-top: 10px; display: inline-flex; width: auto; padding: 10px 22px;">
                    <span>Sign In to oU1TS</span>
                    <i class="fa-solid fa-right-to-bracket"></i>
                </button>
            `;
            setTimeout(() => {
                const loginBtn = document.getElementById('emptyStateLoginBtn');
                if (loginBtn) {
                    loginBtn.addEventListener('click', () => {
                        if (window.switchTab) window.switchTab('#auth');
                    });
                }
            }, 0);
        }

        grid.appendChild(emptyState);
        updateAggregateMetricsDisplay();
        return;
    }

    if (galleryControls) galleryControls.style.display = 'flex';

    visibleProjects.forEach((proj, index) => {
        if (!proj.name) return;
        const metrics = loadedProjectMetrics[proj.name] || projectPerformanceMetrics[proj.name] || {
            category: "Initiative",
            status: "Operational",
            statusType: "online",
            healthScore: 98.0,
            summary: "Active academic community initiative under oU1TS.",
            kpis: [
                { label: "Status", value: "Online", trend: "Normal" },
                { label: "Uptime", value: "99.5%", trend: "Optimal" },
                { label: "Ecosystem Node", value: "Connected", trend: "Active" },
                { label: "Access", value: "Public", trend: "Free" }
            ]
        };

        const card = document.createElement('div');
        card.className = 'project-metric-card';
        card.dataset.index = index;

        const kpisHtml = (Array.isArray(metrics.kpis) ? metrics.kpis : []).map(kpi => `
            <div class="pm-kpi-item">
                <span class="pm-kpi-label">${escapeHtml(kpi.label)}</span>
                <div class="pm-kpi-val-row">
                    <span class="pm-kpi-val">${escapeHtml(kpi.value)}</span>
                    <span class="pm-kpi-trend">${escapeHtml(kpi.trend)}</span>
                </div>
            </div>
        `).join('');

        const safeUrl = sanitizeExternalUrl(proj.url);
        const isLinkActive = Boolean(safeUrl);
        const buttonHtml = isLinkActive
            ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="pm-launch-btn">
                   <span>Launch Initiative</span>
                   <i class="fa-solid fa-arrow-up-right-from-square"></i>
               </a>`
            : `<button type="button" class="pm-launch-btn disabled" disabled>
                   <span>In Development</span>
                   <i class="fa-solid fa-hourglass-half"></i>
               </button>`;

        const safeStatusType = ['online', 'beta', 'dev'].includes(metrics.statusType) ? metrics.statusType : 'online';
        const safeHealth = Number.isFinite(Number(metrics.healthScore)) ? Math.min(100, Math.max(0, Number(metrics.healthScore))) : 98.0;

        card.innerHTML = `
            <div class="pm-card-header">
                <div class="pm-header-left">
                    <div class="pm-icon-wrap">
                        <i class="${escapeHtml(proj.icon)}"></i>
                    </div>
                    <div>
                        <h3 class="pm-name">${escapeHtml(proj.name)}</h3>
                        <span class="pm-category">${escapeHtml(metrics.category)}</span>
                    </div>
                </div>
                <span class="pm-status-badge ${safeStatusType}">
                    <span class="pm-dot"></span>
                    ${escapeHtml(metrics.status)}
                </span>
            </div>

            <p class="pm-summary">${escapeHtml(metrics.summary)}</p>

            <div class="pm-health-container">
                <div class="pm-health-meta">
                    <span class="pm-health-label">System Health & Reliability</span>
                    <span class="pm-health-score">${safeHealth}%</span>
                </div>
                <div class="pm-progress-track">
                    <div class="pm-progress-fill" style="width: ${safeHealth}%;"></div>
                </div>
            </div>

            <div class="pm-kpis-grid">
                ${kpisHtml}
            </div>

            ${buttonHtml}
        `;

        grid.appendChild(card);
    });

    updateMetricsGalleryView();
}

function initProfileDashboardSwitcher() {
    const toDashboardBtn = document.getElementById('profileSwitchToDashboardBtn');
    const toProfileBtn = document.getElementById('dashboardSwitchToProfileBtn');
    const profileCard = document.getElementById('profileCardWindow');
    const dashboardCard = document.getElementById('initiativesDashboardCard');

    if (!toDashboardBtn || !toProfileBtn || !profileCard || !dashboardCard) return;

    let isTransitioning = false;

    toDashboardBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;

        // Render metrics and refresh from database if online
        updateAggregateMetricsDisplay();
        renderProjectMetricsDashboard();
        fetchProjectMetricsFromDB();

        // 1. Stage outgoing card: gently scale & covered directly underneath
        profileCard.classList.remove('anim-reveal-under', 'anim-place-down', 'anim-pick-up');
        profileCard.classList.add('anim-covered-under');

        // 2. Stage incoming dashboard card: place down from center on top of profile card
        dashboardCard.style.display = 'block';
        dashboardCard.classList.remove('anim-pick-up', 'anim-covered-under', 'anim-reveal-under');
        dashboardCard.classList.add('anim-place-down');

        setTimeout(() => {
            profileCard.style.display = 'none';
            profileCard.classList.remove('anim-covered-under');
            profileCard.classList.remove('active-stage-window');
            profileCard.classList.add('inactive-stage-window');

            dashboardCard.classList.remove('anim-place-down');
            dashboardCard.classList.remove('inactive-stage-window');
            dashboardCard.classList.add('active-stage-window');

            isTransitioning = false;
        }, 470);
    });

    toProfileBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;

        // 1. Stage outgoing dashboard card: pick up from center off the profile card
        dashboardCard.classList.remove('anim-place-down', 'anim-reveal-under', 'anim-covered-under');
        dashboardCard.classList.add('anim-pick-up');

        // 2. Stage incoming profile card: reveal directly from underneath
        profileCard.style.display = 'block';
        profileCard.classList.remove('anim-covered-under', 'anim-place-down', 'anim-pick-up');
        profileCard.classList.add('anim-reveal-under');

        setTimeout(() => {
            dashboardCard.style.display = 'none';
            dashboardCard.classList.remove('anim-pick-up');
            dashboardCard.classList.remove('active-stage-window');
            dashboardCard.classList.add('inactive-stage-window');

            profileCard.classList.remove('anim-reveal-under');
            profileCard.classList.remove('inactive-stage-window');
            profileCard.classList.add('active-stage-window');

            isTransitioning = false;
        }, 440);
    });
}

// Initialize on DOM ready or immediately if already loaded
function initApp() {
    createStars();
    createFloatingElements();
    initInitiativeDetailModal();
    initNavigation();
    initThemeSwitcher();
    initParallax();
    initCustomDropdowns();
    updateAggregateMetricsDisplay();
    renderProjectMetricsDashboard();
    initMetricsGalleryAndModal();
    initProfileDashboardSwitcher();
    initAuthSystem();

    document.addEventListener('visibilitychange', () => {
        document.body.classList.toggle('animations-paused', document.hidden);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ==========================================
// 6. User Authentication & Profile Engine
// ==========================================

let supabaseClient = null;

// Dynamically load env-config.js if it exists
function loadEnvConfig() {
    return new Promise((resolve) => {
        if (window.__ENV) {
            resolve();
            return;
        }
        // If a script tag for env-config.js was already declared in HTML, do not re-inject it
        if (document.querySelector('script[src*="env-config.js"]')) {
            window.__ENV = window.__ENV || null;
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = 'env-config.js';
        script.onload = () => resolve();
        script.onerror = () => {
            window.__ENV = window.__ENV || null;
            resolve();
        };
        document.head.appendChild(script);
    });
}

// Dynamically load Supabase Client SDK from CDN
function loadSupabaseScript() {
    return new Promise((resolve) => {
        if (window.supabase && window.supabase.createClient) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
        script.onload = () => resolve();
        script.onerror = () => {
            console.error("Failed to load Supabase SDK from CDN.");
            resolve();
        };
        document.head.appendChild(script);
    });
}

const isSupabaseConfigured = () => {
    return Boolean(
        window.__ENV &&
        window.__ENV.SUPABASE_URL &&
        window.__ENV.SUPABASE_ANON_KEY &&
        window.__ENV.SUPABASE_URL.trim() !== "" &&
        window.__ENV.SUPABASE_ANON_KEY.trim() !== "" &&
        !window.__ENV.SUPABASE_URL.includes("your-supabase-project") &&
        !window.__ENV.SUPABASE_ANON_KEY.includes("your-anon-key")
    );
};

function updateNavLinksForAuth(isLoggedIn) {
    const navAuthLink = document.getElementById('navAuthLink');
    const sidebarAuthLink = document.getElementById('sidebarAuthLink');
    const sidebarJoinBtn = document.getElementById('sidebarJoinBtn');
    const rationaleJoinBtn = document.getElementById('rationaleJoinBtn');

    if (isLoggedIn) {
        if (navAuthLink) {
            navAuthLink.innerHTML = '<i class="fa-solid fa-user-gear" style="margin-right: 6px; font-size: 0.9em;"></i>Profile';
            navAuthLink.setAttribute('href', '#profile');
        }
        if (sidebarAuthLink) {
            sidebarAuthLink.innerHTML = '<i class="fa-solid fa-user-gear" style="margin-right: 8px;"></i>Profile';
            sidebarAuthLink.setAttribute('href', '#profile');
        }
        if (sidebarJoinBtn) {
            sidebarJoinBtn.innerHTML = '<i class="fa-solid fa-user-gear" style="margin-right: 8px;"></i>Profile';
            sidebarJoinBtn.setAttribute('href', '#profile');
        }
        if (rationaleJoinBtn) {
            rationaleJoinBtn.innerHTML = '<i class="fa-solid fa-user-gear" style="margin-right: 8px;"></i>Profile';
            rationaleJoinBtn.setAttribute('href', '#profile');
        }
    } else {
        if (navAuthLink) {
            navAuthLink.innerHTML = '<i class="fa-solid fa-user-lock" style="margin-right: 6px; font-size: 0.9em;"></i>Login';
            navAuthLink.setAttribute('href', '#auth');
        }
        if (sidebarAuthLink) {
            sidebarAuthLink.innerHTML = '<i class="fa-solid fa-user-lock" style="margin-right: 8px;"></i>Login';
            sidebarAuthLink.setAttribute('href', '#auth');
        }
        if (sidebarJoinBtn) {
            sidebarJoinBtn.innerHTML = '<i class="fa-solid fa-handshake" style="margin-right: 8px;"></i>Join oU1TS';
            sidebarJoinBtn.setAttribute('href', '#auth');
        }
        if (rationaleJoinBtn) {
            rationaleJoinBtn.innerHTML = '<i class="fa-solid fa-handshake" style="margin-right: 8px;"></i>Join oU1TS';
            rationaleJoinBtn.setAttribute('href', '#auth');
        }
    }
}

// Check if user profile has all required mandatory fields
function isProfileComplete(profile) {
    if (!profile) return false;
    const studentId = String(profile.student_id || '').trim();
    const hasValidStudentId = /^[0-9]+$/.test(studentId) && studentId !== 'OAUTH_USER';
    const hasDept = Boolean(profile.department && profile.department.trim() !== '');
    const hasBatch = Boolean(profile.batch && String(profile.batch).trim() !== '');
    const validBlood = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const hasBlood = Boolean(profile.blood_group && validBlood.includes(profile.blood_group));
    const hasSocial = Boolean(
        (profile.social_facebook && profile.social_facebook.trim() !== '') ||
        (profile.social_instagram && profile.social_instagram.trim() !== '') ||
        (profile.social_telegram && profile.social_telegram.trim() !== '') ||
        (profile.social_discord && profile.social_discord.trim() !== '')
    );
    return hasValidStudentId && hasDept && hasBatch && hasBlood && hasSocial;
}

// Get current user session details
async function getCurrentUser(sessionOverride = null) {
    if (!supabaseClient) {
        return null;
    }
    try {
        let user = null;
        if (sessionOverride && sessionOverride.user) {
            user = sessionOverride.user;
        } else {
            const { data: sessionData } = await supabaseClient.auth.getSession();
            if (sessionData && sessionData.session && sessionData.session.user) {
                user = sessionData.session.user;
            } else {
                const { data: { user: authUser }, error: authError } = await supabaseClient.auth.getUser();
                if (authError || !authUser) return null;
                user = authUser;
            }
        }

        if (!user) return null;

        const metadata = user.user_metadata || {};
        let profile = null;
        try {
            const { data, error: profileError } = await supabaseClient
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .maybeSingle();
            if (!profileError && data) profile = data;
        } catch (pe) {
            console.warn("Could not retrieve profile record:", pe);
        }

        return {
            id: user.id,
            email: user.email,
            full_name: (profile && profile.full_name) || metadata.full_name || metadata.name || '',
            student_id: (profile && profile.student_id) || metadata.student_id || '',
            department: (profile && profile.department) || metadata.department || '',
            batch: (profile && profile.batch) || metadata.batch || '',
            blood_group: (profile && profile.blood_group) || metadata.blood_group || '',
            social_facebook: (profile && profile.social_facebook) || '',
            social_instagram: (profile && profile.social_instagram) || '',
            social_telegram: (profile && profile.social_telegram) || '',
            social_discord: (profile && profile.social_discord) || '',
            project_tags: (profile && profile.project_tags) || ['root']
        };
    } catch (err) {
        console.error("Error retrieving user session:", err);
        return null;
    }
}

// Register user
async function signUpUser(email, password, fullName, studentId, department) {
    if (!/^[0-9]+$/.test(studentId)) {
        throw new Error("Student ID must contain only digits.");
    }

    if (!supabaseClient) {
        throw new Error("Unable to register: Database connection not configured. Supabase credentials are missing.");
    }

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: fullName,
                student_id: studentId,
                department: department
            }
        }
    });
    if (error) throw error;
    return data;
}

// Log in user
async function signInUser(email, password) {
    if (!supabaseClient) {
        throw new Error("Unable to log in: Database connection not configured. Supabase credentials are missing.");
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });
    if (error) throw error;
    return data;
}

// Update profile details
async function updateProfile(profileData) {
    const studentId = String(profileData.student_id || '').trim();
    if (!studentId || !/^[0-9]+$/.test(studentId) || studentId === 'OAUTH_USER') {
        throw new Error("Student ID is required and must contain only digits.");
    }
    if (!profileData.department || profileData.department.trim() === '') {
        throw new Error("Department selection is required.");
    }
    if (!profileData.batch || String(profileData.batch).trim() === '') {
        throw new Error("Batch is required.");
    }
    const validBlood = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!profileData.blood_group || !validBlood.includes(profileData.blood_group)) {
        throw new Error("A valid Blood Group is required.");
    }
    const hasSocial = Boolean(
        (profileData.social_facebook && profileData.social_facebook.trim() !== '') ||
        (profileData.social_instagram && profileData.social_instagram.trim() !== '') ||
        (profileData.social_telegram && profileData.social_telegram.trim() !== '') ||
        (profileData.social_discord && profileData.social_discord.trim() !== '')
    );
    if (!hasSocial) {
        throw new Error("Please provide at least one social media link (Facebook, Instagram, Telegram, or Discord).");
    }

    if (!supabaseClient) {
        throw new Error("Unable to update profile: Database connection not configured.");
    }

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) throw new Error("No authenticated session found. Please log in.");

    const { error } = await supabaseClient.from('profiles').upsert({
        id: user.id,
        email: user.email,
        full_name: profileData.full_name,
        student_id: studentId,
        department: profileData.department,
        batch: profileData.batch,
        blood_group: profileData.blood_group,
        social_facebook: profileData.social_facebook,
        social_instagram: profileData.social_instagram,
        social_telegram: profileData.social_telegram,
        social_discord: profileData.social_discord,
        updated_at: new Date().toISOString()
    });

    if (error) throw error;
}

// Log out user
async function signOutUser() {
    if (supabaseClient) {
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;
    }
    localStorage.removeItem('mock_session');
    localStorage.removeItem('mock_users');
    currentSessionUser = null;
    updateAggregateMetricsDisplay();
    renderProjectMetricsDashboard();
}

// Alert helper
function showAuthAlert(message, type = 'error', formAlertId = 'authAlert') {
    const alertBox = document.getElementById(formAlertId);
    if (!alertBox) return;
    alertBox.className = `auth-alert ${type}`;
    alertBox.innerText = message;
    alertBox.style.display = 'block';
}

function clearAuthAlerts() {
    const alert1 = document.getElementById('authAlert');
    if (alert1) alert1.style.display = 'none';
    const alert2 = document.getElementById('profileAlert');
    if (alert2) alert2.style.display = 'none';
}

// Render social links
function updateSocialLink(id, value, isHandle = false) {
    const linkEl = document.getElementById(id);
    if (!linkEl) return;

    if (value && value.trim() !== '') {
        linkEl.classList.remove('disabled');
        if (isHandle) {
            linkEl.setAttribute('href', '#');
            linkEl.setAttribute('title', `Discord Handle: ${value}`);
            linkEl.onclick = (e) => {
                e.preventDefault();
                alert(`Discord Handle: ${value}`);
            };
        } else {
            let raw = value.trim();
            if (!/^https?:\/\//i.test(raw) && id === 'linkTelegram') {
                const username = raw.replace(/^@/, '');
                raw = `https://t.me/${username}`;
            }
            const safeUrl = sanitizeExternalUrl(raw);
            if (safeUrl) {
                linkEl.setAttribute('href', safeUrl);
                linkEl.onclick = null;
            } else {
                linkEl.classList.add('disabled');
                linkEl.setAttribute('href', '#');
                linkEl.onclick = (e) => e.preventDefault();
            }
        }
    } else {
        linkEl.classList.add('disabled');
        linkEl.setAttribute('href', '#');
        linkEl.onclick = (e) => e.preventDefault();
    }
}

// Populate views
function populateProfileUI(profile, options = {}) {
    if (!profile) return;
    const { preserveForm = false } = options;

    const displayName = document.getElementById('displayName');
    const displayDeptAndBatch = document.getElementById('displayDeptAndBatch');
    const displayEmail = document.getElementById('displayEmail');
    const displayStudentId = document.getElementById('displayStudentId');
    const displayDept = document.getElementById('displayDept');
    const displayBatch = document.getElementById('displayBatch');
    const displayBlood = document.getElementById('displayBlood');
    const profileAvatar = document.getElementById('profileAvatar');
    const profileBadges = document.getElementById('profileBadges');

    if (displayName) displayName.innerText = profile.full_name || 'N/A';
    if (displayDeptAndBatch) displayDeptAndBatch.innerText = `${profile.department || 'N/A'} • Batch ${profile.batch || 'N/A'}`;
    if (displayEmail) displayEmail.innerText = profile.email || 'N/A';
    if (displayStudentId) displayStudentId.innerText = profile.student_id || 'N/A';
    if (displayDept) displayDept.innerText = profile.department || 'N/A';
    if (displayBatch) displayBatch.innerText = profile.batch || 'N/A';
    if (displayBlood) displayBlood.innerText = profile.blood_group || 'N/A';

    if (profileAvatar) {
        const nameParts = (profile.full_name || 'U').split(' ');
        const initials = nameParts.map(n => n[0]).join('').substring(0, 2).toUpperCase();
        profileAvatar.innerText = initials;
    }

    if (profileBadges) {
        profileBadges.innerHTML = '';
        const tags = profile.project_tags || ['root'];
        tags.forEach(tag => {
            const badge = document.createElement('span');
            badge.className = 'profile-badge';
            badge.innerText = tag;
            profileBadges.appendChild(badge);
        });
    }

    updateSocialLink('linkFacebook', profile.social_facebook);
    updateSocialLink('linkInstagram', profile.social_instagram);
    updateSocialLink('linkTelegram', profile.social_telegram);
    updateSocialLink('linkDiscord', profile.social_discord, true);

    if (preserveForm) return;

    // Form inputs
    const editName = document.getElementById('editName');
    const editStudentId = document.getElementById('editStudentId');
    const editDept = document.getElementById('editDept');
    const editBatch = document.getElementById('editBatch');
    const editBlood = document.getElementById('editBlood');
    const editFacebook = document.getElementById('editFacebook');
    const editInstagram = document.getElementById('editInstagram');
    const editTelegram = document.getElementById('editTelegram');
    const editDiscord = document.getElementById('editDiscord');

    if (editName) editName.value = profile.full_name || '';
    if (editStudentId) editStudentId.value = profile.student_id || '';
    if (editDept) {
        editDept.value = profile.department || '';
        if (typeof editDept._updateCustomDropdown === 'function') {
            editDept._updateCustomDropdown();
        }
    }
    if (editBatch) editBatch.value = profile.batch || '';
    if (editBlood) {
        editBlood.value = profile.blood_group || '';
        if (typeof editBlood._updateCustomDropdown === 'function') {
            editBlood._updateCustomDropdown();
        }
    }
    if (editFacebook) editFacebook.value = profile.social_facebook || '';
    if (editInstagram) editInstagram.value = profile.social_instagram || '';
    if (editTelegram) editTelegram.value = profile.social_telegram || '';
    if (editDiscord) editDiscord.value = profile.social_discord || '';
}

let currentSessionUser = null;

// Sync session and toggle profile/login sections
async function syncAuthStatus(redirectHash = null, sessionOverride = null, options = {}) {
    try {
        const previousUserId = currentSessionUser ? currentSessionUser.id : null;
        currentSessionUser = await getCurrentUser(sessionOverride);
        const isLoggedIn = !!currentSessionUser;
        const isSameUser = Boolean(isLoggedIn && previousUserId && currentSessionUser.id === previousUserId);
        updateNavLinksForAuth(isLoggedIn);

        const hash = window.location.hash || '#home';

        if (isLoggedIn) {
            const profileReadView = document.getElementById('profileReadView');
            const profileEditForm = document.getElementById('profileEditForm');
            const cancelEditBtn = document.getElementById('cancelEditBtn');
            const incompleteBanner = document.getElementById('incompleteProfileBanner');
            const isEditingProfile = Boolean(profileEditForm && profileEditForm.style.display === 'block');
            const shouldPreserveForm = !options.forceResetForm && isEditingProfile && isSameUser;

            populateProfileUI(currentSessionUser, { preserveForm: shouldPreserveForm });

            if (!isSameUser || options.refreshMetrics) {
                updateAggregateMetricsDisplay();
                renderProjectMetricsDashboard();
                fetchProjectMetricsFromDB();
            }

            const isComplete = isProfileComplete(currentSessionUser);

            // Show gentle warning if profile is incomplete, but ALWAYS present the profile card
            if (incompleteBanner) {
                incompleteBanner.style.display = isComplete ? 'none' : 'block';
            }
            if (profileReadView && profileEditForm && !shouldPreserveForm) {
                profileReadView.style.display = 'block';
                profileEditForm.style.display = 'none';
            }
            if (cancelEditBtn) {
                cancelEditBtn.style.display = 'inline-flex';
            }

            if (redirectHash && redirectHash !== hash) {
                if (window.switchTab) window.switchTab(redirectHash);
            } else if (hash === '#auth') {
                // If on login view while active, move to profile
                if (window.switchTab) window.switchTab('#profile');
            }
        } else {
            currentSessionUser = null;
            updateAggregateMetricsDisplay();
            renderProjectMetricsDashboard();

            // Only route away from #profile if definitely logged out and NOT in the middle of auth exchange
            const isExchangingAuth = window.location.search.includes('code=') || window.location.hash.includes('access_token=');
            if (hash === '#profile' && !isExchangingAuth) {
                if (window.switchTab) window.switchTab('#auth');
            } else if (redirectHash) {
                if (window.switchTab) window.switchTab(redirectHash);
            }
        }
    } catch (e) {
        console.error("Error syncing authentication state:", e);
    }
}

// Master Auth System Init
async function initAuthSystem() {
    // Purge any legacy mock session data from local storage
    localStorage.removeItem('mock_session');
    localStorage.removeItem('mock_users');

    // Dynamically load environment variables first
    await loadEnvConfig();

    // 1. Initialize Supabase if variables are configured
    if (isSupabaseConfigured()) {
        try {
            await loadSupabaseScript();
            if (window.supabase && window.supabase.createClient) {
                supabaseClient = window.supabase.createClient(
                    window.__ENV.SUPABASE_URL,
                    window.__ENV.SUPABASE_ANON_KEY,
                    {
                        auth: {
                            persistSession: true,
                            autoRefreshToken: true,
                            detectSessionInUrl: true,
                            flowType: 'pkce'
                        }
                    }
                );
                console.log("Supabase Client initialized successfully.");

                // Auth State Change Listener
                // Note: Callbacks run synchronously; deferred async calls via setTimeout prevent event locks
                supabaseClient.auth.onAuthStateChange((event, session) => {
                    console.log("Supabase Auth State Changed:", event, session ? "Session active" : "No session");

                    if (event === 'PASSWORD_RECOVERY') {
                        setTimeout(() => showResetPasswordView(), 0);
                        return;
                    }

                    const syncAuthenticatedSession = (activeSession) => {
                        const isAuthCallback = window.location.search.includes('code=') || window.location.hash.includes('access_token=');
                        const activeUserId = activeSession && activeSession.user ? activeSession.user.id : null;

                        // Supabase re-emits SIGNED_IN / INITIAL_SESSION on browser tab visibility changes;
                        // skip redundant re-syncs for the already-active user so profile edits and state are preserved.
                        if (!isAuthCallback && activeUserId && currentSessionUser && currentSessionUser.id === activeUserId) {
                            return;
                        }

                        if (window.location.search.includes('code=')) {
                            try {
                                window.history.replaceState(null, document.title, window.location.pathname + '#profile');
                            } catch (e) { }
                        }
                        const currentHash = window.location.hash;
                        const shouldRedirectToProfile = isAuthCallback || currentHash === '#auth';
                        setTimeout(() => syncAuthStatus(shouldRedirectToProfile ? '#profile' : null, activeSession), 0);
                    };

                    if (event === 'SIGNED_IN') {
                        syncAuthenticatedSession(session);
                    } else if (event === 'INITIAL_SESSION') {
                        if (session && session.user) {
                            syncAuthenticatedSession(session);
                        } else {
                            setTimeout(() => syncAuthStatus(null, null), 0);
                        }
                    } else if (event === 'SIGNED_OUT') {
                        setTimeout(() => syncAuthStatus('#home', null), 0);
                    } else if (event === 'TOKEN_REFRESHED') {
                        // Silently keep the refreshed token without reloading profile UI or wiping unsaved edits
                        const refreshedUserId = session && session.user ? session.user.id : null;
                        if (!currentSessionUser || (refreshedUserId && currentSessionUser.id !== refreshedUserId)) {
                            setTimeout(() => syncAuthStatus(null, session), 0);
                        }
                    } else {
                        setTimeout(() => syncAuthStatus(null, session), 0);
                    }
                });

                // Immediately verify cached session on startup
                try {
                    const { data: initialData } = await supabaseClient.auth.getSession();
                    if (initialData && initialData.session) {
                        const targetHash = (window.location.hash === '#profile' || window.location.hash === '#auth') ? '#profile' : null;
                        await syncAuthStatus(targetHash, initialData.session);
                    } else {
                        await syncAuthStatus();
                    }
                } catch (sessErr) {
                    console.warn("Error checking initial session:", sessErr);
                    await syncAuthStatus();
                }

                // Asynchronously fetch live project metrics from Supabase database
                fetchProjectMetricsFromDB();
            } else {
                console.error("Supabase SDK loaded but createClient is not available.");
            }
        } catch (error) {
            console.error("Error initializing Supabase client:", error);
        }
    } else {
        console.warn("Supabase credentials not configured. Running with authentication disabled until environment variables are set.");
        syncAuthStatus();
    }


    // Auth view helper functions
    function showForgotPasswordView() {
        const authTabs = document.querySelector('.auth-tabs');
        const oauthDivider = document.getElementById('oauthDivider');
        const googleLoginBtn = document.getElementById('googleLoginBtn');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        const resetPasswordForm = document.getElementById('resetPasswordForm');

        if (authTabs) authTabs.style.display = 'none';
        if (oauthDivider) oauthDivider.style.display = 'none';
        if (googleLoginBtn) googleLoginBtn.style.display = 'none';
        if (loginForm) {
            loginForm.classList.remove('active');
            loginForm.style.display = 'none';
        }
        if (registerForm) {
            registerForm.classList.remove('active');
            registerForm.style.display = 'none';
        }
        if (resetPasswordForm) resetPasswordForm.style.display = 'none';
        if (forgotPasswordForm) {
            forgotPasswordForm.style.display = 'block';
            const loginEmail = document.getElementById('loginEmail');
            const forgotEmail = document.getElementById('forgotEmail');
            if (loginEmail && forgotEmail && loginEmail.value) {
                forgotEmail.value = loginEmail.value;
            }
        }
        clearAuthAlerts();
    }

    function restoreLoginView() {
        const authTabs = document.querySelector('.auth-tabs');
        const oauthDivider = document.getElementById('oauthDivider');
        const googleLoginBtn = document.getElementById('googleLoginBtn');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        const resetPasswordForm = document.getElementById('resetPasswordForm');
        const tabLoginBtn = document.getElementById('tabLoginBtn');
        const tabRegisterBtn = document.getElementById('tabRegisterBtn');

        if (authTabs) authTabs.style.display = 'flex';
        if (oauthDivider) oauthDivider.style.display = 'flex';
        if (googleLoginBtn) googleLoginBtn.style.display = 'flex';
        if (forgotPasswordForm) forgotPasswordForm.style.display = 'none';
        if (resetPasswordForm) resetPasswordForm.style.display = 'none';

        if (tabLoginBtn && tabRegisterBtn) {
            tabLoginBtn.classList.add('active');
            tabRegisterBtn.classList.remove('active');
        }
        if (loginForm) {
            loginForm.classList.add('active');
            loginForm.style.display = 'block';
        }
        if (registerForm) {
            registerForm.classList.remove('active');
            registerForm.style.display = 'none';
        }
        clearAuthAlerts();
    }

    function showResetPasswordView() {
        if (window.switchTab) window.switchTab('#auth');
        const authTabs = document.querySelector('.auth-tabs');
        const oauthDivider = document.getElementById('oauthDivider');
        const googleLoginBtn = document.getElementById('googleLoginBtn');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        const resetPasswordForm = document.getElementById('resetPasswordForm');

        if (authTabs) authTabs.style.display = 'none';
        if (oauthDivider) oauthDivider.style.display = 'none';
        if (googleLoginBtn) googleLoginBtn.style.display = 'none';
        if (loginForm) {
            loginForm.classList.remove('active');
            loginForm.style.display = 'none';
        }
        if (registerForm) {
            registerForm.classList.remove('active');
            registerForm.style.display = 'none';
        }
        if (forgotPasswordForm) forgotPasswordForm.style.display = 'none';
        if (resetPasswordForm) resetPasswordForm.style.display = 'block';

        showAuthAlert("You can now enter and save your new password.", "success", "authAlert");
    }

    // 2. Setup auth tab toggle
    const tabLoginBtn = document.getElementById('tabLoginBtn');
    const tabRegisterBtn = document.getElementById('tabRegisterBtn');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    const resetPasswordForm = document.getElementById('resetPasswordForm');

    if (tabLoginBtn && tabRegisterBtn && loginForm && registerForm) {
        tabLoginBtn.addEventListener('click', () => {
            restoreLoginView();
        });

        tabRegisterBtn.addEventListener('click', () => {
            const authTabs = document.querySelector('.auth-tabs');
            const oauthDivider = document.getElementById('oauthDivider');
            const googleLoginBtn = document.getElementById('googleLoginBtn');
            if (authTabs) authTabs.style.display = 'flex';
            if (oauthDivider) oauthDivider.style.display = 'flex';
            if (googleLoginBtn) googleLoginBtn.style.display = 'flex';
            tabRegisterBtn.classList.add('active');
            tabLoginBtn.classList.remove('active');
            registerForm.classList.add('active');
            registerForm.style.display = 'block';
            loginForm.classList.remove('active');
            loginForm.style.display = 'none';
            if (forgotPasswordForm) forgotPasswordForm.style.display = 'none';
            if (resetPasswordForm) resetPasswordForm.style.display = 'none';
            clearAuthAlerts();
        });
    }

    // 3. Bind form logins
    const loginFormElement = document.getElementById('loginForm');
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthAlerts();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const submitBtn = loginFormElement.querySelector('button[type="submit"]');
                const origText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i>Signing In...';

                const result = await signInUser(email, password);

                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;

                showAuthAlert("Login successful! Redirecting to profile...", "success", "authAlert");
                await syncAuthStatus('#profile', result && result.session ? result.session : null);
            } catch (error) {
                const submitBtn = loginFormElement.querySelector('button[type="submit"]');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span class="btn-text">Sign In</span><i class="fa-solid fa-arrow-right"></i>';
                showAuthAlert(error.message || "Login failed. Check your credentials.", "error", "authAlert");
            }
        });
    }

    // 4. Bind registration submit
    const registerFormElement = document.getElementById('registerForm');
    if (registerFormElement) {
        registerFormElement.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthAlerts();
            const fullName = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const studentId = document.getElementById('registerStudentId').value;
            const department = document.getElementById('registerDept').value;

            try {
                const submitBtn = registerFormElement.querySelector('button[type="submit"]');
                const origText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i>Registering...';

                const result = await signUpUser(email, password, fullName, studentId, department);

                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;

                if (result && result.session) {
                    showAuthAlert("Registration successful! Redirecting to profile...", "success", "authAlert");
                    await syncAuthStatus('#profile', result.session);
                } else {
                    showAuthAlert("Registration successful! Please check your email inbox to confirm your account, or sign in.", "success", "authAlert");
                }
            } catch (error) {
                const submitBtn = registerFormElement.querySelector('button[type="submit"]');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span class="btn-text">Create Account</span><i class="fa-solid fa-user-plus"></i>';
                showAuthAlert(error.message || "Registration failed. Try again.", "error", "authAlert");
            }
        });
    }

    // 5. Profile Edit switching
    const editProfileBtn = document.getElementById('editProfileBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const profileReadView = document.getElementById('profileReadView');
    const profileEditForm = document.getElementById('profileEditForm');

    if (editProfileBtn && cancelEditBtn && profileReadView && profileEditForm) {
        editProfileBtn.addEventListener('click', () => {
            profileReadView.style.display = 'none';
            profileEditForm.style.display = 'block';
            clearAuthAlerts();
            cancelEditBtn.style.display = 'inline-flex';
        });

        cancelEditBtn.addEventListener('click', () => {
            profileReadView.style.display = 'block';
            profileEditForm.style.display = 'none';
            clearAuthAlerts();
        });
    }

    // 6. Bind Profile form submit
    if (profileEditForm) {
        profileEditForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthAlerts();

            const profileData = {
                full_name: document.getElementById('editName').value,
                student_id: document.getElementById('editStudentId').value,
                department: document.getElementById('editDept').value,
                batch: document.getElementById('editBatch').value,
                blood_group: document.getElementById('editBlood').value,
                social_facebook: document.getElementById('editFacebook').value,
                social_instagram: document.getElementById('editInstagram').value,
                social_telegram: document.getElementById('editTelegram').value,
                social_discord: document.getElementById('editDiscord').value
            };

            try {
                const submitBtn = profileEditForm.querySelector('button[type="submit"]');
                const origText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i>Saving...';

                await updateProfile(profileData);

                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;

                showAuthAlert("Profile updated successfully!", "success", "profileAlert");

                await syncAuthStatus();
                setTimeout(() => {
                    profileReadView.style.display = 'block';
                    profileEditForm.style.display = 'none';
                    clearAuthAlerts();
                }, 1200);

            } catch (error) {
                const submitBtn = profileEditForm.querySelector('button[type="submit"]');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk" style="margin-right: 8px;"></i>Save Changes';
                showAuthAlert(error.message || "Failed to update profile details.", "error", "profileAlert");
            }
        });
    }

    // 7. Bind Log Out
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await signOutUser();
                await syncAuthStatus('#home');
            } catch (error) {
                alert("Failed to log out: " + error.message);
            }
        });
    }

    // 8. Bind Google Login
    const googleLoginBtn = document.getElementById('googleLoginBtn');
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', async () => {
            if (!supabaseClient) {
                showAuthAlert("Unable to sign in with Google: Database connection not configured.", 'error', 'authAlert');
                return;
            }
            try {
                const redirectUrl = window.location.origin + window.location.pathname;
                const { error } = await supabaseClient.auth.signInWithOAuth({
                    provider: 'google',
                    options: { redirectTo: redirectUrl }
                });
                if (error) throw error;
            } catch (e) {
                showAuthAlert(e.message || "Google sign in failed.", 'error', 'authAlert');
            }
        });
    }

    // 9. Bind Forgot Password & Reset Password handlers
    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    const backToLoginBtn = document.getElementById('backToLoginBtn');

    if (forgotPasswordBtn) {
        forgotPasswordBtn.addEventListener('click', showForgotPasswordView);
    }
    if (backToLoginBtn) {
        backToLoginBtn.addEventListener('click', restoreLoginView);
    }

    if (forgotPasswordForm) {
        let resetCooldownTimer = null;
        forgotPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthAlerts();

            const emailInput = document.getElementById('forgotEmail');
            const email = emailInput ? emailInput.value.trim() : '';
            if (!email) {
                showAuthAlert("Please enter a valid email address.", "error", "authAlert");
                return;
            }

            if (!supabaseClient) {
                showAuthAlert("Unable to send recovery email: Database connection not configured.", "error", "authAlert");
                return;
            }

            const submitBtn = document.getElementById('sendResetLinkBtn');
            const origText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i>Sending Link...';

            try {
                const redirectUrl = window.location.origin + window.location.pathname;
                const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
                    redirectTo: redirectUrl
                });

                if (error) {
                    if (error.status === 429 || error.message.toLowerCase().includes('rate limit') || error.message.toLowerCase().includes('too many')) {
                        showAuthAlert("Email rate limit reached (3-4 emails/hour on free tier). Please wait a few minutes before trying again.", "error", "authAlert");
                    } else {
                        showAuthAlert(error.message || "Failed to send reset link.", "error", "authAlert");
                    }
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = origText;
                    return;
                }

                showAuthAlert("Password recovery link sent! Please check your email inbox (and spam folder).", "success", "authAlert");

                // Start 60-second cooldown timer
                let countdown = 60;
                submitBtn.innerHTML = `<i class="fa-solid fa-clock" style="margin-right: 8px;"></i>Resend in ${countdown}s`;
                if (resetCooldownTimer) clearInterval(resetCooldownTimer);
                resetCooldownTimer = setInterval(() => {
                    countdown--;
                    if (countdown > 0) {
                        submitBtn.innerHTML = `<i class="fa-solid fa-clock" style="margin-right: 8px;"></i>Resend in ${countdown}s`;
                    } else {
                        clearInterval(resetCooldownTimer);
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = origText;
                    }
                }, 1000);

            } catch (err) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;
                showAuthAlert(err.message || "An unexpected error occurred.", "error", "authAlert");
            }
        });
    }

    if (resetPasswordForm) {
        resetPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthAlerts();

            const newPassword = document.getElementById('newPassword').value;
            const confirmNewPassword = document.getElementById('confirmNewPassword').value;

            if (newPassword.length < 6) {
                showAuthAlert("Password must be at least 6 characters long.", "error", "authAlert");
                return;
            }
            if (newPassword !== confirmNewPassword) {
                showAuthAlert("Passwords do not match. Please re-enter.", "error", "authAlert");
                return;
            }

            if (!supabaseClient) {
                showAuthAlert("Database connection not configured.", "error", "authAlert");
                return;
            }

            const submitBtn = document.getElementById('saveNewPasswordBtn');
            const origText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="margin-right: 8px;"></i>Updating Password...';

            try {
                const { error } = await supabaseClient.auth.updateUser({
                    password: newPassword
                });

                if (error) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = origText;
                    showAuthAlert(error.message || "Failed to update password.", "error", "authAlert");
                    return;
                }

                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;
                showAuthAlert("Password updated successfully! Logging you in...", "success", "authAlert");

                setTimeout(async () => {
                    restoreLoginView();
                    await syncAuthStatus('#profile');
                }, 1500);

            } catch (err) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = origText;
                showAuthAlert(err.message || "An unexpected error occurred.", "error", "authAlert");
            }
        });
    }

    // Check if user landed on page via recovery link
    if (window.location.hash.includes('type=recovery') || window.location.hash === '#reset-password') {
        showResetPasswordView();
    }
}

