import { memo } from "react";
import "../styles/Legend.css";

export default memo(function Legend() {
  const legendItems = [
    { color: "#dc2626", label: "Ruta patrulla",   dashed: false },
    { color: "#10b981", label: "Ruta drone",       dashed: true  },
    { color: "#f59e0b", label: "Vehiculo robado",  dashed: false },
    { color: "#3b82f6", label: "Intercepcion",     dashed: false },
  ];

  return (
    <div className="legend-panel">
      <div className="legend-title">LEYENDA DE RUTAS</div>
      {legendItems.map((item, i) => (
        <div key={i} className="legend-item">
          <svg width="32" height="8" className="legend-svg">
            <line
              x1="2" y1="4" x2="28" y2="4"
              stroke={item.color}
              strokeWidth="2.5"
              strokeDasharray={item.dashed ? "6 3" : undefined}
              strokeLinecap="round"
            />
            <polygon points="26,1 30,4 26,7" fill={item.color} />
          </svg>
          <span className="legend-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
});
