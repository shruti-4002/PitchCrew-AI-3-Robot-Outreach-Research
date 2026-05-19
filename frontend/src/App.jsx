import { useState, useEffect } from "react";
import {
  Sparkles,
  Globe,
  Users,
  Mail,
  Send,
  Copy,
  Check,
  ArrowRight,
  Download,
  History,
  MessageSquare,
  Briefcase,
  Rocket,
  ShieldQuestion,
  CheckCircle2,
  Home,
  Bot,
  CalendarClock,
  Lightbulb,
  Flag,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

const QUICK_COMPANIES = [
  { name: "Postman", url: "https://www.postman.com",  type: "API Software" },
  { name: "Razorpay", url: "https://razorpay.com", type: "Payments" },
  { name: "BrowserStack", url: "https://www.browserstack.com", type: "App Testing" },
  { name: "Linear", url: "https://linear.app", type: "Team Tools" },
];


function WalkingRobot({
  color = "cyan",
  status = "idle", // "idle" | "walking" | "done"
  label = "Bot",
  hasBaton = false,
}) {
  const palette = {
    cyan: {
      body: "#06b6d4",
      light: "#67e8f9",
      visor: "#083344",
      glow: "drop-shadow(0 0 14px rgba(34,211,238,0.65))",
    },
    amber: {
      body: "#f59e0b",
      light: "#fcd34d",
      visor: "#451a03",
      glow: "drop-shadow(0 0 14px rgba(251,191,36,0.65))",
    },
    emerald: {
      body: "#10b981",
      light: "#6ee7b7",
      visor: "#022c22",
      glow: "drop-shadow(0 0 14px rgba(52,211,153,0.65))",
    },
  }[color];

  const isWalking = status === "walking";

  return (
    <div className="flex flex-col items-center select-none">
      <div
        className={`relative w-24 h-24 flex items-center justify-center transition-transform duration-300 ${
          isWalking ? "bot-walking-body scale-110" : status === "done" ? "" : "bot-idle-body"
        }`}
        style={{ filter: isWalking ? palette.glow : "none" }}
      >
        <svg viewBox="0 0 100 105" className="w-24 h-24 overflow-visible">
          {/* Ground Shadow */}
          <ellipse
            cx="50"
            cy="97"
            rx={isWalking ? "18" : "22"}
            ry="4"
            fill="rgba(255,255,255,0.12)"
          />

          {/* Little Walking Legs */}
          <g className={isWalking ? "leg-left-walk" : ""}>
            <rect x="36" y="70" width="8" height="18" rx="4" fill={palette.light} />
            <rect x="31" y="84" width="15" height="7" rx="3.5" fill={palette.body} />
          </g>
          <g className={isWalking ? "leg-right-walk" : ""}>
            <rect x="56" y="70" width="8" height="18" rx="4" fill={palette.light} />
            <rect x="54" y="84" width="15" height="7" rx="3.5" fill={palette.body} />
          </g>

          {/* Antenna */}
          <line
            x1="50"
            y1="10"
            x2="50"
            y2="24"
            stroke={palette.light}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle
            cx="50"
            cy="8"
            r="6"
            fill={isWalking ? "#ffffff" : palette.body}
            className={isWalking ? "antenna-glow" : ""}
          />

          {/* Ears */}
          <rect x="14" y="38" width="7" height="16" rx="3.5" fill={palette.body} />
          <rect x="79" y="38" width="7" height="16" rx="3.5" fill={palette.body} />

          {/* Main Robot Body/Head */}
          <rect x="21" y="24" width="58" height="48" rx="16" fill={palette.body} />

          {/* Face Screen */}
          <rect x="28" y="32" width="44" height="28" rx="10" fill={palette.visor} />

          {/* Eyes */}
          {status === "done" ? (
            <>
              <path
                d="M35 46 L40 41 L45 46"
                stroke={palette.light}
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M55 46 L60 41 L65 46"
                stroke={palette.light}
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="40" cy="45" r="4.5" fill={palette.light} />
              <circle cx="60" cy="45" r="4.5" fill={palette.light} />
            </>
          )}

          {/* Happy Smile */}
          <path
            d="M43 53 Q50 58 57 53"
            stroke={palette.light}
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />

          {/* Left Arm */}
          <path
            d={isWalking ? "M21 56 Q8 48 13 38" : "M21 56 Q12 64 16 72"}
            stroke={palette.light}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Right Arm + Data Baton */}
          <path
            d={isWalking ? "M79 56 Q92 46 88 36" : "M79 56 Q88 64 84 72"}
            stroke={palette.light}
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          {hasBaton && (
            <g transform={isWalking ? "translate(82, 24)" : "translate(78, 62)"}>
              <rect
                x="0"
                y="0"
                width="14"
                height="16"
                rx="3"
                fill="#ffffff"
                stroke={palette.body}
                strokeWidth="2"
              />
              <line x1="3" y1="5" x2="11" y2="5" stroke={palette.body} strokeWidth="2" />
              <line x1="3" y1="10" x2="9" y2="10" stroke={palette.body} strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <span
        className={`mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wide ${
          isWalking
            ? "bg-white text-slate-950 shadow"
            : status === "done"
            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
            : "bg-slate-900/90 text-slate-300 border border-white/10"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("welcome");

  const [companyUrl, setCompanyUrl] = useState("https://www.postman.com");
  const [goalMode, setGoalMode] = useState("service");
  const [offer, setOffer] = useState(
    "I build custom AI assistants and automation tools that save teams hours of repetitive work every week."
  );

  const [loading, setLoading] = useState(false);
  // Relay Phases:
  // 0 = idle at starting spots
  // 1 = Bot 1 walking to Website & scanning
  // 2 = Bot 1 walking over to hand off data to Bot 2!
  // 3 = Bot 2 walking to Leaders Desk & searching
  // 4 = Bot 2 walking over to hand off data to Bot 3!
  // 5 = Bot 3 walking to Email Desk & writing
  // 6 = All finished!
  const [relayPhase, setRelayPhase] = useState(0);
  const [demoPhase, setDemoPhase] = useState(1); // Continuous mini-walk loop on Welcome page

  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pitchcrew_history") || "[]");
    } catch {
      return [];
    }
  });

  // Gentle demo walk loop on Welcome page so user sees robots walking right away!
  useEffect(() => {
    if (activePage !== "welcome") return;
    const interval = setInterval(() => {
      setDemoPhase((prev) => (prev >= 5 ? 1 : prev + 1));
    }, 1800);
    return () => clearInterval(interval);
  }, [activePage]);

  // Step-by-step relay walk timer while backend runs
  useEffect(() => {
    if (!loading) return;
    setRelayPhase(1);
    const t1 = setTimeout(() => setRelayPhase(2), 2000); // Bot 1 walks to Bot 2
    const t2 = setTimeout(() => setRelayPhase(3), 3400); // Bot 2 walks to search
    const t3 = setTimeout(() => setRelayPhase(4), 5600); // Bot 2 walks to Bot 3
    const t4 = setTimeout(() => setRelayPhase(5), 7000); // Bot 3 walks to write
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [loading]);

  const handleModeSwitch = (mode) => {
    setGoalMode(mode);
    if (mode === "job") {
      setOffer(
        "I am a Computer Science & AI Engineer experienced in Python, FastAPI, LangGraph, and RAG apps looking to contribute to your AI team."
      );
    } else {
      setOffer(
        "I build custom AI assistants and automation tools that save teams hours of repetitive work every week."
      );
    }
  };

  const handleStartCrew = async (e) => {
    if (e) e.preventDefault();
    if (!companyUrl.trim()) return;
    setLoading(true);
    setError("");
    setReport(null);
    setRelayPhase(1);

    try {
      const res = await fetch(`${API_BASE}/research`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_url: companyUrl,
          your_offer: offer,
          goal_mode: goalMode,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Something went wrong while running the robots.");
      }
      const data = await res.json();
      setRelayPhase(6);
      setReport(data);

      const updated = [
        { savedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), data },
        ...history.filter((h) => h.data.domain !== data.domain),
      ].slice(0, 5);
      setHistory(updated);
      localStorage.setItem("pitchcrew_history", JSON.stringify(updated));
    } catch (err) {
      setError(err.message);
      setRelayPhase(0);
    } finally {
      setLoading(false);
    }
  };

  const copyText = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  const downloadKit = () => {
    if (!report) return;
    const lines = [
      `PITCHCREW AI — OUTREACH KIT FOR ${report.company_name.toUpperCase()} (${report.domain})`,
      `====================================================================`,
      `What They Do: ${report.what_they_do}`,
      `\nWhat's New:\n${report.whats_new.map((x) => `- ${x}`).join("\n")}`,
      `\nHow You Can Help:\n${report.how_you_can_help.map((x) => `- ${x}`).join("\n")}`,
      `\n--- MESSAGES & FOLLOW-UPS ---`,
      ...report.messages.map(
        (m) =>
          `\nTo: ${m.recipient_name} (${m.recipient_role})\nSubject: ${m.email_subject}\n\nEmail:\n${m.email_body}\n\nLinkedIn Note:\n${m.linkedin_message}\n\nDay 4 Follow-Up:\n${m.followup_day4}\n\nDay 7 Follow-Up:\n${m.followup_day7}\n------------------------------------`
      ),
    ].join("\n");

    const blob = new Blob([lines], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.company_name.replace(/\s+/g, "_")}_Outreach_Kit.txt`;
    a.click();
  };

  // Compute physical horizontal X position (%) on the track for each robot!
  const getBotPositions = (phase) => {
    // Default home stations: Bot1=10%, Bot2=44%, Bot3=76%
    if (phase === 1) return { b1: "16%", b2: "46%", b3: "78%" }; // Bot 1 walks to Website station
    if (phase === 2) return { b1: "36%", b2: "46%", b3: "78%" }; // Bot 1 walks right up to Bot 2 to pass file!
    if (phase === 3) return { b1: "10%", b2: "52%", b3: "78%" }; // Bot 1 returns, Bot 2 walks to Search station
    if (phase === 4) return { b1: "10%", b2: "68%", b3: "78%" }; // Bot 2 walks right up to Bot 3 to pass file!
    if (phase === 5) return { b1: "10%", b2: "44%", b3: "84%" }; // Bot 2 returns, Bot 3 walks to Email Desk
    if (phase === 6) return { b1: "14%", b2: "46%", b3: "78%" }; // All celebrating
    return { b1: "10%", b2: "44%", b3: "76%" };
  };

  const pos = getBotPositions(relayPhase);
  const demoPos = getBotPositions(demoPhase);

  const relayMessage =
    relayPhase === 1
      ? " Reader Bot is walking to the website to read what the company does..."
      : relayPhase === 2
      ? " Reader Bot finished! Walking over to hand the notes to Finder Bot..."
      : relayPhase === 3
      ? " Finder Bot is walking to search for Founders, CTOs & Managers..."
      : relayPhase === 4
      ? " Finder Bot found the leaders! Walking over to pass the list to Writer Bot..."
      : relayPhase === 5
      ? " Writer Bot is walking to the desk to write custom emails & follow-ups..."
      : relayPhase === 6
      ? " Relay Complete! All 3 robots finished their jobs. Open the tabs above!"
      : " Ready! Click 'Send Robots' to watch the 3 robots walk and pass work to each other.";

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans relative overflow-x-hidden">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[130px]" />
      </div>

      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-30 bg-[#0B0F19]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActivePage("welcome")}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 via-teal-400 to-amber-300 flex items-center justify-center text-slate-950 font-black shadow-lg group-hover:scale-105 transition">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                PitchCrew <span className="text-cyan-400">AI</span>
              </span>
              <p className="text-[11px] text-slate-400 leading-none">
                3-Robot Client & Job Outreach Team
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-1.5 bg-white/[0.04] p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActivePage("welcome")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activePage === "welcome"
                  ? "bg-white text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Home className="w-3.5 h-3.5" /> Welcome
            </button>

            <button
              onClick={() => setActivePage("crew")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                activePage === "crew"
                  ? "bg-cyan-400 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Bot className="w-3.5 h-3.5" /> 1. AI Robot Crew
            </button>

            <button
              onClick={() => setActivePage("company")}
              disabled={!report}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                activePage === "company"
                  ? "bg-amber-400 text-slate-950 shadow cursor-pointer"
                  : report
                  ? "text-slate-300 hover:text-white cursor-pointer"
                  : "text-slate-600 cursor-not-allowed"
              }`}
            >
              <Users className="w-3.5 h-3.5" /> 2. Company & Leaders
              {report && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
            </button>

            <button
              onClick={() => setActivePage("messages")}
              disabled={!report}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                activePage === "messages"
                  ? "bg-emerald-400 text-slate-950 shadow cursor-pointer"
                  : report
                  ? "text-slate-300 hover:text-white cursor-pointer"
                  : "text-slate-600 cursor-not-allowed"
              }`}
            >
              <Mail className="w-3.5 h-3.5" /> 3. Emails & Follow-Ups
              {report && (
                <span className="px-1.5 py-0.2 rounded-full bg-slate-950/30 text-[10px]">
                  {report.messages?.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="relative max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* ==================== PAGE 0: WELCOME LANDING PAGE ==================== */}
        {activePage === "welcome" && (
          <div className="animate-panel space-y-10">
            <div className="text-center max-w-3xl mx-auto pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold mb-5">
                <Sparkles className="w-3.5 h-3.5" /> Watch 3 Little Robots Work Together
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                Stop Writing Boring Cold Emails.{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                  Let Our 3 Robots Do It.
                </span>
              </h1>

              <p className="text-base md:text-lg text-slate-300 mt-5 leading-relaxed">
                Paste any company website. Robot 1 walks to read their site, hands the notes to Robot 2 to find key leaders, and Robot 3 writes custom emails + follow-up messages for you.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setActivePage("crew")}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-base shadow-xl shadow-cyan-500/25 flex items-center gap-2 transition transform hover:scale-105 cursor-pointer"
                >
                  Meet the Robots & Start <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Live Walking Preview Track on Welcome Page */}
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto">
              <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                Live Preview: How They Walk & Pass Work to Each Other
              </p>

              <div className="relative h-44 bg-slate-950/80 rounded-2xl border border-white/10 overflow-hidden px-4">
                {/* Road / Track Line */}
                <div className="absolute bottom-7 left-6 right-6 h-1.5 bg-slate-800 rounded-full" />
                <div className="absolute bottom-7 left-6 right-6 border-b-2 border-dashed border-cyan-400/30" />

                {/* Moving Bot 1 */}
                <div
                  className="absolute bottom-5 transition-all duration-1000 ease-in-out"
                  style={{ left: demoPos.b1 }}
                >
                  <WalkingRobot
                    color="cyan"
                    status={demoPhase === 1 || demoPhase === 2 ? "walking" : "done"}
                    label="1. Reader"
                    hasBaton={demoPhase === 1 || demoPhase === 2}
                  />
                </div>

                {/* Moving Bot 2 */}
                <div
                  className="absolute bottom-5 transition-all duration-1000 ease-in-out"
                  style={{ left: demoPos.b2 }}
                >
                  <WalkingRobot
                    color="amber"
                    status={demoPhase === 3 || demoPhase === 4 ? "walking" : demoPhase > 4 ? "done" : "idle"}
                    label="2. Finder"
                    hasBaton={demoPhase === 3 || demoPhase === 4}
                  />
                </div>

                {/* Moving Bot 3 */}
                <div
                  className="absolute bottom-5 transition-all duration-1000 ease-in-out"
                  style={{ left: demoPos.b3 }}
                >
                  <WalkingRobot
                    color="emerald"
                    status={demoPhase === 5 ? "walking" : "idle"}
                    label="3. Writer"
                    hasBaton={demoPhase === 5}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 1: AI ROBOT CREW (WALKING RELAY STAGE) ==================== */}
        {activePage === "crew" && (
          <div className="animate-panel space-y-8">
            <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h2 className="text-2xl font-extrabold text-white">
                    Step 1: Tell the Robots Who to Research
                  </h2>
                  <p className="text-xs md:text-sm text-slate-400 mt-1">
                    Choose a company website and watch the 3 robots walk & pass work one by one!
                  </p>
                </div>

                <div className="flex gap-2 bg-slate-950 p-1.5 rounded-2xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("service")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      goalMode === "service"
                        ? "bg-cyan-400 text-slate-950"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Rocket className="w-3.5 h-3.5" /> Pitch My Service
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("job")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      goalMode === "job"
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5" /> Apply for Job / Internship
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 mr-1">
                  Try a sample company:
                </span>
                {QUICK_COMPANIES.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setCompanyUrl(c.url)}
                    className={`text-xs px-3.5 py-1.5 rounded-xl border font-semibold transition cursor-pointer ${
                      companyUrl === c.url
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                        : "bg-slate-900/70 border-white/10 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {c.emoji} {c.name}
                  </button>
                ))}
              </div>

              <form onSubmit={handleStartCrew} className="mt-5 grid md:grid-cols-12 gap-4">
                <div className="md:col-span-5">
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Company Website
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      value={companyUrl}
                      onChange={(e) => setCompanyUrl(e.target.value)}
                      placeholder="https://www.postman.com"
                      className="w-full bg-slate-950 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="md:col-span-5">
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    {goalMode === "service"
                      ? "What Service Are You Offering?"
                      : "Your Skills & Role You Want"}
                  </label>
                  <input
                    type="text"
                    value={offer}
                    onChange={(e) => setOffer(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition cursor-pointer"
                  >
                    {loading ? "Walking..." : "Send Robots"}
                  </button>
                </div>
              </form>

              {error && (
                <div className="mt-4 p-3.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-200 text-xs">
                  {error}
                </div>
              )}
            </div>

            {/* LIVE WALKING RELAY RUNWAY */}
            <div className="bg-slate-900/75 border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl">
              {/* Live Action Speech Bubble */}
              <div className="max-w-2xl mx-auto mb-6 bg-slate-950 border border-cyan-400/35 rounded-2xl px-5 py-3.5 text-center shadow-lg">
                <p className="text-xs md:text-sm font-bold text-cyan-200">{relayMessage}</p>
              </div>

              {/* Physical Walking Track */}
              <div className="relative h-56 bg-slate-950/90 rounded-3xl border border-white/10 overflow-hidden px-4">
                {/* Station Checkpoints on the Runway */}
                <div className="absolute top-3 left-[10%] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-400/20">
                   Site Desk
                </div>
                <div className="absolute top-3 left-[44%] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-400/20">
                   Leader Desk
                </div>
                <div className="absolute top-3 left-[76%] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/20 flex items-center gap-1">
                  <Flag className="w-3 h-3" /> Email Desk
                </div>

                {/* Runway Road */}
                <div className="absolute bottom-8 left-6 right-6 h-2 bg-slate-800 rounded-full" />
                <div className="absolute bottom-8 left-6 right-6 border-b-2 border-dashed border-white/20" />

                {/* Robot 1: Reader Bot */}
                <div
                  className="absolute bottom-6 transition-all duration-1000 ease-in-out"
                  style={{ left: pos.b1 }}
                >
                  <WalkingRobot
                    color="cyan"
                    status={
                      relayPhase === 1 || relayPhase === 2
                        ? "walking"
                        : relayPhase > 2
                        ? "done"
                        : "idle"
                    }
                    label="1. Reader Bot"
                    hasBaton={relayPhase === 1 || relayPhase === 2}
                  />
                </div>

                {/* Robot 2: Finder Bot */}
                <div
                  className="absolute bottom-6 transition-all duration-1000 ease-in-out"
                  style={{ left: pos.b2 }}
                >
                  <WalkingRobot
                    color="amber"
                    status={
                      relayPhase === 3 || relayPhase === 4
                        ? "walking"
                        : relayPhase > 4
                        ? "done"
                        : "idle"
                    }
                    label="2. Finder Bot"
                    hasBaton={relayPhase === 3 || relayPhase === 4}
                  />
                </div>

                {/* Robot 3: Writer Bot */}
                <div
                  className="absolute bottom-6 transition-all duration-1000 ease-in-out"
                  style={{ left: pos.b3 }}
                >
                  <WalkingRobot
                    color="emerald"
                    status={
                      relayPhase === 5
                        ? "walking"
                        : relayPhase === 6
                        ? "done"
                        : "idle"
                    }
                    label="3. Writer Bot"
                    hasBaton={relayPhase === 5 || relayPhase === 6}
                  />
                </div>
              </div>

              {/* Action Buttons Once Done */}
              {report && !loading && (
                <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => setActivePage("company")}
                    className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg transition cursor-pointer"
                  >
                    See Company & Leaders <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActivePage("messages")}
                    className="px-6 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg transition cursor-pointer"
                  >
                    See Emails & Follow-Ups <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Saved History */}
            {history.length > 0 && (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-cyan-400" /> Recent Companies:
                </span>
                <div className="flex flex-wrap gap-2">
                  {history.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setReport(item.data);
                        setRelayPhase(6);
                        setActivePage("company");
                      }}
                      className="text-xs px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
                    >
                      {item.data.company_name}{" "}
                      <span className="text-slate-500">({item.savedAt})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 2: COMPANY & LEADERS ==================== */}
        {activePage === "company" && report && (
          <div className="animate-panel space-y-6">
            <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Company Summary
                  </span>
                  <h2 className="text-3xl font-black text-white mt-1">
                    {report.company_name}{" "}
                    <span className="text-sm font-normal text-slate-400">({report.domain})</span>
                  </h2>
                  <p className="text-base text-cyan-300 font-semibold mt-1">{report.tagline}</p>
                </div>

                <button
                  onClick={() => setActivePage("messages")}
                  className="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs flex items-center gap-2 self-start cursor-pointer"
                >
                  Open Ready Messages <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-slate-950/70 border border-white/10">
                <h3 className="text-xs font-bold uppercase text-slate-400 mb-1">
                  What This Company Does
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">{report.what_they_do}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mt-5">
                <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-400/20">
                  <h3 className="text-sm font-extrabold text-cyan-300 flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4" /> What's New With Them
                  </h3>
                  <ul className="space-y-2 text-xs md:text-sm text-slate-200">
                    {report.whats_new?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-400/20">
                  <h3 className="text-sm font-extrabold text-amber-300 flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4" /> How You Can Help Them
                  </h3>
                  <ul className="space-y-2 text-xs md:text-sm text-slate-200">
                    {report.how_you_can_help?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" /> Key People to Contact
              </h3>
              <div className="grid md:grid-cols-3 gap-5">
                {report.people_to_contact?.map((person, idx) => (
                  <div
                    key={idx}
                    className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 space-y-3 hover:border-amber-400/50 transition"
                  >
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400/15 text-amber-300">
                      {person.team}
                    </span>
                    <div>
                      <h4 className="text-lg font-extrabold text-white">{person.name}</h4>
                      <p className="text-xs text-slate-400">{person.role}</p>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-white">Why message them:</strong> {person.why_contact}
                    </p>
                    <div className="p-3 rounded-2xl bg-slate-950 border border-white/10 text-xs text-cyan-200">
                      <strong>Best Icebreaker:</strong> "{person.icebreaker}"
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: MESSAGES, 7-DAY FOLLOW-UPS & REPLY HELPER ==================== */}
        {activePage === "messages" && report && (
          <div className="animate-panel space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white">
                  Ready-to-Send Messages & 7-Day Plan
                </h2>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Copy any message in 1 click or download the full pack for {report.company_name}.
                </p>
              </div>

              <button
                onClick={downloadKit}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/15 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" /> Download All (.txt)
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {report.messages?.map((msg, idx) => (
                <div
                  key={idx}
                  className="bg-white/[0.04] border border-white/10 rounded-3xl p-6 space-y-5"
                >
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-emerald-400">
                        Person #{idx + 1}
                      </span>
                      <h3 className="text-xl font-extrabold text-white">{msg.recipient_name}</h3>
                      <p className="text-xs text-slate-400">{msg.recipient_role}</p>
                    </div>

                    <a
                      href={`mailto:?subject=${encodeURIComponent(
                        msg.email_subject
                      )}&body=${encodeURIComponent(msg.email_body)}`}
                      className="px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" /> Open Email App
                    </a>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-slate-300">
                        Day 1 Email • Subject: <span className="text-white">{msg.email_subject}</span>
                      </span>
                      <button
                        onClick={() =>
                          copyText(
                            `mail-${idx}`,
                            `Subject: ${msg.email_subject}\n\n${msg.email_body}`
                          )
                        }
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === `mail-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === `mail-${idx}` ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <div className="bg-slate-950 border border-white/10 rounded-2xl p-4 text-xs md:text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                      {msg.email_body}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" /> Short LinkedIn Note
                      </span>
                      <button
                        onClick={() => copyText(`li-${idx}`, msg.linkedin_message)}
                        className="text-xs text-cyan-300 hover:text-cyan-200 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === `li-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === `li-${idx}` ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <div className="bg-cyan-950/30 border border-cyan-500/25 rounded-2xl p-3.5 text-xs text-cyan-100 leading-relaxed">
                      {msg.linkedin_message}
                    </div>
                  </div>

                  <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-4 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <CalendarClock className="w-4 h-4" /> Auto Follow-Up Plan (If No Reply)
                    </h4>

                    <div className="text-xs text-slate-300 border-l-2 border-amber-400 pl-3">
                      <p className="font-bold text-amber-200 mb-0.5">Day 4 — Friendly Reminder:</p>
                      <p>{msg.followup_day4}</p>
                    </div>

                    <div className="text-xs text-slate-300 border-l-2 border-emerald-400 pl-3">
                      <p className="font-bold text-emerald-200 mb-0.5">Day 7 — Final Short Note:</p>
                      <p>{msg.followup_day7}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {report.objection_handlers?.length > 0 && (
              <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-6">
                <h3 className="text-lg font-extrabold text-white mb-4 flex items-center gap-2">
                  <ShieldQuestion className="w-5 h-5 text-cyan-400" /> Smart Reply Helper (If They Push Back)
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {report.objection_handlers.map((obj, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-950 border border-white/10 space-y-2"
                    >
                      <p className="text-xs font-bold text-amber-300">
                        If they say: "{obj.if_they_say}"
                      </p>
                      <p className="text-xs md:text-sm text-slate-200">
                        <strong className="text-emerald-400">Your reply:</strong> {obj.smart_reply}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}