import { useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import "./App.css";

function App() {
  const [currentScreen, setCurrentScreen] = useState("splash");

  const navigate = (screen) => setCurrentScreen(screen);

  return (
    <div className="app-wrapper">
      <div className="mobile-frame">
        {currentScreen === "splash" && <SplashScreen navigate={navigate} />}
        {currentScreen === "login" && <LoginScreen navigate={navigate} />}
        {currentScreen === "home" && <HomeScreen navigate={navigate} />}
        {currentScreen === "profile" && <ProfileScreen navigate={navigate} />}
      </div>
    </div>
  );
}

export default App;
