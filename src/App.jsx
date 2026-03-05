import { useState, lazy, Suspense } from "react";

// Lazy loading: cada fase se carga solo cuando se necesita
const Login = lazy(() => import("./components/Login"));
const Preloader = lazy(() => import("./components/Preloader"));
const C5Mapa = lazy(() => import("./components/C5Mapa"));

// Fallback minimalista mientras carga un chunk
function LoadingFallback() {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "#000",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        width: 32,
        height: 32,
        border: "3px solid rgba(220,38,38,0.3)",
        borderTop: "3px solid #dc2626",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }} />
      <style>{`@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

// Flujo: "login" → "loading" → "ready"
function App() {
  const [phase, setPhase] = useState("login");

  return (
    <Suspense fallback={<LoadingFallback />}>
      {phase === "login"   && <Login     onLogin={() => setPhase("loading")} />}
      {phase === "loading" && <Preloader onComplete={() => setPhase("ready")} />}
      {phase === "ready"   && <C5Mapa />}
    </Suspense>
  );
}

export default App;
