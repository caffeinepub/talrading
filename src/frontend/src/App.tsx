import {
  Award,
  BarChart3,
  ChevronRight,
  Facebook,
  Globe,
  Linkedin,
  Menu,
  Shield,
  TrendingDown,
  TrendingUp,
  Twitter,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Instrument } from "./backend.d";
import { useCompanyStats, useMarketData } from "./hooks/useQueries";

// ─── Sparkline SVG ───────────────────────────────────────────────────────────
const sparklines: Record<string, number[]> = {
  sp500: [42, 45, 43, 47, 50, 48, 52, 55, 53, 58, 56, 60],
  nasdaq: [55, 52, 58, 60, 57, 62, 65, 63, 67, 70, 68, 73],
  dow: [50, 48, 51, 53, 50, 52, 55, 53, 57, 54, 58, 56],
  ftse: [40, 42, 44, 41, 45, 47, 44, 48, 46, 50, 49, 52],
};

function Sparkline({
  data,
  color = "#C9A24A",
}: { data: number[]; color?: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120;
  const h = 40;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden="true"
    >
      <polyline
        points={pts}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = ["Markets", "Trading", "Portfolio", "Services", "About"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0.008_220/0.97)] backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/#markets"
          className="flex items-center gap-2.5"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-sm bg-gold flex items-center justify-center">
            <span className="font-serif font-bold text-[oklch(0.09_0.008_220)] text-sm">
              T
            </span>
          </div>
          <span className="font-serif font-semibold text-foreground text-lg tracking-wide">
            TalRading
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-ocid={`nav.${link.toLowerCase()}.link`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#about"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.portal.link"
          >
            Client Portal
          </a>
          <button
            type="button"
            className="px-4 py-2 bg-gold text-[oklch(0.09_0.008_220)] rounded font-semibold text-sm hover:bg-gold-highlight transition-colors"
            data-ocid="nav.open_account.button"
          >
            Open Account
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.menu.toggle"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-card border-b border-border px-6 pb-5 pt-3"
          >
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setMenuOpen(false)}
                    data-ocid={`nav.mobile.${link.toLowerCase()}.link`}
                  >
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="w-full mt-2 px-4 py-2.5 bg-gold text-[oklch(0.09_0.008_220)] rounded font-semibold text-sm"
                  data-ocid="nav.mobile.open_account.button"
                >
                  Open Account
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const miniDashboardItems = [
  {
    label: "S&P 500",
    value: "5,847.32",
    change: "+1.24%",
    key: "sp500",
    up: true,
  },
  {
    label: "NASDAQ",
    value: "18,421.95",
    change: "+0.87%",
    key: "nasdaq",
    up: true,
  },
  {
    label: "Dow Jones",
    value: "43,128.60",
    change: "+0.53%",
    key: "dow",
    up: true,
  },
  {
    label: "FTSE 100",
    value: "7,684.20",
    change: "-0.19%",
    key: "ftse",
    up: false,
  },
];

function Hero() {
  return (
    <section
      id="markets"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.09 0.008 220) 0%, oklch(0.11 0.012 230) 50%, oklch(0.09 0.008 215) 100%)",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.93 0.005 210) 1px, transparent 1px), linear-gradient(90deg, oklch(0.93 0.005 210) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Gold radial glow */}
      <div
        className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle, oklch(0.69 0.12 72) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Institutional-Grade Trading
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-foreground mb-6">
            Elevate Your
            <br />
            <span className="text-gold">Trading</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
            Access global markets with precision tools, real-time intelligence,
            and institutional-grade execution built for serious investors.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="px-6 py-3 bg-gold text-[oklch(0.09_0.008_220)] rounded font-semibold text-sm hover:bg-gold-highlight transition-colors shadow-gold"
              data-ocid="hero.start_trading.button"
            >
              Start Trading
            </button>
            <button
              type="button"
              className="px-6 py-3 border border-gold text-gold rounded font-semibold text-sm hover:bg-gold/10 transition-colors"
              data-ocid="hero.explore_markets.button"
            >
              Explore Markets
            </button>
          </div>
        </motion.div>

        {/* Right column — Market Dashboard card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="bg-card border border-border rounded-xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-foreground tracking-wide">
                Market Dashboard
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-market-green">
                <span className="w-1.5 h-1.5 rounded-full bg-market-green animate-pulse" />
                Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {miniDashboardItems.map((item) => (
                <div
                  key={item.key}
                  className="bg-[oklch(0.09_0.008_220)] rounded-lg p-3.5 border border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-muted-foreground">
                      {item.label}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${item.up ? "text-market-green" : "text-market-red"}`}
                    >
                      {item.change}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-foreground mb-2">
                    {item.value}
                  </div>
                  <Sparkline
                    data={sparklines[item.key]}
                    color={
                      item.up ? "oklch(0.72 0.18 155)" : "oklch(0.58 0.22 25)"
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Stats Bar ───────────────────────────────────────────────────────────────
function StatsBar() {
  const { data: stats } = useCompanyStats();

  const items = [
    {
      value: stats
        ? `${Number(stats.numberOfClients).toLocaleString()}+`
        : "50,000+",
      label: "Clients Served Worldwide",
    },
    {
      value: stats ? `${Number(stats.yearsOfExperience)} Years` : "18 Years",
      label: "Industry Experience",
    },
    {
      value: stats
        ? `$${(stats.assetsUnderManagement / 1e9).toFixed(1)}B`
        : "$12.4B",
      label: "Assets Under Management",
    },
  ];

  return (
    <section className="bg-card border-y border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-border">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center px-6 py-2"
          >
            <div className="font-serif text-3xl font-bold text-gold mb-1">
              {item.value}
            </div>
            <div className="text-sm text-muted-foreground">{item.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Solutions ───────────────────────────────────────────────────────────────
const solutions = [
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Advanced Trading",
    desc: "Professional-grade charting, technical analysis tools, and direct market access across 50+ exchanges worldwide.",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Portfolio Management",
    desc: "Holistic portfolio analytics, automated rebalancing, and risk-adjusted performance tracking in real time.",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Market Research",
    desc: "In-depth analyst reports, earnings forecasts, and macro-economic data curated by our research team.",
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: "Wealth Services",
    desc: "Personalized wealth management, estate planning, and bespoke investment strategies for high-net-worth clients.",
  },
];

function Solutions() {
  return (
    <section id="trading" className="py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Our Solutions
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-xl p-6 hover:border-gold/50 hover:-translate-y-1 transition-all duration-300"
              data-ocid={`solutions.item.${i + 1}`}
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-4 group-hover:bg-gold/20 transition-colors">
                {sol.icon}
              </div>
              <h3 className="font-semibold text-foreground text-base mb-2">
                {sol.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {sol.desc}
              </p>
              <button
                type="button"
                className="flex items-center gap-1 text-gold text-xs font-semibold hover:gap-2 transition-all"
                data-ocid={`solutions.learn_more.button.${i + 1}`}
              >
                Learn More <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Market Table ─────────────────────────────────────────────────────────────
function assignCategory(name: string, index: number): string {
  const n = name.toLowerCase();
  if (
    n.includes("usd") ||
    n.includes("eur") ||
    n.includes("gbp") ||
    n.includes("jpy") ||
    n.includes("forex") ||
    n.includes("/")
  )
    return "Forex";
  if (
    n.includes("gold") ||
    n.includes("silver") ||
    n.includes("oil") ||
    n.includes("crude") ||
    n.includes("copper") ||
    n.includes("wheat")
  )
    return "Commodities";
  if (index < 4) return "Indices";
  if (index < 8) return "Forex";
  return "Commodities";
}

const fallbackMarkets: Instrument[] = [
  {
    name: "S&P 500",
    currentPrice: 5847.32,
    changeValue: 71.2,
    changePercentage: 1.24,
  },
  {
    name: "NASDAQ",
    currentPrice: 18421.95,
    changeValue: 158.4,
    changePercentage: 0.87,
  },
  {
    name: "Dow Jones",
    currentPrice: 43128.6,
    changeValue: 228.7,
    changePercentage: 0.53,
  },
  {
    name: "FTSE 100",
    currentPrice: 7684.2,
    changeValue: -14.6,
    changePercentage: -0.19,
  },
  {
    name: "EUR/USD",
    currentPrice: 1.0842,
    changeValue: 0.0032,
    changePercentage: 0.3,
  },
  {
    name: "GBP/USD",
    currentPrice: 1.2653,
    changeValue: -0.0041,
    changePercentage: -0.32,
  },
  {
    name: "USD/JPY",
    currentPrice: 153.42,
    changeValue: 0.54,
    changePercentage: 0.35,
  },
  {
    name: "AUD/USD",
    currentPrice: 0.6498,
    changeValue: -0.0019,
    changePercentage: -0.29,
  },
  {
    name: "Gold",
    currentPrice: 2648.5,
    changeValue: 18.3,
    changePercentage: 0.7,
  },
  {
    name: "Crude Oil",
    currentPrice: 71.84,
    changeValue: -0.92,
    changePercentage: -1.27,
  },
  {
    name: "Silver",
    currentPrice: 30.12,
    changeValue: 0.47,
    changePercentage: 1.58,
  },
];

type GroupedInstruments = Record<string, Instrument[]>;

function CategoryRows({
  cat,
  instruments,
}: { cat: string; instruments: Instrument[] }) {
  return (
    <>
      <tr className="bg-[oklch(0.09_0.008_220/0.6)]">
        <td
          colSpan={4}
          className="px-5 py-2.5 text-[11px] font-bold text-gold tracking-widest uppercase"
        >
          {cat}
        </td>
      </tr>
      {instruments.map((inst, rowIdx) => {
        const up = inst.changeValue >= 0;
        return (
          <tr
            key={inst.name}
            className="border-t border-border/50 hover:bg-muted/30 transition-colors"
            data-ocid={`market.row.${rowIdx + 1}`}
          >
            <td className="px-5 py-3.5">
              <div className="flex items-center gap-2">
                {up ? (
                  <TrendingUp className="w-3.5 h-3.5 text-market-green flex-shrink-0" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-market-red flex-shrink-0" />
                )}
                <span className="text-sm font-medium text-foreground">
                  {inst.name}
                </span>
              </div>
            </td>
            <td className="px-5 py-3.5 text-sm text-foreground font-mono">
              {inst.currentPrice.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 4,
              })}
            </td>
            <td
              className={`px-5 py-3.5 text-sm font-mono ${up ? "text-market-green" : "text-market-red"}`}
            >
              {up ? "+" : ""}
              {inst.changeValue.toFixed(2)}
            </td>
            <td
              className={`px-5 py-3.5 text-sm font-mono text-right ${up ? "text-market-green" : "text-market-red"}`}
            >
              {up ? "+" : ""}
              {inst.changePercentage.toFixed(2)}%
            </td>
          </tr>
        );
      })}
    </>
  );
}

function MarketTable() {
  const { data: marketData, isLoading } = useMarketData();
  const instruments =
    marketData && marketData.length > 0 ? marketData : fallbackMarkets;

  const grouped = instruments.reduce<GroupedInstruments>((acc, inst, i) => {
    const cat = assignCategory(inst.name, i);
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(inst);
    return acc;
  }, {});

  const categories = ["Indices", "Forex", "Commodities"].filter(
    (c) => grouped[c],
  );

  return (
    <section id="portfolio" className="py-24 bg-card/30">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Live Data
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Real-Time Market Performance
          </h2>
        </motion.div>

        <div
          className="bg-card border border-border rounded-xl overflow-hidden"
          data-ocid="market.table"
        >
          {isLoading ? (
            <div
              className="flex items-center justify-center py-20 gap-3"
              data-ocid="market.loading_state"
            >
              <div className="w-5 h-5 rounded-full border-2 border-gold border-t-transparent animate-spin" />
              <span className="text-muted-foreground text-sm">
                Loading market data…
              </span>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {["Instrument", "Price", "Change", "Change %"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3.5 last:text-right"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <CategoryRows
                    key={cat}
                    cat={cat}
                    instruments={grouped[cat]}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Advantage ────────────────────────────────────────────────────────────────
const advantages = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Cutting-Edge Platform",
    desc: "Lightning-fast order execution with sub-millisecond latency, advanced charting, and AI-powered analytics for informed decisions.",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Dedicated Support",
    desc: "24/7 access to a team of financial experts and relationship managers available to guide your investment journey.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Institutional Liquidity",
    desc: "Deep liquidity pools and direct market access ensure best-price execution on every trade, any time of day.",
  },
];

function Advantage() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Why TalRading
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            The TalRading Advantage
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center text-gold mx-auto mb-5">
                {adv.icon}
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-3">
                {adv.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {adv.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const footerLinks = {
  Trading: ["Platforms", "Products", "Tools", "API Access"],
  Company: ["About Us", "Careers", "Press", "Blog"],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Risk Disclosure",
    "Compliance",
  ],
};

function Footer() {
  const year = new Date().getFullYear();
  const utm = `?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer id="about" className="bg-card border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 pt-14 pb-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-sm bg-gold flex items-center justify-center">
                <span className="font-serif font-bold text-[oklch(0.09_0.008_220)] text-sm">
                  T
                </span>
              </div>
              <span className="font-serif font-semibold text-foreground text-lg">
                TalRading
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Institutional-grade trading solutions for the modern investor.
              Precision. Integrity. Performance.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/50 transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/50 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/50 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <h4 className="text-xs font-bold text-foreground uppercase tracking-widest mb-4">
                {col}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${col.toLowerCase()}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
            <p className="text-sm text-muted-foreground">
              © {year}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-highlight transition-colors"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-xs text-muted-foreground/60">
              All rights reserved. TalRading Ltd.
            </p>
          </div>
          <p className="text-xs text-muted-foreground/50 leading-relaxed">
            <strong className="text-muted-foreground/70">
              Risk Disclaimer:
            </strong>{" "}
            Trading financial instruments involves substantial risk of loss and
            is not suitable for all investors. Past performance is not
            indicative of future results. The value of investments can go down
            as well as up. Please ensure you fully understand the risks involved
            before trading. TalRading does not provide investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Solutions />
        <MarketTable />
        <Advantage />
      </main>
      <Footer />
    </div>
  );
}
