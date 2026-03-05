import { memo, useRef, useEffect } from "react";
import logoSCP5 from "../assets/iconos/LogoSCP5.png";
import { APP_CONFIG } from "../config/app";
import "../styles/LogPanel.css";

export default memo(function LogPanel({ msgs }) {
  const ref = useRef(null);

  // Auto-scroll al ultimo mensaje cuando llega uno nuevo
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [msgs]);

  return (
    <div className="log-panel" ref={ref}>
      {/* Encabezado del panel */}
      <div className="log-header">
        <img src={logoSCP5} alt={APP_CONFIG.title} className="log-logo" />
        <span className="log-title">{APP_CONFIG.title}</span>
        <span className="log-subtitle">{APP_CONFIG.subtitle}</span>
        <span className="log-system">{APP_CONFIG.systemName}</span>
        <div className="log-status-row">
          <span className="log-status-dot" />
          <span className="log-status-label">{APP_CONFIG.logStatus}</span>
        </div>
      </div>

      {/* Lista de mensajes en tiempo real */}
      {msgs.length === 0 && (
        <div className="log-empty">{APP_CONFIG.waitingText}</div>
      )}

      {msgs.slice(-20).map((m, i) => (
        <div key={`${m.t}-${i}`} className="log-entry">
          <span className="log-time">{m.t}</span>
          <span className="log-msg" style={{ color: m.c || "#999999" }}>
            {m.x}
          </span>
        </div>
      ))}
    </div>
  );
});
