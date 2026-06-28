const menuItems = [
  { icon: "👤", label: "My Profile", color: "#eef0ff" },
  { icon: "🏫", label: "School Info", color: "#e8f8f0" },
  { icon: "🔔", label: "Notifications", color: "#fff4e6" },
  { icon: "🔒", label: "Change Password", color: "#fdeaf4" },
  { icon: "🌐", label: "Language", color: "#e6f0ff" },
  { icon: "❓", label: "Help & Support", color: "#f0fff4" },
];

function ProfileScreen({ navigate }) {
  return (
    <div className="profile-screen">
      <div className="profile-header">
        <div className="profile-header-circle" />
        <button
          className="profile-back-btn"
          onClick={() => navigate("home")}
          aria-label="Go back"
        >
          ←
        </button>
        <div className="profile-avatar">👤</div>
        <div className="profile-name">Admin User</div>
        <div className="profile-role">School Administrator</div>
        <div className="profile-stats-row">
          <div className="profile-stat">
            <div className="profile-stat-val">12</div>
            <div className="profile-stat-lbl">Classes</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-val">340</div>
            <div className="profile-stat-lbl">Students</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-val">28</div>
            <div className="profile-stat-lbl">Teachers</div>
          </div>
        </div>
      </div>

      <div className="profile-body">
        {menuItems.map((item) => (
          <button className="profile-menu-item" key={item.label}>
            <div
              className="profile-menu-icon"
              style={{ background: item.color }}
            >
              {item.icon}
            </div>
            <span className="profile-menu-label">{item.label}</span>
            <span className="profile-menu-arrow">›</span>
          </button>
        ))}

        <button
          className="logout-btn"
          onClick={() => navigate("splash")}
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>

      <nav className="profile-bottom-nav home-bottom-nav">
        <button className="nav-btn" onClick={() => navigate("home")}>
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
        <button className="nav-btn active">
          <span>👤</span>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default ProfileScreen;
