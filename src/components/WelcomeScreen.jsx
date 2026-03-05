import { memo } from "react";
import logoOjo from "../assets/iconos/Logo_Ojo.png";
import { APP_CONFIG } from "../config/app";
import "../styles/WelcomeScreen.css";

export default memo(function WelcomeScreen() {
  return (
    <div className="welcome-overlay">
      <div className="welcome-card">
        {/* Logo SCP-05 */}
        <div className="welcome-logo-wrap">
          <img
            src={logoOjo}
            alt={APP_CONFIG.title}
            className="welcome-logo"
          />
        </div>

        <div className="welcome-title">{APP_CONFIG.title}</div>
        <div className="welcome-subtitle">{APP_CONFIG.subtitle}</div>

        <div className="welcome-divider" />

        <div className="welcome-description">
          {APP_CONFIG.description}
          <br />
          <span className="welcome-location">{APP_CONFIG.location}</span>
        </div>

        <div className="welcome-instruction">
          {APP_CONFIG.welcomeInstruction}
        </div>
      </div>
    </div>
  );
});
