import { ArrowRight, Link, BarChart3, ShieldCheck, Zap, Database, Terminal } from "lucide-react";

export default function Landing({ onEnter }) {
  const services = [
    {
      icon: <Zap className="h-6 w-6 stroke-[2.5]" />,
      title: "Instant Redirections",
      desc: "Fast in-memory routing through Redis cache layer for sub-millisecond redirect response speeds."
    },
    {
      icon: <BarChart3 className="h-6 w-6 stroke-[2.5]" />,
      title: "Real-Time Click Cache",
      desc: "Distinguishes and caches link age-based performance (Clicks on urls created < 24h vs. older links)."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 stroke-[2.5]" />,
      title: "Login Streak Records",
      desc: "Monitors daily user session engagement streaks and displays daily flame stats."
    },
    {
      icon: <Terminal className="h-6 w-6 stroke-[2.5]" />,
      title: "Custom Command Aliases",
      desc: "Choose unique custom alphanumeric aliases to replace auto-generated codes for clean branding."
    }
  ];

  const techStack = [
    { name: "React 19", role: "SPA UI Foundation" },
    { name: "Tailwind v4", role: "Stark B&W Design Tokens" },
    { name: "Express 5", role: "High-Speed Backend API" },
    { name: "Redis Cache", role: "In-Memory Stats Caching" },
    { name: "MongoDB", role: "Persistent Document Database" },
    { name: "Lucide Icons", role: "Crisp Monochromatic SVGs" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-black flex flex-col justify-between selection:bg-black selection:text-white">
      {/* Header */}
      <header className="border-b-3 border-black bg-white px-6 py-5 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-black uppercase tracking-tight text-black m-0 animate-fade-in">
            Trim.
          </h1>
          <button
            onClick={onEnter}
            className="border-2 border-black bg-black px-6 py-2 text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0_0_#000] hover:bg-zinc-900 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1.5px_1.5px_0_0_#000] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>Console Access</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 border-2 border-black bg-zinc-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black mb-6 shadow-[2px_2px_0_0_#000]">
            <Link className="h-3.5 w-3.5" />
            <span>Link Redirection Platform v1.2</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-black leading-none mb-6">
            TRIM. CLEAN.<br />
            <span className="bg-black text-white px-3 py-1 inline-block mt-2 shadow-[6px_6px_0_0_#ccc]">
              SWIFT. STATS.
            </span>
          </h1>

          <p className="text-md md:text-lg font-bold text-zinc-600 uppercase tracking-wide max-w-xl mx-auto mb-10 leading-relaxed">
            The raw power of clean URLs backed by Redis cache analysis and login engagement streaks. Built for rapid routing and console statistics.
          </p>

          <button
            onClick={onEnter}
            className="border-3 border-black bg-white px-10 py-5 text-md font-black uppercase tracking-widest text-black shadow-[8px_8px_0_0_#000] transition-all hover:bg-zinc-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[4px_4px_0_0_#000] cursor-pointer inline-flex items-center gap-2.5"
          >
            <span>GET STARTED</span>
            <ArrowRight className="h-5 w-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Feature Grid */}
        <section className="mt-24 w-full text-left">
          <h2 className="text-xs font-black uppercase text-zinc-400 tracking-widest mb-8 border-b-2 border-zinc-200 pb-3">
            Core Features & Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <div
                key={i}
                className="border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000] transition-all hover:translate-y-[-4px] hover:shadow-[6px_6px_0_0_#000] flex flex-col justify-between"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div>
                  <div className="border border-black bg-zinc-50 p-2.5 w-fit mb-4">
                    {svc.icon}
                  </div>
                  <h3 className="text-md font-black uppercase text-black mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-xs font-bold text-zinc-500 uppercase tracking-wide leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack Grid */}
        <section className="mt-20 w-full text-left">
          <h2 className="text-xs font-black uppercase text-zinc-400 tracking-widest mb-8 border-b-2 border-zinc-200 pb-3">
            System Infrastructure & Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {techStack.map((tech, i) => (
              <div
                key={i}
                className="border-2 border-black bg-zinc-50 p-4 shadow-[3px_3px_0_0_#000] text-center"
              >
                <Database className="h-5 w-5 text-black mx-auto mb-2" />
                <h4 className="text-sm font-black uppercase text-black">
                  {tech.name}
                </h4>
                <p className="text-[9px] font-black uppercase text-zinc-500 mt-1">
                  {tech.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-3 border-black bg-white py-8 px-6 text-center mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-black uppercase text-zinc-500">
          <span>&copy; {new Date().getFullYear()} TRIM URL SHORTENER INC.</span>
          <span>CONSOLE PORTAL VERSION 1.2.0</span>
          <span>STARK BLACK & WHITE SPECIFICATION</span>
        </div>
      </footer>
    </div>
  );
}
