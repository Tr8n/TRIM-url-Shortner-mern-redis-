import { useState } from "react";

export default function Auth({ onAuthSuccess, onBackToHome }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";
    const payload = isLogin ? { email, password } : { email, password, name };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      // Save token and user details to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      onAuthSuccess(data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <div className="w-full max-w-md border-3 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] transition-all">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black uppercase tracking-tight text-black">
            Trim.
          </h1>
          <p className="text-sm font-bold text-zinc-600 mt-1">
            {isLogin ? "LOG IN TO YOUR ACCOUNT" : "CREATE A NEW ACCOUNT"}
          </p>
        </div>

        {error && (
          <div className="mb-6 border-2 border-black bg-white p-3 shadow-[4px_4px_0_0_#000] text-sm font-bold text-black flex items-center justify-between">
            <span>{error.toUpperCase()}</span>
            <button onClick={() => setError("")} className="font-black text-lg hover:text-zinc-600">×</button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-black uppercase text-black mb-1">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full border-2 border-black bg-white px-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border-2 border-black bg-white px-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border-2 border-black bg-white px-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border-2 border-black bg-black py-3 text-sm font-black uppercase tracking-wider text-white shadow-[4px_4px_0_0_#000] transition-all hover:bg-zinc-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#000] disabled:opacity-50 cursor-pointer"
          >
            {loading ? "PROCESSING..." : isLogin ? "LOG IN" : "SIGN UP"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-zinc-200 pt-6 flex flex-col items-center gap-3">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="text-xs font-black uppercase text-zinc-600 hover:text-black transition-colors cursor-pointer"
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Log In"}
          </button>
          
          <button
            onClick={onBackToHome}
            className="text-xs font-black uppercase text-zinc-400 hover:text-black transition-colors cursor-pointer border border-zinc-200 hover:border-black px-3 py-1.5 transition-all"
          >
            ← BACK TO HOME
          </button>
        </div>
      </div>
    </div>
  );
}
