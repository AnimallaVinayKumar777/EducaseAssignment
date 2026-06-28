import { useState } from "react";

function LoginScreen({ navigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("home");
  };

  return (
    <div className="login-screen">
      <div className="login-header">
        <div className="login-header-circle" />
        <h2>Welcome Back</h2>
        <h1>Sign In to Your Account</h1>
      </div>

      <div className="login-body">
        <div className="login-avatar-wrap">
          <div className="login-avatar">👤</div>
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="forgot-link">
          <button>Forgot Password?</button>
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Sign In
        </button>
      </div>

      <div className="login-footer">
        Don't have an account?{" "}
        <button onClick={() => navigate("home")}>Sign Up</button>
      </div>
    </div>
  );
}

export default LoginScreen;
