const quickItems = [
  { icon: "📋", label: "Attendance", color: "#eef0ff", iconBg: "#5568FE" },
  { icon: "📚", label: "Homework", color: "#fff4e6", iconBg: "#FF9F43" },
  { icon: "📊", label: "Results", color: "#e8f8f0", iconBg: "#28C76F" },
  { icon: "💰", label: "Fee", color: "#fdeaf4", iconBg: "#EA5097" },
  { icon: "📅", label: "Timetable", color: "#e6f0ff", iconBg: "#5568FE" },
  { icon: "📢", label: "Notice", color: "#fff4e6", iconBg: "#FF9F43" },
  { icon: "🏆", label: "Events", color: "#e8f8f0", iconBg: "#28C76F" },
  { icon: "📞", label: "Contact", color: "#fdeaf4", iconBg: "#EA5097" },
];

const notices = [
  {
    icon: "📢",
    color: "#eef0ff",
    title: "Annual Sports Day",
    sub: "Nov 15, 2024 · 9:00 AM",
  },
  {
    icon: "📝",
    color: "#fff4e6",
    title: "Mid-term Exam Schedule",
    sub: "Nov 20 – Nov 30, 2024",
  },
  {
    icon: "🎉",
    color: "#e8f8f0",
    title: "Parent-Teacher Meeting",
    sub: "Dec 3, 2024 · 10:00 AM",
  },
];

function HomeScreen({ navigate }) {
  return (
    <div className="home-screen">
      <div className="home-topbar">
        <div className="home-topbar-circle" />
        <div className="home-topbar-row">
          <div className="home-greeting">
            <p>Good Morning 👋</p>
            <h2>Welcome, Admin</h2>
          </div>
          <button
            className="home-avatar-btn"
            onClick={() => navigate("profile")}
            aria-label="Go to Profile"
          >
            👤
          </button>
        </div>
        <div className="home-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search students, classes..." />
        </div>
      </div>

      <div className="home-body">
        <div>
          <p className="section-title">Quick Access</p>
          <div className="quick-grid">
            {quickItems.map((item) => (
              <div className="quick-item" key={item.label}>
                <div
                  className="quick-item-icon"
                  style={{ background: item.color }}
                >
                  {item.icon}
                </div>
                <span className="quick-item-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="section-title">Latest Notices</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {notices.map((n) => (
              <div className="notice-card" key={n.title}>
                <div
                  className="notice-icon"
                  style={{ background: n.color }}
                >
                  {n.icon}
                </div>
                <div className="notice-info">
                  <div className="notice-title">{n.title}</div>
                  <div className="notice-sub">{n.sub}</div>
                </div>
                <span className="notice-arrow">›</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav className="home-bottom-nav">
        <button className="nav-btn active">
          <span>🏠</span>
          <span>Home</span>
        </button>
        <button className="nav-btn">
          <span>📅</span>
          <span>Schedule</span>
        </button>
        <button className="nav-btn">
          <span>🔔</span>
          <span>Alerts</span>
        </button>
        <button className="nav-btn" onClick={() => navigate("profile")}>
          <span>👤</span>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default HomeScreen;
