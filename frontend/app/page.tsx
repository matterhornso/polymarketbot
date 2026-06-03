"use client";

import { useState } from "react";
import { ConnectKitButton } from "connectkit";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Market {
  id: number;
  question: string;
  image: string;
  category: string;
  yesPrice: number;       // 0-100
  volume: string;
  liquidity: string;
  endDate: string;
  trending?: boolean;
  isNew?: boolean;
  change24h?: number;     // percentage change in yes price
  commentCount?: number;
}

/* ------------------------------------------------------------------ */
/*  Sample markets (styled like Polymarket)                            */
/* ------------------------------------------------------------------ */

const SAMPLE_MARKETS: Market[] = [
  {
    id: 1,
    question: "Will Bitcoin reach $150K by end of 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/128px-Bitcoin.svg.png",
    category: "Crypto",
    yesPrice: 42,
    volume: "$18.2M",
    liquidity: "$2.4M",
    endDate: "Dec 31, 2026",
    trending: true,
    change24h: 5.2,
    commentCount: 842,
  },
  {
    id: 2,
    question: "Will the Fed cut rates in July 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Seal_of_the_United_States_Federal_Reserve_System.svg/128px-Seal_of_the_United_States_Federal_Reserve_System.svg.png",
    category: "Economics",
    yesPrice: 67,
    volume: "$9.8M",
    liquidity: "$1.1M",
    endDate: "Jul 31, 2026",
    change24h: -2.1,
    commentCount: 394,
  },
  {
    id: 3,
    question: "Will Ethereum ETF surpass $50B AUM in 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/128px-Ethereum-icon-purple.svg.png",
    category: "Crypto",
    yesPrice: 38,
    volume: "$6.4M",
    liquidity: "$890K",
    endDate: "Dec 31, 2026",
    trending: true,
    change24h: 8.7,
    commentCount: 256,
  },
  {
    id: 4,
    question: "Will AI pass the Putnam Math Exam by 2027?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/128px-ChatGPT_logo.svg.png",
    category: "AI & Tech",
    yesPrice: 73,
    volume: "$4.1M",
    liquidity: "$620K",
    endDate: "Mar 1, 2027",
    isNew: true,
    change24h: 12.3,
    commentCount: 189,
  },
  {
    id: 5,
    question: "US GDP growth above 3% in Q3 2026?",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Flag_of_the_United_States.svg/128px-Flag_of_the_United_States.svg.png",
    category: "Economics",
    yesPrice: 29,
    volume: "$3.7M",
    liquidity: "$510K",
    endDate: "Oct 30, 2026",
    change24h: -1.5,
    commentCount: 127,
  },
  {
    id: 6,
    question: "Will SpaceX Starship complete orbital flight by Aug 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/SpaceX-Logo.svg/128px-SpaceX-Logo.svg.png",
    category: "Science",
    yesPrice: 85,
    volume: "$7.2M",
    liquidity: "$960K",
    endDate: "Aug 31, 2026",
    trending: true,
    change24h: 3.4,
    commentCount: 531,
  },
  {
    id: 7,
    question: "Will Solana flip Ethereum in daily transactions?",
    image: "https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png",
    category: "Crypto",
    yesPrice: 54,
    volume: "$5.5M",
    liquidity: "$780K",
    endDate: "Dec 31, 2026",
    change24h: -4.8,
    commentCount: 412,
  },
  {
    id: 8,
    question: "Will Apple release a foldable iPhone in 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/128px-Apple_logo_black.svg.png",
    category: "AI & Tech",
    yesPrice: 18,
    volume: "$2.9M",
    liquidity: "$340K",
    endDate: "Dec 31, 2026",
    isNew: true,
    change24h: 1.1,
    commentCount: 98,
  },
  {
    id: 9,
    question: "Champions League 2026 winner: Real Madrid?",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/128px-Real_Madrid_CF.svg.png",
    category: "Sports",
    yesPrice: 31,
    volume: "$12.6M",
    liquidity: "$1.8M",
    endDate: "Jun 1, 2026",
    trending: true,
    change24h: 6.9,
    commentCount: 1203,
  },
  {
    id: 10,
    question: "Will OpenAI IPO in 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/128px-ChatGPT_logo.svg.png",
    category: "AI & Tech",
    yesPrice: 46,
    volume: "$8.3M",
    liquidity: "$1.2M",
    endDate: "Dec 31, 2026",
    change24h: -0.8,
    commentCount: 567,
  },
  {
    id: 11,
    question: "Global temperature anomaly above 1.5C in 2026?",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Twemoji_1f30d.svg/128px-Twemoji_1f30d.svg.png",
    category: "Science",
    yesPrice: 62,
    volume: "$1.8M",
    liquidity: "$290K",
    endDate: "Jan 15, 2027",
    change24h: 0.5,
    commentCount: 74,
  },
  {
    id: 12,
    question: "Will India win the ICC Champions Trophy 2026?",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/128px-Flag_of_India.svg.png",
    category: "Sports",
    yesPrice: 44,
    volume: "$3.2M",
    liquidity: "$450K",
    endDate: "Jul 20, 2026",
    isNew: true,
    change24h: 2.2,
    commentCount: 315,
  },
];

const CATEGORIES = ["All", "Crypto", "AI & Tech", "Economics", "Sports", "Science"];

/* ------------------------------------------------------------------ */
/*  Icons (inline SVG)                                                 */
/* ------------------------------------------------------------------ */

const TrendingIcon = () => (
  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const FireIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 23c-4.97 0-9-3.58-9-8 0-2.52 1.17-5.13 2.67-7.45.32-.5 1.08-.36 1.2.22.25 1.2.97 2.39 1.93 2.84.07-3.04 2.53-5.82 5.06-7.61.36-.26.87.02.84.45-.13 1.82.42 3.54 1.55 4.86 1.03-1.16 1.58-2.85 1.31-4.3-.07-.38.33-.65.65-.43C20.03 5.27 21 8.38 21 11c0 6.05-4.03 12-9 12z" />
  </svg>
);

const ChatIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-4 h-4 text-[var(--text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

const ChevronIcon = ({ up }: { up: boolean }) => (
  <svg className={`w-3 h-3 ${up ? "" : "rotate-180"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const BarChartIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="12" width="4" height="9" rx="1" /><rect x="10" y="7" width="4" height="14" rx="1" /><rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Components                                                         */
/* ------------------------------------------------------------------ */

function MarketCard({ market }: { market: Market }) {
  const [selectedSide, setSelectedSide] = useState<"yes" | "no" | null>(null);
  const noPrice = 100 - market.yesPrice;

  return (
    <div className="market-card bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-4 hover:border-[var(--border-hover)] cursor-pointer">
      {/* Header row */}
      <div className="flex gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-[var(--bg-primary)] border border-[var(--border)] flex items-center justify-center overflow-hidden flex-shrink-0">
          <img
            src={market.image}
            alt=""
            className="w-7 h-7 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold leading-snug line-clamp-2">{market.question}</h3>
        </div>
      </div>

      {/* Probability bar */}
      <div className="flex rounded-lg overflow-hidden h-8 mb-3 bg-[var(--bg-primary)]">
        <div
          className="prob-bar bg-[#238636]/80 flex items-center justify-center text-xs font-bold"
          style={{ width: `${market.yesPrice}%`, minWidth: market.yesPrice > 8 ? undefined : "32px" }}
        >
          {market.yesPrice > 12 && `${market.yesPrice}%`}
        </div>
        <div
          className="prob-bar bg-[#da3633]/60 flex items-center justify-center text-xs font-bold"
          style={{ width: `${noPrice}%`, minWidth: noPrice > 8 ? undefined : "32px" }}
        >
          {noPrice > 12 && `${noPrice}%`}
        </div>
      </div>

      {/* Buy buttons */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setSelectedSide(selectedSide === "yes" ? null : "yes")}
          className={`btn-trade flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${
            selectedSide === "yes"
              ? "bg-[#238636] border-[#238636] text-white"
              : "bg-[#238636]/10 border-[#238636]/30 text-[#3fb950] hover:bg-[#238636]/20"
          }`}
        >
          Yes {market.yesPrice}c
        </button>
        <button
          onClick={() => setSelectedSide(selectedSide === "no" ? null : "no")}
          className={`btn-trade flex-1 py-2 rounded-lg text-xs font-bold transition-all border ${
            selectedSide === "no"
              ? "bg-[#da3633] border-[#da3633] text-white"
              : "bg-[#da3633]/10 border-[#da3633]/30 text-[#f85149] hover:bg-[#da3633]/20"
          }`}
        >
          No {noPrice}c
        </button>
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <BarChartIcon />
            {market.volume} Vol.
          </span>
          {market.commentCount && (
            <span className="flex items-center gap-1">
              <ChatIcon />
              {market.commentCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {market.change24h !== undefined && (
            <span className={`flex items-center gap-0.5 font-medium ${
              market.change24h >= 0 ? "text-[var(--accent-green)]" : "text-[var(--accent-red)]"
            }`}>
              <ChevronIcon up={market.change24h >= 0} />
              {Math.abs(market.change24h)}%
            </span>
          )}
          {market.trending && (
            <span className="flex items-center gap-0.5 text-[var(--accent-orange)]">
              <FireIcon />
            </span>
          )}
          {market.isNew && (
            <span className="bg-[var(--accent-purple)]/20 text-[var(--accent-purple)] px-1.5 py-0.5 rounded text-[10px] font-bold">
              NEW
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function TopMovers() {
  const movers = SAMPLE_MARKETS
    .filter((m) => m.change24h !== undefined)
    .sort((a, b) => Math.abs(b.change24h!) - Math.abs(a.change24h!))
    .slice(0, 5);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 mb-6 scrollbar-hide">
      {movers.map((m) => (
        <div
          key={m.id}
          className="flex-shrink-0 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-4 py-3 min-w-[220px] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
        >
          <p className="text-xs text-[var(--text-secondary)] line-clamp-1 mb-1">{m.question}</p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">{m.yesPrice}c</span>
            <span className={`flex items-center gap-0.5 text-sm font-semibold ${
              m.change24h! >= 0 ? "text-[var(--accent-green)]" : "text-[var(--accent-red)]"
            }`}>
              <ChevronIcon up={m.change24h! >= 0} />
              {Math.abs(m.change24h!)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatsBar() {
  return (
    <div className="flex gap-6 mb-6 text-xs text-[var(--text-secondary)]">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[var(--accent-green)] animate-pulse" />
        <span>12 Active Markets</span>
      </div>
      <div>
        Total Volume: <span className="text-[var(--text-primary)] font-semibold">$83.7M</span>
      </div>
      <div>
        Total Liquidity: <span className="text-[var(--text-primary)] font-semibold">$10.3M</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"volume" | "newest" | "ending">("volume");

  const filtered = SAMPLE_MARKETS.filter((m) => {
    const matchesCategory = activeCategory === "All" || m.category === activeCategory;
    const matchesSearch = m.question.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    if (sortBy === "ending") return new Date(a.endDate).getTime() - new Date(b.endDate).getTime();
    // volume - parse and compare
    const volA = parseFloat(a.volume.replace(/[$M,K]/g, ""));
    const volB = parseFloat(b.volume.replace(/[$M,K]/g, ""));
    return volB - volA;
  });

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--accent-blue)] to-[var(--accent-purple)] flex items-center justify-center">
                <TrendingIcon />
              </div>
              <span className="font-bold text-lg tracking-tight">PolyBot</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden sm:block">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Search markets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:border-[var(--accent-blue)] transition-colors placeholder:text-[var(--text-muted)]"
              />
            </div>
            <ConnectKitButton />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Hero */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Markets</h1>
          <p className="text-sm text-[var(--text-secondary)]">Trade on the outcome of future events</p>
        </div>

        <StatsBar />

        {/* Top movers */}
        <div className="mb-2">
          <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Top Movers (24h)</h2>
          <TopMovers />
        </div>

        {/* Category tabs + sort */}
        <div className="flex items-center justify-between border-b border-[var(--border)] mb-5">
          <div className="flex gap-1 -mb-px">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "text-[var(--text-primary)] tab-active"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-1 text-xs">
            {(["volume", "newest", "ending"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`px-2.5 py-1 rounded-md capitalize transition-colors ${
                  sortBy === s
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {s === "ending" ? "Ending Soon" : s}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((market) => (
            <MarketCard key={market.id} market={market} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[var(--text-muted)]">
            <p className="text-lg mb-1">No markets found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>PolyBot - Prediction Markets</span>
          <span>Sample data for demonstration</span>
        </div>
      </footer>
    </div>
  );
}
