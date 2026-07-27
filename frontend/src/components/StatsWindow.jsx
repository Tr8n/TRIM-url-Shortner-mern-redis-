import { BarChart3, Activity } from "lucide-react";

export default function StatsWindow({ stats }) {
  const newClicks = stats?.newClicks || 0;
  const oldClicks = stats?.oldClicks || 0;
  const total = newClicks + oldClicks;
  
  // Calculate percentage for comparative gauge
  const newPercentage = total > 0 ? Math.round((newClicks / total) * 100) : 0;
  const oldPercentage = total > 0 ? 100 - newPercentage : 0;

  return (
    <div className="border-3 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0_0_#000] mb-8">
      <h2 className="text-2xl font-black uppercase text-black flex items-center gap-2 mb-6">
        <BarChart3 className="h-6 w-6 stroke-[2.5]" />
        Click Performance Analytics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* New Clicks Card */}
        <div className="border-2 border-black p-5 shadow-[4px_4px_0_0_#000] bg-zinc-50">
          <div className="flex justify-between items-start">
            <span className="text-xs font-black uppercase text-zinc-500">
              New Link Clicks
            </span>
            <span className="bg-black text-white text-[9px] font-black uppercase px-2 py-0.5 border border-black">
              &lt; 24h Age
            </span>
          </div>
          <p className="text-4xl font-black text-black mt-2">{newClicks}</p>
          <p className="text-[10px] font-bold text-zinc-500 uppercase mt-1">
            Clicks on URLs created within the last 24 hours
          </p>
        </div>

        {/* Old Clicks Card */}
        <div className="border-2 border-black p-5 shadow-[4px_4px_0_0_#000] bg-zinc-50">
          <div className="flex justify-between items-start">
            <span className="text-xs font-black uppercase text-zinc-500">
              Old Link Clicks
            </span>
            <span className="bg-white text-black text-[9px] font-black uppercase px-2 py-0.5 border border-black">
              &gt; 24h Age
            </span>
          </div>
          <p className="text-4xl font-black text-black mt-2">{oldClicks}</p>
          <p className="text-[10px] font-bold text-zinc-500 uppercase mt-1">
            Clicks on URLs created more than 24 hours ago
          </p>
        </div>

        {/* Total Aggregated Clicks */}
        <div className="border-2 border-black p-5 shadow-[4px_4px_0_0_#000] bg-black text-white">
          <div className="flex justify-between items-start">
            <span className="text-xs font-black uppercase text-zinc-400">
              Total Cached Clicks
            </span>
            <Activity className="h-4 w-4 text-zinc-400" />
          </div>
          <p className="text-4xl font-black text-white mt-2">{total}</p>
          <p className="text-[10px] font-bold text-zinc-400 uppercase mt-1">
            Sum of all clicks tracked in Redis statistics cache
          </p>
        </div>
      </div>

      {/* Comparative Ratio Bar */}
      <div className="border-2 border-black p-5 shadow-[4px_4px_0_0_#000]">
        <div className="flex justify-between items-center text-xs font-black uppercase text-black mb-2">
          <span>New Link Clicks Ratio ({newPercentage}%)</span>
          <span>Old Link Clicks Ratio ({oldPercentage}%)</span>
        </div>
        
        {/* Dual Stack Progress Bar */}
        <div className="h-6 border-2 border-black bg-white flex overflow-hidden">
          {total === 0 ? (
            <div className="w-full flex items-center justify-center text-[10px] font-black uppercase text-zinc-400">
              No clicks registered to show comparison ratio
            </div>
          ) : (
            <>
              <div 
                className="bg-black transition-all duration-500 ease-out" 
                style={{ width: `${newPercentage}%` }} 
              />
              <div 
                className="bg-zinc-200 transition-all duration-500 ease-out" 
                style={{ width: `${oldPercentage}%` }} 
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
