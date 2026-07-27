import { useEffect, useState } from "react";
import UrlForm from "./UrlForm";
import UrlList from "./UrlList";
import StatsWindow from "./StatsWindow";
import { LogOut, User, RefreshCw, Flame } from "lucide-react";

export default function Dashboard({ user, token, onLogout }) {
  const [urls, setUrls] = useState([]);
  const [stats, setStats] = useState({ newClicks: 0, oldClicks: 0, totalClicks: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUrls = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/url/my-urls", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to load URLs");
      }

      setUrls(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/url/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok && data.data) {
        setStats(data.data);
      }
    } catch (err) {
      console.error("Failed to load statistics:", err);
    }
  };

  const handleRefreshAll = () => {
    fetchUrls();
    fetchStats();
  };

  useEffect(() => {
    fetchUrls();
    fetchStats();
  }, [token]);

  const handleUrlAdded = (newUrl) => {
    // Add the newly created URL to the top of the list
    setUrls((prev) => [newUrl, ...prev]);
    fetchStats();
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-16">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b-3 border-black bg-white px-4 py-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-black uppercase tracking-tight text-black m-0">
            Trim.
          </h1>

          <div className="flex items-center gap-4">
            {/* Login Streak badge */}
            <div className="flex items-center gap-1.5 border-2 border-black bg-black px-3 py-1.5 text-xs font-black uppercase text-white shadow-[2px_2px_0_0_#000]">
              <Flame className="h-4 w-4 text-white fill-white shrink-0" />
              <span>{user?.loginStreak || 1} Day Streak</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 border-2 border-black bg-zinc-50 px-3 py-1.5 text-xs font-black uppercase text-black">
              <User className="h-4 w-4" />
              <span>{user?.name || user?.email}</span>
            </div>

            <button
              onClick={onLogout}
              className="border-2 border-black bg-black px-4 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0_0_#000] hover:bg-zinc-900 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1.5px_1.5px_0_0_#000] cursor-pointer flex items-center gap-1.5 transition-all"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 mt-8 md:px-8">
        <div className="mb-8 border-3 border-black bg-white p-6 shadow-[6px_6px_0_0_#000] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-black uppercase text-black mb-1">
              Welcome back, {user?.name || "User"}
            </h2>
            <p className="text-sm font-bold text-zinc-500 uppercase tracking-wide">
              Manage your links, tags, and track your redirection metrics.
            </p>
          </div>
          <div className="text-xs font-black text-black uppercase border-2 border-black bg-zinc-100 px-3 py-1.5">
            Total Links: {urls.length}
          </div>
        </div>

        {/* Shorten Form Component */}
        <UrlForm token={token} onUrlAdded={handleUrlAdded} />

        {/* Click Stats Window Component */}
        <StatsWindow stats={stats} />

        {/* Error State */}
        {error && (
          <div className="mb-6 border-2 border-black bg-white p-4 shadow-[4px_4px_0_0_#000] text-sm font-bold text-black flex items-center justify-between">
            <span>{error.toUpperCase()}</span>
            <button
              onClick={fetchUrls}
              className="border-2 border-black bg-black px-3 py-1 text-xs font-black text-white hover:bg-zinc-900 cursor-pointer"
            >
              RETRY
            </button>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && urls.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-black bg-white shadow-[4px_4px_0_0_#000]">
            <RefreshCw className="h-8 w-8 animate-spin text-black mb-2" />
            <span className="text-xs font-black uppercase tracking-wider text-black">
              Fetching your short URLs...
            </span>
          </div>
        ) : (
          /* URL List Component */
          <UrlList urls={urls} onRefresh={handleRefreshAll} />
        )}
      </main>
    </div>
  );
}
