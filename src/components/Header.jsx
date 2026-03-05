import { memo } from "react";
import logoOjo from "../assets/iconos/Logo_Ojo.png";
import { APP_CONFIG } from "../config/app";
import "../styles/Header.css";

export default memo(function Header({
  scenario,
  scenarios = [],
  onScenarioClick,
  onNuevaMisionClick,
  ciclo,
  disabled = false,
}) {
  return (
    <div className="header-bar">
      {/* Logo + Titulo */}
      <div className="header-left">
        <img
          src={logoOjo}
          alt={APP_CONFIG.title}
          className="header-logo"
        />
        <div className="header-brand">
          <div className="header-title">{APP_CONFIG.title}</div>
          <div className="header-subtitle-text">{APP_CONFIG.subtitle}</div>
        </div>

        {/* Separador vertical */}
        <div className="header-separator" />

        {/* Indicadores de estado */}
        <div className="header-status">
          <div className="header-status-row">
            <div className="header-status-dot" />
            <span className="header-status-label">{APP_CONFIG.statusLabel}</span>
          </div>
          <div className="header-time">
            {new Date().toLocaleTimeString("es-MX", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            })}{" "}
            HRS
          </div>
        </div>
      </div>

      {/* Botones de control */}
      <div className="header-controls">
        {scenarios.map((s) => {
          const isActive = scenario === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onScenarioClick(s)}
              disabled={disabled}
              className={`btn-scenario${isActive ? " btn-scenario--active" : ""}${disabled ? " btn-scenario--disabled" : ""}`}
            >
              <img src={s.icon} alt="" className="btn-scenario-icon" />
              <span className="btn-scenario-label">{s.label}</span>
            </button>
          );
        })}

        {/* Iniciar mision */}
        <button
          onClick={onNuevaMisionClick}
          disabled={disabled}
          className={`btn-cta${disabled ? " btn-cta--disabled" : ""}`}
        >
          <span className="btn-cta-play">&#9654;</span>
          <span className="btn-cta-label">
            INICIAR MISION {ciclo > 0 && `#${ciclo + 1}`}
          </span>
        </button>
      </div>
    </div>
  );
});
