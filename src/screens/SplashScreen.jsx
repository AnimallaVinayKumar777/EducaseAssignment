import { useEffect } from "react";

function SplashScreen({ navigate }) {
  useEffect(() => {
    const timer = setTimeout(() => navigate("login"), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-circle-1" />
      <div className="splash-circle-2" />
      <div className="splash-logo-wrap">
        <span className="splash-logo-icon">🎓</span>
      </div>
      <h1 className="splash-brand">Educase</h1>
      <p className="splash-tagline">School Management Simplified</p>
      <button className="splash-btn" onClick={() => navigate("login")}>
        Get Started
      </button>
    </div>
  );
}

export default SplashScreen;
