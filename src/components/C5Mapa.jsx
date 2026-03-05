import { useState, useCallback, useRef, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import { initLeafletIcons } from "../utils/leafletInit";
import { MAP_CENTER, MAP_ZOOM } from "../constants/coordinates";
import { SCENARIOS } from "../config/scenarios";
import { APP_CONFIG } from "../config/app";
import MarkerMovil from "./MarkerMovil";
import FlyTo from "./FlyTo";
import ZoomScaler from "./ZoomScaler";
import LogPanel from "./LogPanel";
import Header from "./Header";
import Legend from "./Legend";
import WelcomeScreen from "./WelcomeScreen";
import "../styles/mapAnimations.css";

initLeafletIcons();

/** Elige un elemento aleatorio del array */
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function C5Mapa() {
  const [scenario, setScenario]             = useState(null);
  const [msgs, setMsgs]                     = useState([]);
  const [markers, setMarkers]               = useState({});
  const [polys, setPolys]                   = useState([]);
  const [moviles, setMoviles]               = useState([]);
  const [flyTarget, setFlyTarget]           = useState(null);
  const [ciclo, setCiclo]                   = useState(0);
  const [loadingScenario, setLoadingScenario] = useState(false);

  const timers     = useRef([]);
  const cicRef     = useRef(0);
  const loadingRef = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const ts = () => {
    const n = new Date();
    return `${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`;
  };

  const log   = useCallback((x, c = "#a5f3fc") => setMsgs(p => [...p, { x, c, t: ts() }]), []);
  const fly   = useCallback((lat, lng, z = 16)  => setFlyTarget([lat, lng, z]), []);
  const after = useCallback((ms, fn) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  }, []);

  const mSet  = useCallback((id, pos, icon, popup = "") =>
    setMarkers(m => ({ ...m, [id]: { pos, icon, popup } })), []);
  const mDel  = useCallback(id => setMarkers(m => { const n = { ...m }; delete n[id]; return n; }), []);

  const pSet  = useCallback((id, pts, color, dash = false, w = 5) =>
    setPolys(p => [...p.filter(x => x.id !== id), { id, pts, color, dash, w }]), []);
  const pDel  = useCallback(id => setPolys(p => p.filter(x => x.id !== id)), []);

  const mvAdd = useCallback((id, ruta, icon, vel, done, iconFinal = null, milestones = [], onProgress = null, rotateIcon = null) =>
    setMoviles(p => [...p.filter(x => x.id !== id), { id, ruta, icon, vel, done, iconFinal, milestones, onProgress, rotateIcon }]), []);
  const mvDel = useCallback(id => setMoviles(p => p.filter(x => x.id !== id)), []);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMarkers({});
    setPolys([]);
    setMoviles([]);
    setMsgs([]);
  }, []);

  // ── Runner genérico de escenarios ──────────────────────────────────────────
  const runScenario = useCallback(async (scenarioDef) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoadingScenario(true);
    clearAll();

    const incident = pickRandom(scenarioDef.incidentPool);
    setScenario(scenarioDef.id);
    setMsgs([{ x: `Incidente ${incident.id} seleccionado — calculando rutas...`, c: "#f59e0b", t: ts() }]);

    const routes = await scenarioDef.calculateRoutes(incident);
    loadingRef.current = false;
    setLoadingScenario(false);

    if (routes) {
      scenarioDef.run(
        { log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel },
        routes,
        incident
      );
    } else {
      log("Error calculando rutas — verifique la conexión de red", "#ef4444");
      setScenario(null);
    }
  }, [clearAll, log, fly, after, mSet, mDel, pSet, pDel, mvAdd, mvDel]);

  // ── Ciclo automático de escenarios ─────────────────────────────────────────
  const handleNueva = useCallback(() => {
    const n = cicRef.current + 1;
    cicRef.current = n;
    setCiclo(n);
    runScenario(SCENARIOS[(n - 1) % SCENARIOS.length]);
  }, [runScenario]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Mapa base */}
      <div style={{ position: "absolute", inset: 0 }}>
        <MapContainer
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          style={{ width: "100%", height: "100%" }}
          zoomControl={true}
        >
          <TileLayer
            url={APP_CONFIG.map.tileUrl}
            attribution={APP_CONFIG.map.tileAttribution}
            maxZoom={APP_CONFIG.map.maxZoom}
          />
          <FlyTo target={flyTarget} />
          <ZoomScaler />

          {polys.map(p => (
            <Polyline
              key={p.id}
              positions={p.pts}
              pathOptions={{
                color: p.color,
                weight: p.w || 5,
                dashArray: p.dash ? "12 8" : undefined,
                opacity: 0.95,
                lineCap: "round",
                lineJoin: "round",
              }}
            />
          ))}

          {Object.entries(markers).map(([id, m]) => (
            <Marker key={id} position={m.pos} icon={m.icon}>
              {m.popup && <Popup>{m.popup}</Popup>}
            </Marker>
          ))}

          {moviles.map(m => (
            <MarkerMovil
              key={m.id}
              ruta={m.ruta}
              icon={m.icon}
              iconFinal={m.iconFinal}
              vel={m.vel}
              onComplete={m.done}
              milestones={m.milestones}
              onProgress={m.onProgress}
              rotateIcon={m.rotateIcon}
            />
          ))}
        </MapContainer>
      </div>

      {/* Header */}
      <Header
        scenario={scenario}
        scenarios={SCENARIOS}
        onScenarioClick={runScenario}
        onNuevaMisionClick={handleNueva}
        ciclo={ciclo}
        disabled={loadingScenario}
      />

      {/* Leyenda */}
      <Legend />

      {/* Pantalla de bienvenida */}
      {!scenario && <WelcomeScreen />}

      {/* Indicador de carga de rutas */}
      {loadingScenario && (
        <div className="loading-routes-overlay">
          <div className="loading-routes-spinner" />
          <span>{APP_CONFIG.loadingRoutesText}</span>
        </div>
      )}

      {/* Panel de logs */}
      <LogPanel msgs={msgs} />
    </>
  );
}
