import { useEffect, useState } from "react";
import Landing from "./components/Landing";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [view, setView] = useState("landing");
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    // Check for existing session on startup
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
        setView("dashboard");
      } catch (err) {
        // Clear corrupt state if JSON parsing fails
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setInitializing(false);
  }, []);

  const handleAuthSuccess = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    setView("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    setView("landing");
  };

  if (initializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="border-3 border-black bg-white p-6 shadow-[6px_6px_0_0_#000] text-center">
          <p className="text-sm font-black uppercase text-black tracking-widest animate-pulse">
            Initializing Session...
          </p>
        </div>
      </div>
    );
  }

  // SPA Route Rendering
  if (token) {
    return <Dashboard user={user} token={token} onLogout={handleLogout} />;
  }

  if (view === "auth") {
    return <Auth onAuthSuccess={handleAuthSuccess} onBackToHome={() => setView("landing")} />;
  }

  return <Landing onEnter={() => setView("auth")} />;
}

export default App;
