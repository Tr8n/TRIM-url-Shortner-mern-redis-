import { useState } from "react";
import { Link, Sparkles } from "lucide-react";

export default function UrlForm({ token, onUrlAdded }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    // Process tags
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      originalUrl,
      customCode: customCode || undefined,
      tags: tags.length > 0 ? tags : undefined,
    };

    try {
      const res = await fetch("/api/url/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to shorten URL");
      }

      setSuccess("URL shortened successfully!");
      setOriginalUrl("");
      setCustomCode("");
      setTagsInput("");
      
      if (onUrlAdded) {
        onUrlAdded(data.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-3 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0_0_#000] mb-8">
      <h2 className="text-2xl font-black uppercase text-black flex items-center gap-2 mb-6">
        <Sparkles className="h-6 w-6 stroke-[2.5]" />
        Shorten a New URL
      </h2>

      {error && (
        <div className="mb-6 border-2 border-black bg-white p-3 shadow-[4px_4px_0_0_#000] text-sm font-bold text-black flex items-center justify-between">
          <span>{error.toUpperCase()}</span>
          <button onClick={() => setError("")} className="font-black text-lg hover:text-zinc-600">×</button>
        </div>
      )}

      {success && (
        <div className="mb-6 border-2 border-black bg-white p-3 shadow-[4px_4px_0_0_#000] text-sm font-bold text-black flex items-center justify-between">
          <span>{success.toUpperCase()}</span>
          <button onClick={() => setSuccess("")} className="font-black text-lg hover:text-zinc-600">×</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-6">
          <label className="block text-xs font-black uppercase text-black mb-1.5">
            Original Destination URL
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
              <Link className="h-4 w-4" />
            </span>
            <input
              type="url"
              required
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="https://example.com/very-long-path-name"
              className="w-full border-2 border-black bg-white pl-9 pr-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-black uppercase text-black mb-1.5">
            Custom Link Alias (Optional)
          </label>
          <input
            type="text"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="my-cool-link"
            className="w-full border-2 border-black bg-white px-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-black uppercase text-black mb-1.5">
            Tags (Optional, Comma Separated)
          </label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="work, social, promo"
            className="w-full border-2 border-black bg-white px-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
          />
        </div>

        <div className="md:col-span-12 flex justify-end mt-2">
          <button
            type="submit"
            disabled={loading}
            className="border-2 border-black bg-black px-8 py-3 text-sm font-black uppercase tracking-wider text-white shadow-[4px_4px_0_0_#000] transition-all hover:bg-zinc-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#000] disabled:opacity-50 cursor-pointer"
          >
            {loading ? "SHORTENING..." : "SHORTEN URL"}
          </button>
        </div>
      </form>
    </div>
  );
}
