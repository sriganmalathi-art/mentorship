const STORAGE_KEY = "mentormind_application_state";
const ADMIN_EMAIL = "admin@mentormind.com";
const ADMIN_PASSWORD = "admin123";

const defaultState = {
  user: null,
  activeView: "dashboard",
  activeAdminView: "admin-dashboard",
  goals: [
    { id: 1, title: "Finish your AI mini-project outline", due: "2026-07-14", priority: "high", done: false },
    { id: 2, title: "Schedule a 30-minute mentor session", due: "2026-07-17", priority: "medium", done: false },
    { id: 3, title: "Revise resume project descriptions", due: "2026-07-20", priority: "low", done: true },
    { id: 4, title: "Practice 10 data structure problems", due: "2026-07-19", priority: "medium", done: false }
  ],
  sessions: [
    { id: 1, mentor: "Dr. Maya Raman", topic: "AI project planning", date: "Today, 4:00 PM", status: "confirmed", studentName: "Demo Student" },
    { id: 2, mentor: "Nisha Kapoor", topic: "Resume review", date: "Friday, 6:30 PM", status: "requested", studentName: "Demo Student" }
  ],
  messages: [
    { sender: "bot", text: "Hi. Tell me your biggest goal this week and I will suggest the next practical step." }
  ],
  students: [
    { name: "Ananya Sharma", email: "ananya@example.com", interest: "Computer Science", level: "Intermediate", status: "active", joinedAt: "2026-07-01" },
    { name: "Rohan Patel", email: "rohan@example.com", interest: "Data Science", level: "Advanced", status: "active", joinedAt: "2026-07-05" },
    { name: "Meera Singh", email: "meera@example.com", interest: "Design", level: "Beginner", status: "active", joinedAt: "2026-07-08" }
  ],
  activities: [
    { text: "Completed goal: Revise resume project descriptions", time: "2 hours ago" },
    { text: "Requested session with Nisha Kapoor", time: "Yesterday" },
    { text: "Added new goal: Practice 10 data structure problems", time: "2 days ago" }
  ],
  mentorStatus: {},
  notifications: [
    { id: 1, title: "Welcome to MentorMind", message: "Complete your profile and set your first learning goal.", type: "info", read: false, time: "Just now", audience: "student" },
    { id: 2, title: "Session reminder", message: "Your session with Dr. Maya Raman is today at 4:00 PM.", type: "success", read: false, time: "1 hour ago", audience: "student" },
    { id: 3, title: "New session request", message: "A student requested a session with Nisha Kapoor.", type: "warning", read: false, time: "30 min ago", audience: "admin" },
    { id: 4, title: "New student registered", message: "Meera Singh joined the platform.", type: "info", read: true, time: "Yesterday", audience: "admin" }
  ],
  studyHours: [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 1.8 },
    { day: "Wed", hours: 3.2 },
    { day: "Thu", hours: 2.0 },
    { day: "Fri", hours: 4.1 },
    { day: "Sat", hours: 3.5 },
    { day: "Sun", hours: 1.2 }
  ],
  settings: {
    platformName: "MentorMind",
    maxSessions: 5,
    allowRegistrations: true,
    autoApprove: false
  }
};

const mentors = [
  {
    name: "Dr. Maya Raman",
    role: "AI Research Mentor",
    match: 96,
    skills: ["Machine Learning", "Research", "Python"],
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80"
  },
  {
    name: "Arjun Mehta",
    role: "Software Engineer",
    match: 91,
    skills: ["Projects", "DSA", "Internships"],
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80"
  },
  {
    name: "Nisha Kapoor",
    role: "Career Strategy Coach",
    match: 88,
    skills: ["Resume", "Planning", "Confidence"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&q=80"
  },
  {
    name: "Rahul Iyer",
    role: "Startup Product Lead",
    match: 85,
    skills: ["Product", "Leadership", "Portfolio"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80"
  },
  {
    name: "Priya Sen",
    role: "Data Science Mentor",
    match: 83,
    skills: ["Statistics", "Analytics", "SQL"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=180&q=80"
  },
  {
    name: "Kabir Rao",
    role: "Interview Coach",
    match: 80,
    skills: ["Mock Interviews", "Communication", "Career"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=180&q=80"
  }
];

let state = loadState();

const authScreen = document.getElementById("authScreen");
const appScreen = document.getElementById("appScreen");
const adminScreen = document.getElementById("adminScreen");
const loginForm = document.getElementById("loginForm");
const adminLoginForm = document.getElementById("adminLoginForm");
const isAdminOnlyPage = window.ADMIN_ONLY === true;
const navItems = document.querySelectorAll(".nav-item[data-view]");
const adminNavItems = document.querySelectorAll("[data-admin-view]");
const views = document.querySelectorAll("#appScreen .view");
const adminViews = document.querySelectorAll("#adminScreen .view");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const adminPageTitle = document.getElementById("adminPageTitle");
const adminPageSubtitle = document.getElementById("adminPageSubtitle");
const toast = document.getElementById("toast");

const viewText = {
  dashboard: ["Dashboard", "Your personalized learning hub."],
  overview: ["Overview", "Track progress, manage goals, and get AI guidance."],
  mentors: ["Mentors", "Find the right mentor and request sessions."],
  coach: ["AI Coach", "Ask for study plans, projects, career advice, and interview help."],
  goals: ["Goals", "Create and complete personalized learning tasks."],
  sessions: ["Sessions", "Review upcoming and requested mentor sessions."]
};

const adminViewText = {
  "admin-dashboard": ["Dashboard", "Platform overview and key metrics."],
  "admin-students": ["Students", "View and manage registered students."],
  "admin-mentors": ["Mentors", "Enable or disable mentors on the platform."],
  "admin-sessions": ["Sessions", "Approve, reject, or review session requests."],
  "admin-settings": ["Settings", "Configure platform preferences."]
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return cloneDefaultState();

  try {
    const parsed = JSON.parse(saved);
    return {
      ...cloneDefaultState(),
      ...parsed,
      settings: { ...defaultState.settings, ...parsed.settings },
      notifications: parsed.notifications?.length ? parsed.notifications : defaultState.notifications,
      studyHours: parsed.studyHours?.length ? parsed.studyHours : defaultState.studyHours
    };
  } catch {
    return cloneDefaultState();
  }
}

function cloneDefaultState() {
  return JSON.parse(JSON.stringify(defaultState));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || "")
    .join("") || "ST";
}

function formatDate(value) {
  if (!value) return "No due date";
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function isMentorActive(name) {
  return state.mentorStatus[name] !== "inactive";
}

function getActiveMentors() {
  return mentors.filter(mentor => isMentorActive(mentor.name));
}

function addActivity(text) {
  state.activities.unshift({ text, time: "Just now" });
  state.activities = state.activities.slice(0, 8);
}

function addNotification({ title, message, type = "info", audience = "student" }) {
  state.notifications.unshift({
    id: Date.now(),
    title,
    message,
    type,
    read: false,
    time: "Just now",
    audience
  });
  state.notifications = state.notifications.slice(0, 30);
}

function getNotifications(audience) {
  return state.notifications.filter(item => item.audience === audience);
}

function unreadCount(audience) {
  return getNotifications(audience).filter(item => !item.read).length;
}

function markAllRead(audience) {
  state.notifications.forEach(item => {
    if (item.audience === audience) item.read = true;
  });
  saveState();
  renderNotifications();
}

function renderBarChart(containerId, data, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const max = Math.max(...data.map(item => item.value), 1);
  container.innerHTML = `
    <div class="bar-chart-inner">
      ${data.map(item => `
        <div class="bar-col">
          <span class="bar-value">${item.value}${options.suffix || ""}</span>
          <div class="bar-track"><span class="bar-fill" style="height:${Math.round((item.value / max) * 100)}%;background:${item.color || ""}"></span></div>
          <span class="bar-label">${item.label}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function renderDonutChart(containerId, legendId, segments) {
  const container = document.getElementById(containerId);
  const legend = document.getElementById(legendId);
  if (!container) return;

  const total = segments.reduce((sum, item) => sum + item.value, 0) || 1;
  let offset = 0;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  const circles = segments.map(segment => {
    const pct = segment.value / total;
    const dash = pct * circumference;
    const circle = `<circle cx="70" cy="70" r="${radius}" fill="none" stroke="${segment.color}" stroke-width="18"
      stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)"/>`;
    offset += dash;
    return circle;
  }).join("");

  container.innerHTML = `
    <svg viewBox="0 0 140 140" class="donut-svg">
      <circle cx="70" cy="70" r="${radius}" fill="none" stroke="#e7edf5" stroke-width="18"/>
      ${circles}
      <text x="70" y="68" text-anchor="middle" class="donut-center">${total}</text>
      <text x="70" y="86" text-anchor="middle" class="donut-sub">total</text>
    </svg>
  `;

  if (legend) {
    legend.innerHTML = segments.map(segment => `
      <div class="legend-item">
        <span class="legend-dot" style="background:${segment.color}"></span>
        <span>${segment.label}</span>
        <strong>${segment.value}</strong>
      </div>
    `).join("");
  }
}

function renderLineChart(containerId, data) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const max = Math.max(...data.map(item => item.value), 1);
  const width = 320;
  const height = 140;
  const padX = 20;
  const padY = 16;
  const step = (width - padX * 2) / (data.length - 1);

  const points = data.map((item, index) => {
    const x = padX + index * step;
    const y = height - padY - (item.value / max) * (height - padY * 2);
    return `${x},${y}`;
  }).join(" ");

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height + 24}" class="line-svg">
      <polyline points="${points}" fill="none" stroke="var(--admin)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${data.map((item, index) => {
        const x = padX + index * step;
        const y = height - padY - (item.value / max) * (height - padY * 2);
        return `<circle cx="${x}" cy="${y}" r="4" fill="var(--admin)"/><text x="${x}" y="${height + 16}" text-anchor="middle" class="line-label">${item.label}</text>`;
      }).join("")}
    </svg>
  `;
}

function renderCharts() {
  renderBarChart("studentStudyChart", state.studyHours.map(item => ({
    label: item.day,
    value: item.hours
  })), { suffix: "h" });

  const completed = state.goals.filter(goal => goal.done).length;
  const pending = state.goals.length - completed;
  renderDonutChart("studentGoalChart", "studentGoalLegend", [
    { label: "Completed", value: completed, color: "var(--mint)" },
    { label: "Pending", value: pending || 0, color: "var(--primary)" }
  ]);

  const growthData = [
    { label: "Mar", value: 2 },
    { label: "Apr", value: 4 },
    { label: "May", value: 3 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 8 },
    { label: "Aug", value: state.students.length }
  ];
  renderLineChart("adminGrowthChart", growthData);

  const confirmed = state.sessions.filter(session => session.status === "confirmed").length;
  const requested = state.sessions.filter(session => session.status === "requested").length;
  renderDonutChart("adminSessionChart", "adminSessionLegend", [
    { label: "Confirmed", value: confirmed, color: "var(--mint)" },
    { label: "Pending", value: requested, color: "var(--amber)" }
  ]);

  const mentorCounts = {};
  state.sessions.forEach(session => {
    mentorCounts[session.mentor] = (mentorCounts[session.mentor] || 0) + 1;
  });

  const mentorData = mentors.slice(0, 5).map(mentor => ({
    label: mentor.name.split(" ")[0],
    value: mentorCounts[mentor.name] || Math.floor(Math.random() * 3) + 1,
    color: "var(--admin)"
  }));
  renderBarChart("adminMentorChart", mentorData);
}

function renderNotifications() {
  renderNotificationPanel("student", "studentNotifList", "studentNotifBadge");
  renderNotificationPanel("admin", "adminNotifList", "adminNotifBadge");
}

function renderNotificationPanel(audience, listId, badgeId) {
  const list = document.getElementById(listId);
  const badge = document.getElementById(badgeId);
  if (!list) return;

  const items = getNotifications(audience);
  const unread = unreadCount(audience);

  if (badge) {
    badge.textContent = String(unread);
    badge.classList.toggle("hidden", unread === 0);
  }

  if (!items.length) {
    list.innerHTML = `<p class="muted notif-empty">No notifications yet.</p>`;
    return;
  }

  list.innerHTML = "";
  items.forEach(item => {
    const row = document.createElement("article");
    row.className = `notif-item ${item.read ? "read" : "unread"} ${item.type}`;
    row.innerHTML = `
      <div>
        <strong>${item.title}</strong>
        <p>${item.message}</p>
        <small>${item.time}</small>
      </div>
    `;
    row.addEventListener("click", () => {
      item.read = true;
      saveState();
      renderNotifications();
    });
    list.appendChild(row);
  });
}

function setupNotificationToggles() {
  const pairs = [
    ["studentNotifBtn", "studentNotifPanel"],
    ["adminNotifBtn", "adminNotifPanel"]
  ];

  pairs.forEach(([btnId, panelId]) => {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    if (!btn || !panel) return;

    btn.addEventListener("click", event => {
      event.stopPropagation();
      panel.classList.toggle("hidden");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".notif-panel").forEach(panel => panel.classList.add("hidden"));
  });

  document.querySelectorAll(".notif-panel").forEach(panel => {
    panel.addEventListener("click", event => event.stopPropagation());
  });
}

function registerStudent(user) {
  const existing = state.students.find(student => student.email === user.email);
  if (existing) {
    existing.name = user.name;
    existing.interest = user.interest;
    existing.level = user.level;
    existing.status = "active";
    return;
  }

  state.students.unshift({
    name: user.name,
    email: user.email,
    interest: user.interest,
    level: user.level,
    status: "active",
    joinedAt: new Date().toISOString().slice(0, 10)
  });

  addNotification({
    title: "New student registered",
    message: `${user.name} joined the platform.`,
    type: "info",
    audience: "admin"
  });
}

function boot() {
  if (isAdminOnlyPage && state.user?.role !== "admin") {
    state.user = null;
    saveState();
  }

  if (!state.user) return;

  authScreen.classList.add("hidden");

  if (state.user.role === "admin") {
    adminScreen.style.display = "grid";
    document.getElementById("adminProfileName").textContent = state.user.name;
    setAdminView(state.activeAdminView || "admin-dashboard");
  } else if (!isAdminOnlyPage && appScreen) {
    appScreen.style.display = "grid";
    updateProfile();
    setView(state.activeView || "dashboard");
  }

  renderAll();
}

function updateProfile() {
  if (!state.user) return;
  document.getElementById("profileName").textContent = state.user.name;
  document.getElementById("profileTrack").textContent = state.user.interest;
  document.getElementById("profileAvatar").textContent = initials(state.user.name);
  const welcomeName = document.getElementById("welcomeName");
  if (welcomeName) welcomeName.textContent = state.user.name;
}

function setView(viewName) {
  state.activeView = viewName;
  saveState();

  navItems.forEach(item => item.classList.toggle("active", item.dataset.view === viewName));
  views.forEach(view => view.classList.toggle("active", view.id === `${viewName}View`));

  pageTitle.textContent = viewText[viewName][0];
  pageSubtitle.textContent = viewText[viewName][1];
}

function setAdminView(viewName) {
  state.activeAdminView = viewName;
  saveState();

  const viewIdMap = {
    "admin-dashboard": "adminDashboardView",
    "admin-students": "adminStudentsView",
    "admin-mentors": "adminMentorsView",
    "admin-sessions": "adminSessionsView",
    "admin-settings": "adminSettingsView"
  };

  adminNavItems.forEach(item => item.classList.toggle("active", item.dataset.adminView === viewName));
  adminViews.forEach(view => view.classList.toggle("active", view.id === viewIdMap[viewName]));

  adminPageTitle.textContent = adminViewText[viewName][0];
  adminPageSubtitle.textContent = adminViewText[viewName][1];
}

function renderAll() {
  renderMetrics();
  renderDashboard();
  renderMentors();
  renderGoals();
  renderSessions();
  renderMessages();
  renderCharts();
  renderNotifications();
  renderAdmin();
}

function renderMetrics() {
  const openGoals = state.goals.filter(goal => !goal.done);
  const readiness = Math.max(68, 98 - openGoals.length * 5);
  const nextSession = state.sessions[0]?.date.split(",")[0] || "None";

  ["readinessMetric", "dashReadiness"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${readiness}%`;
  });

  ["goalsMetric", "dashGoals"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(openGoals.length);
  });

  ["sessionMetric", "dashSession"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = nextSession;
  });

  const dashMatches = document.getElementById("dashMatches");
  if (dashMatches) dashMatches.textContent = String(getActiveMentors().length);
}

function renderDashboard() {
  const completed = state.goals.filter(goal => goal.done).length;
  const total = state.goals.length || 1;
  const progress = Math.round((completed / total) * 100);

  const dashboardProgress = document.getElementById("dashboardProgress");
  if (dashboardProgress) dashboardProgress.textContent = `${progress}%`;

  const progressBars = document.getElementById("progressBars");
  if (progressBars) {
    progressBars.innerHTML = "";
    ["high", "medium", "low"].forEach(priority => {
      const goals = state.goals.filter(goal => goal.priority === priority);
      const done = goals.filter(goal => goal.done).length;
      const pct = goals.length ? Math.round((done / goals.length) * 100) : 0;

      const row = document.createElement("div");
      row.className = "progress-row";
      row.innerHTML = `
        <div class="progress-label">
          <span class="priority ${priority}">${priority}</span>
          <small>${done}/${goals.length} completed</small>
        </div>
        <div class="progress-track"><span style="width:${pct}%"></span></div>
      `;
      progressBars.appendChild(row);
    });
  }

  const activityFeed = document.getElementById("activityFeed");
  if (activityFeed) {
    activityFeed.innerHTML = "";
    if (!state.activities.length) {
      activityFeed.innerHTML = `<p class="muted">No recent activity yet.</p>`;
    } else {
      state.activities.forEach(item => {
        const row = document.createElement("div");
        row.className = "activity-item";
        row.innerHTML = `<div><strong>${item.text}</strong><small>${item.time}</small></div>`;
        activityFeed.appendChild(row);
      });
    }
  }

  const deadlineList = document.getElementById("deadlineList");
  if (deadlineList) {
    deadlineList.innerHTML = "";
    const upcoming = [...state.goals]
      .filter(goal => !goal.done)
      .sort((a, b) => new Date(a.due) - new Date(b.due))
      .slice(0, 3);

    if (!upcoming.length) {
      deadlineList.innerHTML = `<p class="muted">No upcoming deadlines.</p>`;
    } else {
      upcoming.forEach(goal => deadlineList.appendChild(goalCard(goal, false)));
    }
  }
}

function mentorCard(mentor, compact = false, adminMode = false) {
  const card = document.createElement("article");
  card.className = "mentor-card";
  const active = isMentorActive(mentor.name);

  card.innerHTML = `
    <div class="mentor-top">
      <img class="mentor-photo" src="${mentor.image}" alt="${mentor.name}" />
      <div>
        <h4>${mentor.name}</h4>
        <small>${mentor.role}</small>
      </div>
    </div>
    <div>
      <small>${mentor.match}% match</small>
      <div class="match" aria-label="${mentor.match}% match"><span style="width:${mentor.match}%"></span></div>
    </div>
    <div class="tag-row">
      ${mentor.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}
    </div>
    ${adminMode
      ? `<div class="mentor-actions">
          <span class="status ${active ? "confirmed" : "requested"}">${active ? "Active" : "Inactive"}</span>
          <button class="btn btn-secondary compact" data-toggle-mentor="${mentor.name}" type="button">${active ? "Disable" : "Enable"}</button>
        </div>`
      : compact
        ? ""
        : `<button class="btn btn-secondary compact" data-request="${mentor.name}" type="button">Request Session</button>`}
  `;
  return card;
}

function renderMentors() {
  const search = document.getElementById("mentorSearch")?.value?.toLowerCase() || "";
  const filtered = getActiveMentors().filter(mentor => {
    const text = `${mentor.name} ${mentor.role} ${mentor.skills.join(" ")}`.toLowerCase();
    return text.includes(search);
  });

  const mentorGrid = document.getElementById("mentorGrid");
  const overviewMentors = document.getElementById("overviewMentors");
  if (mentorGrid) {
    mentorGrid.innerHTML = "";
    filtered.forEach(mentor => mentorGrid.appendChild(mentorCard(mentor)));
  }
  if (overviewMentors) {
    overviewMentors.innerHTML = "";
    getActiveMentors().slice(0, 2).forEach(mentor => overviewMentors.appendChild(mentorCard(mentor, true)));
  }
}

function goalCard(goal, showActions = true) {
  const card = document.createElement("article");
  card.className = "goal-card";
  card.innerHTML = `
    <input type="checkbox" ${goal.done ? "checked" : ""} aria-label="Mark ${goal.title} complete" />
    <div>
      <h4>${goal.title}</h4>
      <small>Due ${formatDate(goal.due)}</small>
    </div>
    <span class="priority ${goal.priority}">${goal.priority}</span>
  `;

  card.querySelector("input").addEventListener("change", event => {
    goal.done = event.target.checked;
    if (goal.done) {
      addActivity(`Completed goal: ${goal.title}`);
      addNotification({
        title: "Goal completed!",
        message: `You finished: ${goal.title}`,
        type: "success",
        audience: "student"
      });
    }
    saveState();
    renderAll();
  });

  if (!showActions) {
    card.querySelector("input").disabled = true;
  }

  return card;
}

function renderGoals() {
  const goalList = document.getElementById("goalList");
  const overviewGoals = document.getElementById("overviewGoals");
  if (goalList) {
    goalList.innerHTML = "";
    state.goals.forEach(goal => goalList.appendChild(goalCard(goal)));
  }
  if (overviewGoals) {
    overviewGoals.innerHTML = "";
    state.goals.slice(0, 3).forEach(goal => overviewGoals.appendChild(goalCard(goal, false)));
  }
  renderMetrics();
}

function renderSessions() {
  const sessionList = document.getElementById("sessionList");
  if (!sessionList) return;

  sessionList.innerHTML = "";

  if (!state.sessions.length) {
    sessionList.innerHTML = `<p class="muted">No sessions yet. Request a mentor session to get started.</p>`;
    return;
  }

  state.sessions.forEach(session => {
    const card = document.createElement("article");
    card.className = "session-card";
    card.innerHTML = `
      <div class="avatar">${initials(session.mentor)}</div>
      <div>
        <h4>${session.mentor}</h4>
        <small>${session.topic} - ${session.date}</small>
      </div>
      <span class="status ${session.status}">${session.status}</span>
    `;
    sessionList.appendChild(card);
  });
}

function renderMessages() {
  const messages = document.getElementById("messages");
  if (!messages) return;

  messages.innerHTML = "";
  state.messages.forEach(message => {
    const bubble = document.createElement("div");
    bubble.className = `message ${message.sender}`;
    bubble.textContent = message.text;
    messages.appendChild(bubble);
  });
  messages.scrollTop = messages.scrollHeight;
}

function renderAdmin() {
  renderAdminMetrics();
  renderAdminStudents();
  renderAdminMentors();
  renderAdminSessions();
  renderAdminSettings();
}

function renderAdminMetrics() {
  const pending = state.sessions.filter(session => session.status === "requested").length;
  const confirmed = state.sessions.filter(session => session.status === "confirmed").length;

  const studentCount = document.getElementById("adminStudentCount");
  const mentorCount = document.getElementById("adminMentorCount");
  const pendingCount = document.getElementById("adminPendingCount");
  const confirmedCount = document.getElementById("adminConfirmedCount");

  if (studentCount) studentCount.textContent = String(state.students.length);
  if (mentorCount) mentorCount.textContent = String(getActiveMentors().length);
  if (pendingCount) pendingCount.textContent = String(pending);
  if (confirmedCount) confirmedCount.textContent = String(confirmed);

  const recentSessions = document.getElementById("adminRecentSessions");
  if (recentSessions) {
    recentSessions.innerHTML = "";
    state.sessions.slice(0, 4).forEach(session => {
      const card = document.createElement("article");
      card.className = "session-card";
      card.innerHTML = `
        <div class="avatar">${initials(session.studentName || "Student")}</div>
        <div>
          <h4>${session.studentName || "Student"} → ${session.mentor}</h4>
          <small>${session.topic} - ${session.date}</small>
        </div>
        <span class="status ${session.status}">${session.status}</span>
      `;
      recentSessions.appendChild(card);
    });
  }

  const recentStudents = document.getElementById("adminRecentStudents");
  if (recentStudents) {
    recentStudents.innerHTML = "";
    state.students.slice(0, 5).forEach(student => {
      const row = document.createElement("div");
      row.className = "data-row";
      row.innerHTML = `
        <div class="avatar compact-avatar">${initials(student.name)}</div>
        <div>
          <strong>${student.name}</strong>
          <small>${student.interest} · ${student.level}</small>
        </div>
        <span class="status confirmed">${student.status}</span>
      `;
      recentStudents.appendChild(row);
    });
  }
}

function renderAdminStudents() {
  const tbody = document.getElementById("studentTableBody");
  if (!tbody) return;

  const search = document.getElementById("studentSearch")?.value?.toLowerCase() || "";
  const filtered = state.students.filter(student => {
    const text = `${student.name} ${student.email} ${student.interest} ${student.level}`.toLowerCase();
    return text.includes(search);
  });

  tbody.innerHTML = "";
  filtered.forEach(student => {
    const studentGoals = state.user?.email === student.email ? state.goals.length : Math.floor(Math.random() * 5) + 1;
    const studentSessions = state.sessions.filter(session => session.studentName === student.name).length;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <div class="table-user">
          <span class="avatar compact-avatar">${initials(student.name)}</span>
          <strong>${student.name}</strong>
        </div>
      </td>
      <td>${student.email}</td>
      <td>${student.interest}</td>
      <td>${student.level}</td>
      <td>${studentGoals}</td>
      <td>${studentSessions}</td>
      <td><span class="status confirmed">${student.status}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function renderAdminMentors() {
  const grid = document.getElementById("adminMentorGrid");
  if (!grid) return;

  grid.innerHTML = "";
  mentors.forEach(mentor => grid.appendChild(mentorCard(mentor, false, true)));
}

function renderAdminSessions() {
  const list = document.getElementById("adminSessionList");
  if (!list) return;

  list.innerHTML = "";

  if (!state.sessions.length) {
    list.innerHTML = `<p class="muted">No session requests yet.</p>`;
    return;
  }

  state.sessions.forEach(session => {
    const card = document.createElement("article");
    card.className = "admin-session-card";
    card.innerHTML = `
      <div class="avatar">${initials(session.studentName || "Student")}</div>
      <div class="admin-session-info">
        <h4>${session.studentName || "Student"} with ${session.mentor}</h4>
        <small>${session.topic}</small>
        <small>${session.date}</small>
      </div>
      <span class="status ${session.status}">${session.status}</span>
      <div class="admin-session-actions">
        ${session.status === "requested"
          ? `<button class="btn btn-primary compact" data-approve="${session.id}" type="button">Approve</button>
             <button class="btn btn-secondary compact" data-reject="${session.id}" type="button">Reject</button>`
          : `<button class="btn btn-secondary compact" data-cancel="${session.id}" type="button">Remove</button>`}
      </div>
    `;
    list.appendChild(card);
  });
}

function renderAdminSettings() {
  document.getElementById("settingPlatformName").value = state.settings.platformName;
  document.getElementById("settingMaxSessions").value = state.settings.maxSessions;
  document.getElementById("settingAllowRegistrations").checked = state.settings.allowRegistrations;
  document.getElementById("settingAutoApprove").checked = state.settings.autoApprove;
}

function aiReply(prompt) {
  const text = prompt.toLowerCase();
  const interest = state.user?.interest || "your field";

  if (text.includes("7-day") || text.includes("study plan")) {
    return `Here is a simple 7-day plan for ${interest}: learn one concept daily, build one small proof by day 4, review with a mentor on day 6, and publish your summary on day 7.`;
  }

  if (text.includes("project")) {
    return "Build a mentor recommendation mini-project: collect student goals, score mentors by skill match, and show the top 3 recommendations with explanations.";
  }

  if (text.includes("internship") || text.includes("job")) {
    return "Prepare one strong resume, two polished projects, and a 60-second introduction. Then request a mock interview session with Kabir Rao.";
  }

  if (text.includes("resume")) {
    return "Use project bullets with action, tool, and result. Example: Built a dashboard using JavaScript that tracked goals and improved planning clarity.";
  }
 if (text.includes("html")) {
    return "HTML is the standard markup language used to create web pages.";
  }
   if (text.includes("algorithm")) {
    return "An algorithm is a step-by-step procedure used to solve a problem.";
  }
  if (text.includes("dbms")) {
  return "DBMS stands for Database Management System. It is software used to create, store, manage, and retrieve data from databases.";
}

if (text.includes("sql")) {
  return "SQL stands for Structured Query Language. It is used to create, manage, retrieve, and modify data in databases.";
}

if (text.includes("normalization")) {
  return "Normalization is the process of organizing database tables to reduce data redundancy and improve data consistency.";
}

if (text.includes("operating system")) {
  return "An operating system is system software that manages computer hardware, software, memory, files, and other resources.";
}

if (text.includes("computer network")) {
  return "A computer network is a group of connected devices that communicate and share data and resources.";
}

if (text.includes("css")) {
  return "CSS stands for Cascading Style Sheets. It is used to style and design HTML web pages.";
}

if (text.includes("java")) {
  return "Java is a high-level, object-oriented programming language used to develop web, desktop, and mobile applications.";
}

if (text.includes("object-oriented programming") || text.includes("oop")) {
  return "Object-oriented programming is a programming approach based on classes and objects. Its main concepts include inheritance, encapsulation, polymorphism, and abstraction.";
}

if (text.includes("inheritance")) {
  return "Inheritance is an OOP concept where one class can acquire the properties and methods of another class.";
}

if (text.includes("database")) {
  return "A database is an organized collection of data that can be easily stored, accessed, managed, and updated.";
}

if (text.includes("ip address")) {
  return "An IP address is a unique numerical address used to identify a device on a network.";
}

if (text.includes("cloud computing")) {
  return "Cloud computing provides computing resources such as servers, storage, and software over the internet.";
}

if (text.includes("artificial intelligence") || text.includes("ai")) {
  return "Artificial Intelligence is a technology that enables computers to perform tasks that normally require human intelligence.";
}

if (text.includes("machine learning")) {
  return "Machine learning is a branch of AI that enables computers to learn patterns from data and make predictions or decisions.";
}

if (text.includes("cybersecurity")) {
  return "Cybersecurity is the practice of protecting computers, networks, applications, and data from digital attacks.";
}

if (text.includes("compiler")) {
  return "A compiler is a program that translates source code written in a programming language into machine-readable code.";
}

if (text.includes("data structure")) {
  return "A data structure is a method of organizing and storing data so that it can be accessed and processed efficiently.";
}

if (text.includes("stack")) {
  return "A stack is a linear data structure that follows the LIFO principle, which means Last In, First Out.";
}

if (text.includes("queue")) {
  return "A queue is a linear data structure that follows the FIFO principle, which means First In, First Out.";
}

if (text.includes("recursion")) {
  return "Recursion is a programming technique where a function calls itself to solve smaller parts of a problem.";
}

if (text.includes("api")) {
  return "API stands for Application Programming Interface. It allows different software applications to communicate with each other.";
}

if (text.includes("debugging")) {
  return "Debugging is the process of finding, identifying, and fixing errors or bugs in a computer program.";
}

if (text.includes("improve my programming skills")) {
  return "Practice coding regularly, solve programming problems, learn from errors, and build small projects to improve your skills.";
}

if (text.includes("prepare for my exams")) {
  return "Create a study schedule, understand important concepts, practice previous questions, revise regularly, and take short breaks while studying.";
}
  return "Good goal. Convert it into one small task today, one feedback request tomorrow, and one mentor check-in before the weekend.";
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => copyWithTextarea(text));
    return;
  }
  copyWithTextarea(text);
}

function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function logout() {
  state.user = null;
  saveState();
  if (appScreen) appScreen.style.display = "none";
  adminScreen.style.display = "none";
  authScreen.classList.remove("hidden");
  showToast("Logged out");
}

document.querySelectorAll(".role-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".role-tab").forEach(item => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });

    const isAdmin = tab.dataset.role === "admin";
    loginForm?.classList.toggle("hidden", isAdmin);
    adminLoginForm?.classList.toggle("hidden", !isAdmin);
  });
});

loginForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (!state.settings.allowRegistrations) {
    showToast("New registrations are currently disabled");
    return;
  }

  const user = {
    role: "student",
    name: document.getElementById("studentName").value.trim(),
    email: document.getElementById("studentEmail").value.trim(),
    interest: document.getElementById("studentInterest").value,
    level: document.getElementById("studentLevel").value
  };

  state.user = user;
  registerStudent(user);
  addActivity("Logged in to student dashboard");
  addNotification({
    title: "Welcome back!",
    message: `Hi ${user.name}, your dashboard is ready.`,
    type: "info",
    audience: "student"
  });
  addNotification({
    title: "New student login",
    message: `${user.name} logged into the platform.`,
    type: "info",
    audience: "admin"
  });
  saveState();
  updateProfile();
  authScreen.classList.add("hidden");
  appScreen.style.display = "grid";
  setView("dashboard");
  renderAll();
  showToast("Student dashboard launched");
});

adminLoginForm?.addEventListener("submit", event => {
  event.preventDefault();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    showToast("Invalid admin credentials");
    return;
  }

  state.user = { role: "admin", name: "Administrator", email };
  saveState();
  authScreen.classList.add("hidden");
  adminScreen.style.display = "grid";
  setAdminView("admin-dashboard");
  renderAll();
  showToast("Admin panel opened");
});

navItems.forEach(item => {
  item.addEventListener("click", () => setView(item.dataset.view));
});

adminNavItems.forEach(item => {
  item.addEventListener("click", () => setAdminView(item.dataset.adminView));
});

document.querySelectorAll("[data-view-jump]").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.viewJump));
});

document.querySelectorAll("[data-admin-jump]").forEach(button => {
  button.addEventListener("click", () => setAdminView(button.dataset.adminJump));
});

document.getElementById("mentorSearch")?.addEventListener("input", renderMentors);
document.getElementById("studentSearch")?.addEventListener("input", renderAdminStudents);

document.getElementById("mentorGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-request]");
  if (!button) return;

  const maxSessions = state.settings.maxSessions;
  if (state.sessions.length >= maxSessions) {
    showToast(`Maximum ${maxSessions} sessions allowed`);
    return;
  }

  const status = state.settings.autoApprove ? "confirmed" : "requested";

  state.sessions.unshift({
    id: Date.now(),
    mentor: button.dataset.request,
    topic: `${state.user?.interest || "Career"} mentorship`,
    date: status === "confirmed" ? "Tomorrow, 5:00 PM" : "Requested for this week",
    status,
    studentName: state.user?.name || "Student"
  });

  addActivity(`Requested session with ${button.dataset.request}`);
  addNotification({
    title: status === "confirmed" ? "Session confirmed" : "Session requested",
    message: `Your session with ${button.dataset.request} is ${status}.`,
    type: status === "confirmed" ? "success" : "info",
    audience: "student"
  });
  addNotification({
    title: "New session request",
    message: `${state.user?.name || "A student"} requested ${button.dataset.request}.`,
    type: "warning",
    audience: "admin"
  });
  saveState();
  renderAll();
  showToast(`Session ${status === "confirmed" ? "confirmed" : "requested"} with ${button.dataset.request}`);
});

document.getElementById("adminMentorGrid")?.addEventListener("click", event => {
  const button = event.target.closest("[data-toggle-mentor]");
  if (!button) return;

  const name = button.dataset.toggleMentor;
  state.mentorStatus[name] = isMentorActive(name) ? "inactive" : "active";
  saveState();
  renderAll();
  showToast(`${name} ${isMentorActive(name) ? "enabled" : "disabled"}`);
});

document.getElementById("adminSessionList")?.addEventListener("click", event => {
  const approveBtn = event.target.closest("[data-approve]");
  const rejectBtn = event.target.closest("[data-reject]");
  const cancelBtn = event.target.closest("[data-cancel]");

  if (approveBtn) {
    const session = state.sessions.find(item => item.id === Number(approveBtn.dataset.approve));
    if (session) {
      session.status = "confirmed";
      session.date = "Tomorrow, 5:00 PM";
      addNotification({
        title: "Session approved",
        message: `Your session with ${session.mentor} has been approved.`,
        type: "success",
        audience: "student"
      });
      saveState();
      renderAll();
      showToast("Session approved");
    }
  }

  if (rejectBtn) {
    state.sessions = state.sessions.filter(item => item.id !== Number(rejectBtn.dataset.reject));
    saveState();
    renderAll();
    showToast("Session rejected");
  }

  if (cancelBtn) {
    state.sessions = state.sessions.filter(item => item.id !== Number(cancelBtn.dataset.cancel));
    saveState();
    renderAll();
    showToast("Session removed");
  }
});

document.getElementById("goalForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const title = document.getElementById("goalTitle").value.trim();

  state.goals.unshift({
    id: Date.now(),
    title,
    priority: document.getElementById("goalPriority").value,
    due: document.getElementById("goalDue").value,
    done: false
  });

  addActivity(`Added new goal: ${title}`);
  addNotification({
    title: "New goal added",
    message: title,
    type: "info",
    audience: "student"
  });
  event.target.reset();
  saveState();
  renderAll();
  showToast("Goal added");
});

document.getElementById("chatForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text) return;

  state.messages.push({ sender: "user", text });
  state.messages.push({ sender: "bot", text: aiReply(text) });
  addActivity("Asked AI coach for guidance");
  input.value = "";
  saveState();
  renderMessages();
});

document.querySelectorAll(".prompt").forEach(prompt => {
  prompt.addEventListener("click", () => {
    document.getElementById("chatInput").value = prompt.textContent;
    document.getElementById("chatForm").requestSubmit();
  });
});

document.getElementById("logoutBtn")?.addEventListener("click", logout);
document.getElementById("adminLogoutBtn")?.addEventListener("click", logout);

document.getElementById("exportBtn")?.addEventListener("click", () => {
  const openGoals = state.goals.filter(goal => !goal.done).map(goal => `- ${goal.title} (${goal.priority}, due ${formatDate(goal.due)})`).join("\n");
  const sessions = state.sessions.map(session => `- ${session.mentor}: ${session.topic} (${session.status})`).join("\n");
  const plan = `MentorMind Student Plan\n\nStudent: ${state.user?.name || "Student"}\nTrack: ${state.user?.interest || "Not selected"}\n\nOpen Goals:\n${openGoals || "- No open goals"}\n\nSessions:\n${sessions || "- No sessions"}`;
  copyText(plan);
  showToast("Plan copied to clipboard");
});

document.getElementById("settingsForm")?.addEventListener("submit", event => {
  event.preventDefault();
  state.settings = {
    platformName: document.getElementById("settingPlatformName").value.trim() || "MentorMind",
    maxSessions: Number(document.getElementById("settingMaxSessions").value) || 5,
    allowRegistrations: document.getElementById("settingAllowRegistrations").checked,
    autoApprove: document.getElementById("settingAutoApprove").checked
  };
  saveState();
  showToast("Settings saved");
});

document.getElementById("exportStatsBtn")?.addEventListener("click", () => {
  const stats = `MentorMind Platform Statistics\n\nStudents: ${state.students.length}\nActive Mentors: ${getActiveMentors().length}\nTotal Sessions: ${state.sessions.length}\nPending: ${state.sessions.filter(s => s.status === "requested").length}\nConfirmed: ${state.sessions.filter(s => s.status === "confirmed").length}`;
  copyText(stats);
  showToast("Statistics copied to clipboard");
});

document.getElementById("resetDataBtn")?.addEventListener("click", () => {
  if (!window.confirm("Reset all demo data? This cannot be undone.")) return;
  state = cloneDefaultState();
  saveState();
  renderAll();
  showToast("Demo data reset");
});

document.getElementById("studentMarkAllRead")?.addEventListener("click", () => {
  markAllRead("student");
  showToast("All notifications marked as read");
});

document.getElementById("adminMarkAllRead")?.addEventListener("click", () => {
  markAllRead("admin");
  showToast("All notifications marked as read");
});

setupNotificationToggles();
boot();
