import { useState } from "react";
import { Copy, ExternalLink, Calendar, Eye, Search, Filter } from "lucide-react";

export default function UrlList({ urls, onRefresh }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  // Extract all unique tags for filtering
  const allTags = Array.from(
    new Set(urls.flatMap((url) => url.tags || []))
  ).filter(Boolean);

  // Filter links based on search query and selected tag
  const filteredUrls = urls.filter((url) => {
    const matchesSearch =
      url.originalUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      url.shortUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      url.urlCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag = !selectedTag || (url.tags && url.tags.includes(selectedTag));

    return matchesSearch && matchesTag;
  });

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="border-3 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0_0_#000]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h2 className="text-2xl font-black uppercase text-black flex items-center gap-2">
          <Filter className="h-6 w-6 stroke-[2.5]" />
          Your Shortened Links
        </h2>
        <button
          onClick={onRefresh}
          className="border-2 border-black bg-white px-4 py-1.5 text-xs font-black uppercase text-black shadow-[3px_3px_0_0_#000] hover:bg-zinc-100 active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1.5px_1.5px_0_0_#000] transition-all cursor-pointer w-fit"
        >
          Refresh List
        </button>
      </div>

      {/* Filters & Search */}
      <div className="space-y-6 mb-8">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search links by URL, title or alias..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-2 border-black bg-white pl-9 pr-3 py-2 text-sm font-bold text-black placeholder-zinc-400 outline-none transition-all focus:shadow-[4px_4px_0_0_#000] focus:translate-x-[-2px] focus:translate-y-[-2px]"
          />
        </div>

        {/* Tag Filters */}
        {allTags.length > 0 && (
          <div>
            <span className="block text-xs font-black uppercase text-black mb-2">
              Filter by Tag
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag("")}
                className={`border-2 border-black px-3 py-1 text-xs font-black uppercase transition-all cursor-pointer ${
                  !selectedTag
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-zinc-100"
                }`}
              >
                All Links
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`border-2 border-black px-3 py-1 text-xs font-black uppercase transition-all cursor-pointer ${
                    selectedTag === tag
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-zinc-100"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* URL List */}
      {filteredUrls.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-zinc-300">
          <p className="text-sm font-bold text-zinc-500 uppercase tracking-wider">
            No shortened links found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredUrls.map((url) => (
            <div
              key={url._id}
              className="border-2 border-black bg-white p-5 shadow-[4px_4px_0_0_#000] hover:shadow-[6px_6px_0_0_#000] hover:-translate-y-[2px] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-black text-black hover:underline break-all flex items-center gap-1.5"
                  >
                    {url.shortUrl}
                    <ExternalLink className="h-4 w-4 shrink-0 stroke-[2.5]" />
                  </a>
                </div>

                <p className="text-xs font-bold text-zinc-500 truncate break-all">
                  Original:{" "}
                  <a
                    href={url.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-black"
                  >
                    {url.originalUrl}
                  </a>
                </p>

                {url.tags && url.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {url.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-zinc-100 text-black text-[10px] font-black uppercase px-2 py-0.5 border border-black"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action and Stats Block */}
              <div className="flex flex-wrap md:flex-nowrap items-center gap-4 shrink-0">
                <div className="flex items-center gap-1.5 border-2 border-black bg-zinc-50 px-3 py-1.5">
                  <Eye className="h-4 w-4 text-black" />
                  <span className="text-xs font-black text-black uppercase">
                    {url.clicks} clicks
                  </span>
                </div>

                <div className="flex items-center gap-1.5 border-2 border-black bg-zinc-50 px-3 py-1.5">
                  <Calendar className="h-4 w-4 text-black" />
                  <span className="text-xs font-black text-black uppercase">
                    {formatDate(url.createdAt)}
                  </span>
                </div>

                <button
                  onClick={() => handleCopy(url._id, url.shortUrl)}
                  className={`border-2 border-black px-4 py-1.5 text-xs font-black uppercase transition-all shadow-[2px_2px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_0_#000] cursor-pointer w-28 text-center ${
                    copiedId === url._id
                      ? "bg-black text-white shadow-none"
                      : "bg-white text-black hover:bg-zinc-100"
                  }`}
                >
                  {copiedId === url._id ? "COPIED!" : "COPY LINK"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
