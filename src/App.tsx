import { useState, useEffect, useRef } from "react";

// --- Types ---
interface Section {
  id: string;
  label: string;
}

interface MCPTool {
  name: string;
  author: string;
  stars: string;
  install: string;
  desc: string;
  features: string[];
  url: string;
  tag: string;
}

interface AIMusicTool {
  name: string;
  best: string;
  cost: string;
  tip: string;
}

interface Venue {
  name: string;
  type: string;
  note: string;
}

interface Artist {
  name: string;
  style: string;
  why: string;
}

interface ActionPhase {
  phase: string;
  color: string;
  items: string[];
}

interface ScheduleDay {
  day: string;
  activity: string;
  hours: string;
  icon: string;
}

// --- Data ---
const sections: Section[] = [
  { id: "hero", label: "Overview" },
  { id: "arsenal", label: "Your Gear" },
  { id: "mcp", label: "AI & MCPs" },
  { id: "production", label: "Production" },
  { id: "visuals", label: "Visuals" },
  { id: "scene", label: "Bangalore" },
  { id: "sound", label: "Your Sound" },
  { id: "plan", label: "Action Plan" },
];

const mcpTools: MCPTool[] = [
  {
    name: "AbletonMCP",
    author: "Siddharth Ahuja",
    stars: "48+",
    install: "uvx ableton-mcp",
    desc: "Two-way communication between Claude and Ableton Live. Create tracks, load instruments, generate MIDI clips, control playback \u2014 all via natural language.",
    features: ["Track manipulation", "MIDI clip generation", "Instrument/effect loading", "Session control"],
    url: "github.com/ahujasid/ableton-mcp",
    tag: "Most Popular",
  },
  {
    name: "Ableton MCP Extended",
    author: "uisato",
    stars: "New",
    install: "python server.py",
    desc: "Extended Ableton control with scene management, track grouping, and ElevenLabs integration for AI-generated spoken word over compositions.",
    features: ["Scene management", "Volume/Pan/Mute/Solo", "ElevenLabs voice overlay", "Track grouping"],
    url: "github.com/uisato/ableton-mcp-extended",
    tag: "Most Features",
  },
  {
    name: "Ableton Copilot",
    author: "xiaolaa2",
    stars: "729 downloads",
    install: "npx @xiaolaa2/ableton-copilot-mcp",
    desc: "Arrangement View focused \u2014 built by an actual producer who wanted AI to handle tedious operations like humanizing notes and merging clips.",
    features: ["Arrangement View ops", "MIDI editing", "Audio recording", "Song management"],
    url: "github.com/xiaolaa2/ableton-copilot-mcp",
    tag: "Producer-Built",
  },
  {
    name: "Rekordbox MCP",
    author: "Dave Henke",
    stars: "Open Source",
    install: "uv run rekordbox-mcp",
    desc: "Read-only access to your encrypted Rekordbox database via Claude. Search tracks by BPM, key, genre, rating. Analyze DJ session history and library stats.",
    features: ["Advanced track search", "Harmonic key filtering", "Session history", "Playlist management"],
    url: "github.com/davehenke/rekordbox-mcp",
    tag: "For DJs",
  },
];

const aiMusicTools: AIMusicTool[] = [
  { name: "Suno v4.5", best: "Complete songs, genre mashups, quick prototyping", cost: "Free: 50 credits/day \u00b7 Pro: $10/mo", tip: "Use the 'weirdness' slider for experimental sounds" },
  { name: "Udio", best: "Stem downloads, remixing, inpainting sections", cost: "Free: 10 daily credits \u00b7 Standard: $10/mo", tip: "Best for extracting individual stems to rebuild in Ableton" },
  { name: "AIVA", best: "Orchestral & cinematic compositions", cost: "Free tier \u00b7 Pro: full copyright ownership", tip: "Perfect for your Worakls-style orchestral elements" },
  { name: "ElevenLabs Music", best: "High-quality realistic vocals", cost: "Part of ElevenLabs plans", tip: "Can be combined with Ableton MCP Extended" },
  { name: "LALAL.AI", best: "High-quality stem separation", cost: "Free tier available", tip: "Use to isolate elements from reference tracks" },
];

const bangaloreVenues: Venue[] = [
  { name: "Loft 38", type: "Electronic", note: "Top electronic music venue in the city" },
  { name: "The Sugar Factory", type: "EDM/Club", note: "Regular DJ nights, good for networking" },
  { name: "Fandom", type: "Electronic/Variety", note: "Hosts diverse electronic music events" },
  { name: "The Humming Tree", type: "Live + DJ", note: "Mix of live music and DJ sets" },
  { name: "Social", type: "Themed Nights", note: "Indiranagar & Koramangala locations" },
  { name: "High Ultra Lounge", type: "EDM", note: "EDM-focused, mainstream crowd" },
  { name: "Sanctum Club", type: "Underground", note: "Underground/premium electronic events" },
];

const indianArtists: Artist[] = [
  { name: "Nucleya", style: "Folk + Bass EDM", why: "India's biggest electronic producer, mainstream bridge" },
  { name: "Bandish Projekt", style: "Tabla + Electronic", why: "Tabla player turned producer, diverse genres" },
  { name: "Karsh Kale", style: "Tabla + Ambient + Rock", why: "Global fusion pioneer, orchestral approach" },
  { name: "Hedrun", style: "Rajasthani Post-Rock + Electronica", why: "Cinematic + classical Indian in modern context" },
  { name: "Lifafa", style: "Psychedelic Electronic + Hindi Vocals", why: "Haunting vocals + electronic, emotionally deep" },
  { name: "SickFlip", style: "Afro-Indian + Bass", why: "Modern halftime with Indian folk elements" },
  { name: "Charanjit Singh", style: "Acid / Disco + Ragas", why: "1982 album literally predated acid house" },
];

const actionPlan: ActionPhase[] = [
  {
    phase: "This Month",
    color: "#ff3366",
    items: [
      "Set up Arturia MiniLab with Ableton Live Lite",
      "Install BlackHole for virtual audio routing",
      "Install AbletonMCP + Rekordbox MCP on Claude",
      "Download TouchDesigner (free non-commercial license)",
      "Create Suno account, experiment with Indian electronic prompts",
      "Block 4 hrs/week in calendar: 2 DJ practice + 2 production",
    ],
  },
  {
    phase: "Next 3 Months",
    color: "#ff6633",
    items: [
      "Complete Ableton fundamentals (Session View, MIDI, effects)",
      "Record first 3 DJ sets with basic TouchDesigner visuals",
      "Create DJ social media accounts (pick a name!)",
      "Post first set to YouTube + clips to Instagram Reels",
      "Attend 2-3 electronic events in Bangalore for networking",
    ],
  },
  {
    phase: "3\u20136 Months",
    color: "#ffaa00",
    items: [
      "Produce first original track in Ableton",
      "Develop signature TouchDesigner visual style",
      "Build up to 5+ YouTube videos",
      "Approach small Bangalore venues for warm-up slots",
      "Play first public set (house party or small bar)",
    ],
  },
  {
    phase: "6\u201312 Months",
    color: "#00ff88",
    items: [
      "Complete 4-6 original tracks for the album",
      "Establish regular YouTube upload schedule",
      "Play 3+ public gigs in Bangalore",
      "Mix and master the album",
      "Release on streaming platforms",
    ],
  },
];

const weeklySchedule: ScheduleDay[] = [
  { day: "Monday", activity: "Ableton learning / production", hours: "1.5 hrs", icon: "\ud83c\udfb9" },
  { day: "Wednesday", activity: "DJ practice + record clips", hours: "1.5 hrs", icon: "\ud83c\udfa7" },
  { day: "Saturday", activity: "Full set recording + TouchDesigner", hours: "2-3 hrs", icon: "\ud83c\udfac" },
  { day: "Sunday", activity: "Content editing + social posting", hours: "1 hr", icon: "\ud83d\udcf1" },
];

// --- Components ---

interface NavProps {
  active: string;
  onNav: (id: string) => void;
}

function Nav({ active, onNav }: NavProps) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(8,8,12,0.85)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      padding: "0 24px", height: 56, display: "flex", alignItems: "center", gap: 4,
      overflowX: "auto", WebkitOverflowScrolling: "touch",
    }}>
      <div style={{ display: "flex", gap: 2, minWidth: "max-content" }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => onNav(s.id)} style={{
            background: active === s.id ? "rgba(255,51,102,0.15)" : "transparent",
            color: active === s.id ? "#ff3366" : "rgba(255,255,255,0.5)",
            border: active === s.id ? "1px solid rgba(255,51,102,0.3)" : "1px solid transparent",
            padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 500,
            cursor: "pointer", transition: "all 0.3s", letterSpacing: "0.02em",
            fontFamily: "'Unbounded', sans-serif", whiteSpace: "nowrap",
          }}>
            {s.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  glow?: string | null;
}

function Card({ children, style = {}, glow }: CardProps) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16, padding: 28,
      boxShadow: glow ? `0 0 40px ${glow}15, inset 0 1px 0 rgba(255,255,255,0.05)` : "inset 0 1px 0 rgba(255,255,255,0.05)",
      transition: "all 0.3s",
      ...style,
    }}>
      {children}
    </div>
  );
}

interface TagProps {
  children: React.ReactNode;
  color?: string;
}

function Tag({ children, color = "#ff3366" }: TagProps) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 12,
      background: `${color}20`, color: color, fontSize: 11, fontWeight: 600,
      letterSpacing: "0.05em", textTransform: "uppercase",
      fontFamily: "'DM Mono', monospace",
    }}>
      {children}
    </span>
  );
}

interface SectionTitleProps {
  children: React.ReactNode;
  sub?: string;
}

function SectionTitle({ children, sub }: SectionTitleProps) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{
        fontSize: 36, fontWeight: 700, color: "#fff", margin: 0,
        fontFamily: "'Unbounded', sans-serif",
        letterSpacing: "-0.03em", lineHeight: 1.15,
      }}>
        {children}
      </h2>
      {sub && <p style={{
        fontSize: 16, color: "rgba(255,255,255,0.45)", marginTop: 10,
        fontFamily: "'Unbounded', sans-serif", lineHeight: 1.6, maxWidth: 600,
      }}>{sub}</p>}
    </div>
  );
}

interface MCPCardProps {
  tool: MCPTool;
}

function MCPCard({ tool }: MCPCardProps) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card glow={tool.tag === "Most Popular" ? "#ff3366" : null} style={{ cursor: "pointer" }}>
      <div onClick={() => setExpanded(!expanded)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
          <div>
            <Tag color={tool.tag === "Most Popular" ? "#ff3366" : tool.tag === "For DJs" ? "#00ff88" : "#ffaa00"}>{tool.tag}</Tag>
          </div>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>\u2b50 {tool.stars}</span>
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 600, color: "#fff", margin: "8px 0 4px", fontFamily: "'Unbounded', sans-serif" }}>{tool.name}</h3>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", margin: "0 0 12px", fontFamily: "'DM Mono', monospace" }}>by {tool.author}</p>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, margin: 0 }}>{tool.desc}</p>
      </div>
      {expanded && (
        <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {tool.features.map(f => (
              <span key={f} style={{
                padding: "4px 10px", borderRadius: 8, fontSize: 12,
                background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)",
                fontFamily: "'Unbounded', sans-serif",
              }}>{f}</span>
            ))}
          </div>
          <div style={{
            background: "rgba(0,0,0,0.3)", borderRadius: 10, padding: "12px 16px",
            fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#00ff88",
            overflowX: "auto",
          }}>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>$</span> {tool.install}
          </div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 10, fontFamily: "'DM Mono', monospace" }}>{tool.url}</p>
        </div>
      )}
      <div style={{ marginTop: 12, fontSize: 12, color: "rgba(255,255,255,0.25)", textAlign: "right" }}>
        {expanded ? "\u25b2 collapse" : "\u25bc tap to expand"}
      </div>
    </Card>
  );
}

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleCheck = (key: string) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const sectionStyle: React.CSSProperties = { maxWidth: 800, margin: "0 auto", padding: "100px 24px 60px" };

  return (
    <div ref={containerRef} style={{
      background: "#08080c", minHeight: "100vh", color: "#fff",
      fontFamily: "'Unbounded', -apple-system, sans-serif",
    }}>
      <Nav active={activeSection} onNav={scrollToSection} />

      {/* HERO */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-20%", right: "-10%", width: 600, height: 600,
          background: "radial-gradient(circle, rgba(255,51,102,0.08) 0%, transparent 70%)",
          borderRadius: "50%", filter: "blur(60px)",
        }} />
        <div style={{
          position: "absolute", bottom: "-10%", left: "-10%", width: 500, height: 500,
          background: "radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)",
          borderRadius: "50%", filter: "blur(60px)",
        }} />
        <div style={{ textAlign: "center", padding: "0 24px", position: "relative", zIndex: 1, animation: "fadeUp 1s ease" }}>
          <div style={{
            display: "inline-block", padding: "6px 16px", borderRadius: 20,
            background: "rgba(255,51,102,0.1)", border: "1px solid rgba(255,51,102,0.2)",
            fontSize: 13, color: "#ff3366", fontWeight: 500, marginBottom: 24,
            letterSpacing: "0.05em", fontFamily: "'DM Mono', monospace",
          }}>
            RESEARCH + PLAN \u00b7 FEB 2026
          </div>
          <h1 style={{
            fontSize: "clamp(40px, 8vw, 72px)", fontWeight: 700,
            fontFamily: "'Unbounded', sans-serif", letterSpacing: "-0.04em",
            lineHeight: 1.05, marginBottom: 20,
            background: "linear-gradient(135deg, #fff 0%, #ff3366 50%, #ffaa00 100%)",
            backgroundSize: "200% 200%", animation: "gradientShift 8s ease infinite",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            DJ Journey<br />Master Plan
          </h1>
          <p style={{
            fontSize: 18, color: "rgba(255,255,255,0.45)", maxWidth: 500, margin: "0 auto 40px",
            lineHeight: 1.7, fontFamily: "'Unbounded', sans-serif",
          }}>
            AI tools, production workflow, visual pipeline, Bangalore strategy \u2014 everything organized into one actionable plan.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {([
              { icon: "\ud83c\udf9b\ufe0f", label: "4 MCP Servers", sub: "Ableton + Rekordbox" },
              { icon: "\ud83c\udfb5", label: "5 AI Music Tools", sub: "Suno, Udio, AIVA..." },
              { icon: "\ud83c\udfa8", label: "TouchDesigner", sub: "Audio-reactive visuals" },
              { icon: "\ud83c\udfd9\ufe0f", label: "7 Bangalore Venues", sub: "Your gig targets" },
            ] as const).map(item => (
              <div key={item.label} style={{
                padding: "16px 20px", borderRadius: 14,
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                textAlign: "left", minWidth: 155,
              }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{item.label}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARSENAL */}
      <section id="arsenal" style={sectionStyle}>
        <SectionTitle sub="What you're working with right now.">Your Current Gear</SectionTitle>
        <div style={{ display: "grid", gap: 16 }}>
          {([
            { emoji: "\ud83c\udfa7", name: "Pioneer DDJ-200", role: "DJ Controller", status: "Active \u2014 your mixing practice hub" },
            { emoji: "\ud83c\udfb9", name: "Arturia MiniLab", role: "MIDI Controller", status: "Comes with Ableton Live Lite + Analog Lab (500+ presets)" },
            { emoji: "\ud83d\udda5\ufe0f", name: "Mac Mini M4 Pro", role: "Production Machine", status: "Solid for Ableton + TouchDesigner + OBS recording" },
            { emoji: "\ud83d\udcfd\ufe0f", name: "Projector (100\")", role: "Visual Display", status: "Can project TouchDesigner visuals during recording" },
            { emoji: "\ud83d\udcbf", name: "Rekordbox", role: "DJ Software", status: "Your library management + DDJ-200 interface" },
          ] as const).map(item => (
            <Card key={item.name}>
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ fontSize: 32, minWidth: 44 }}>{item.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: 17, fontWeight: 600, color: "#fff", fontFamily: "'Unbounded', sans-serif" }}>{item.name}</h3>
                    <Tag color="rgba(255,255,255,0.4)">{item.role}</Tag>
                  </div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginTop: 6, lineHeight: 1.5 }}>{item.status}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* MCP TOOLS */}
      <section id="mcp" style={sectionStyle}>
        <SectionTitle sub="These MCP servers let Claude directly control your music software. This is where your dev background gives you a massive edge.">AI & MCP Tools</SectionTitle>

        <h3 style={{ fontSize: 14, color: "#ff3366", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          MCP Servers \u2014 Wire to Claude Desktop / Code
        </h3>
        <div style={{ display: "grid", gap: 16, marginBottom: 50 }}>
          {mcpTools.map(tool => <MCPCard key={tool.name} tool={tool} />)}
        </div>

        <h3 style={{ fontSize: 14, color: "#ffaa00", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          AI Music Generation Tools
        </h3>
        <div style={{ display: "grid", gap: 12 }}>
          {aiMusicTools.map(t => (
            <Card key={t.name}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: "#fff", fontFamily: "'Unbounded', sans-serif" }}>{t.name}</h3>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>{t.cost}</span>
              </div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.5 }}>
                <strong style={{ color: "rgba(255,255,255,0.7)" }}>Best for:</strong> {t.best}
              </p>
              <p style={{ fontSize: 13, color: "#ffaa00", marginTop: 8, fontStyle: "italic" }}>\ud83d\udca1 {t.tip}</p>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: 24, borderColor: "rgba(0,255,136,0.15)" }} glow="#00ff88">
          <h3 style={{ fontSize: 16, fontWeight: 600, color: "#00ff88", marginBottom: 8, fontFamily: "'Unbounded', sans-serif" }}>
            \ud83c\udf10 aidjsets.com \u2014 AI Set Planning
          </h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
            Upload your Rekordbox playlists (TXT/M3U8) and get AI-generated set structures using Camelot wheel harmonic mixing, BPM progression, and energy flow analysis.
          </p>
        </Card>
      </section>

      {/* PRODUCTION */}
      <section id="production" style={sectionStyle}>
        <SectionTitle sub="The hybrid workflow: AI generates ideas \u2192 you rebuild with human touch in Ableton.">Music Production Path</SectionTitle>

        <h3 style={{ fontSize: 14, color: "#ff3366", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>
          The Hybrid Production Workflow
        </h3>
        <div style={{ display: "grid", gap: 2, marginBottom: 50 }}>
          {([
            { step: "01", title: "Ideate with AI", desc: "Use Suno/Udio \u2014 prompt: 'melodic techno, Indian classical violin, tabla, Worakls-style orchestral, 124 BPM, A minor'. Generate 10-20 variations.", color: "#ff3366" },
            { step: "02", title: "Extract stems", desc: "Use Udio's stem downloads or LALAL.AI to isolate melodies, rhythms, textures you like from AI outputs.", color: "#ff6633" },
            { step: "03", title: "Rebuild in Ableton", desc: "Import stems/MIDI into Ableton. Play your own melodies on MiniLab. Tweak with encoders. Add the human feel.", color: "#ffaa00" },
            { step: "04", title: "Add Indian elements", desc: "Record or source: tabla, bansuri, sitar phrases, tanpura drones. Layer with your electronic production.", color: "#00ff88" },
            { step: "05", title: "Polish with AI MCPs", desc: "Use AbletonMCP to have Claude suggest effect chains, generate MIDI variations, arrange sections.", color: "#00aaff" },
          ] as const).map(item => (
            <div key={item.step} style={{
              display: "flex", gap: 20, padding: "20px 0",
              borderBottom: "1px solid rgba(255,255,255,0.04)",
            }}>
              <div style={{
                fontSize: 32, fontWeight: 700, color: item.color, fontFamily: "'Unbounded', sans-serif",
                opacity: 0.6, minWidth: 50,
              }}>{item.step}</div>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 600, color: "#fff", marginBottom: 6 }}>{item.title}</h4>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: 14, color: "#ffaa00", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>
          Ableton Learning Phases
        </h3>
        <div style={{ display: "grid", gap: 16 }}>
          {([
            { months: "Month 1\u20132", title: "Foundations", items: ["Set up MiniLab \u2192 Ableton (Shift+Pad3 for DAW mode)", "Learn Session View vs Arrangement View", "MIDI vs Audio tracks", "Play with Analog Lab presets via MiniLab encoders", "Make one simple 4-bar loop"] },
            { months: "Month 3\u20134", title: "Production Basics", items: ["Drum programming (MiniLab pads for finger drumming)", "Basic synthesis (shape sounds with MiniLab knobs)", "Effects: EQ, compression, reverb, delay", "Install AbletonMCP \u2014 Claude assists with arrangement"] },
            { months: "Month 5\u20136", title: "Finding Your Sound", items: ["Incorporate Indian samples/instruments", "Study Worakls' arrangement: long builds, orchestral layers, emotional drops", "Create 2-3 complete tracks", "Learn basic mixing/mastering"] },
          ] as const).map(phase => (
            <Card key={phase.months}>
              <Tag>{phase.months}</Tag>
              <h4 style={{ fontSize: 18, fontWeight: 600, color: "#fff", margin: "12px 0 12px", fontFamily: "'Unbounded', sans-serif" }}>{phase.title}</h4>
              <div style={{ display: "grid", gap: 8 }}>
                {phase.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginTop: 3 }}>\u25b8</span>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* VISUALS */}
      <section id="visuals" style={sectionStyle}>
        <SectionTitle sub="TouchDesigner audio-reactive visuals for your DJ set recordings. This is what makes your YouTube content stand out.">Visual Pipeline</SectionTitle>

        <h3 style={{ fontSize: 14, color: "#ff3366", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Signal Flow \u2014 Your Recording Setup
        </h3>
        <Card glow="#ff3366" style={{ marginBottom: 40 }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 14, lineHeight: 2.2,
            color: "rgba(255,255,255,0.6)",
          }}>
            {([
              { label: "DDJ-200", desc: "DJ mix audio", color: "#ff3366" },
              { label: "Rekordbox", desc: "audio output", color: "#ff6633" },
              { label: "BlackHole", desc: "virtual audio cable (free, Mac)", color: "#ffaa00" },
              { label: "TouchDesigner", desc: "audio \u2192 visual generation", color: "#00ff88" },
              { label: "OBS Studio", desc: "captures audio + visual", color: "#00aaff" },
              { label: "Final Video", desc: "ready for YouTube", color: "#aa66ff" },
            ] as const).map((step) => (
              <div key={step.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{
                  display: "inline-block", width: 10, height: 10, borderRadius: "50%",
                  background: step.color, boxShadow: `0 0 12px ${step.color}60`,
                }} />
                <span style={{ color: step.color, fontWeight: 500 }}>{step.label}</span>
                <span style={{ color: "rgba(255,255,255,0.25)" }}>\u2192</span>
                <span>{step.desc}</span>
              </div>
            ))}
          </div>
        </Card>

        <h3 style={{ fontSize: 14, color: "#00ff88", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Getting Started with TouchDesigner
        </h3>
        <div style={{ display: "grid", gap: 12 }}>
          {([
            { title: "1. Install BlackHole", desc: "Free virtual audio cable for Mac. Create a Multi-Output Device in Audio MIDI Setup combining BlackHole + your speakers. This lets TouchDesigner 'hear' your DJ audio." },
            { title: "2. Audio Analysis", desc: "Drag the audioAnalysis component from Palette > Tools. It splits sound into: low, mid, high, kick, snare, rhythm \u2014 each becomes a data channel you can map to visuals." },
            { title: "3. Map to Visuals", desc: "Connect Audio Device In CHOP \u2192 Audio Spectrum CHOP \u2192 CHOP to TOP. Map audio data to geometry parameters: size, color, position, rotation, particle speed." },
            { title: "4. Record", desc: "Use OBS to capture TouchDesigner output window + audio. Or TD's built-in Movie File Out TOP for the visual layer, sync with audio in post." },
          ] as const).map(step => (
            <Card key={step.title}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: "#00ff88", marginBottom: 8 }}>{step.title}</h4>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{step.desc}</p>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: 24, borderColor: "rgba(255,170,0,0.15)" }} glow="#ffaa00">
          <h4 style={{ fontSize: 15, fontWeight: 600, color: "#ffaa00", marginBottom: 8 }}>\u26a1 Advanced: ComfyUI + TouchDesigner</h4>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
            Render AI-generated base visuals in ComfyUI (Stable Diffusion), then sync them to audio in TouchDesigner. Creates those trippy AI-art-meets-music visuals that perform incredibly well on YouTube.
          </p>
        </Card>

        <div style={{ marginTop: 24 }}>
          <h4 style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", fontWeight: 500, marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>LEARNING RESOURCES</h4>
          <div style={{ display: "grid", gap: 8 }}>
            {[
              "Interactive & Immersive HQ \u2014 Beginner audio reactive guide",
              "Ableton.com \u2014 'Visualizing Sound: Beginner's Guide to TD with Live'",
              "AllTouchDesigner.org \u2014 280+ audio-tagged tutorials",
              "Bileam Tschepe (YouTube) \u2014 Legendary audio-reactive TD tutorials",
            ].map(r => (
              <div key={r} style={{
                padding: "10px 14px", borderRadius: 10,
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                fontSize: 13, color: "rgba(255,255,255,0.4)",
              }}>
                \ud83d\udcda {r}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANGALORE */}
      <section id="scene" style={sectionStyle}>
        <SectionTitle sub="Your city has 273+ upcoming DJ events. Here's where to network, play, and get booked.">Bangalore DJ Scene</SectionTitle>

        <h3 style={{ fontSize: 14, color: "#ff3366", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Target Venues
        </h3>
        <div style={{ display: "grid", gap: 10, marginBottom: 40 }}>
          {bangaloreVenues.map(v => (
            <Card key={v.name}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 600, color: "#fff", fontFamily: "'Unbounded', sans-serif" }}>{v.name}</h4>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{v.note}</p>
                </div>
                <Tag color={v.type === "Underground" ? "#aa66ff" : v.type === "Electronic" ? "#ff3366" : "#ffaa00"}>{v.type}</Tag>
              </div>
            </Card>
          ))}
        </div>

        <h3 style={{ fontSize: 14, color: "#00ff88", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Path to Getting Booked
        </h3>
        <div style={{ display: "grid", gap: 2 }}>
          {([
            { phase: "Build Portfolio (Mo 1-3)", items: "Record 3-5 sets with visuals \u2192 YouTube + Instagram Reels clips" },
            { phase: "Build Presence (Mo 3-6)", items: "SoundCloud mixes, Mixcloud, YouTube, Instagram. Attend events. Network." },
            { phase: "Get Booked (Mo 6-12)", items: "Approach smaller venues first. Warm-up/opening slots. Open deck nights. DM local promoters." },
          ] as const).map(p => (
            <div key={p.phase} style={{ padding: "20px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: "#00ff88", marginBottom: 8 }}>{p.phase}</h4>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{p.items}</p>
            </div>
          ))}
        </div>

        <Card style={{ marginTop: 24, borderColor: "rgba(255,255,255,0.1)" }}>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>Event Discovery</h4>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.8 }}>
            <strong style={{ color: "#ff3366" }}>HighApe.com</strong> \u2014 273+ upcoming DJ events in Bangalore<br />
            <strong style={{ color: "#ffaa00" }}>SortMyScene.com</strong> \u2014 India's nightlife discovery platform<br />
            <strong style={{ color: "#00ff88" }}>Bandsintown</strong> \u2014 Concert/event listings<br />
            <strong style={{ color: "#aa66ff" }}>House of EDM</strong> \u2014 DJ courses in Bangalore with placement support
          </p>
        </Card>
      </section>

      {/* YOUR SOUND */}
      <section id="sound" style={sectionStyle}>
        <SectionTitle sub="Worakls meets Indian classical. This niche is genuinely unoccupied at the quality level you're aiming for.">Your Unique Sound</SectionTitle>

        <Card glow="#ff3366" style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>THE WHITE SPACE</div>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.8 }}>
            Worakls blends <strong style={{ color: "#ff3366" }}>Western classical</strong> (baroque, orchestral) with techno/deep house.
            Your version replaces Western classical with <strong style={{ color: "#ffaa00" }}>Indian classical</strong> \u2014 ragas, tabla rhythms, bansuri melodies, sitar phrases.
          </p>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginTop: 12 }}>
            Plenty of Indian producers do folk/bass/experimental electronic. Nobody is doing lush, orchestral, emotionally soaring melodic techno with Indian classical source material. That's your space.
          </p>
        </Card>

        <h3 style={{ fontSize: 14, color: "#ffaa00", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Artists to Study
        </h3>
        <div style={{ display: "grid", gap: 10 }}>
          {indianArtists.map(a => (
            <Card key={a.name}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, color: "#fff", fontFamily: "'Unbounded', sans-serif" }}>{a.name}</h4>
                <Tag color="#ffaa00">{a.style}</Tag>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>{a.why}</p>
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: 30, borderColor: "rgba(170,102,255,0.15)" }} glow="#aa66ff">
          <h4 style={{ fontSize: 15, fontWeight: 600, color: "#aa66ff", marginBottom: 10 }}>\ud83d\udcbf Album Concept</h4>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
            Structure like Worakls' "Orchestra" \u2014 each track named after something meaningful. Long-form compositions (5-8 min), heavy on melody and emotional arcs. Designed to work both as standalone listens and in a DJ set.
          </p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginTop: 10 }}>
            Possible concept: Each track based on a different raga or Indian musical concept, reinterpreted through melodic techno production.
          </p>
        </Card>
      </section>

      {/* ACTION PLAN */}
      <section id="plan" style={sectionStyle}>
        <SectionTitle sub="Interactive checklist. Tap items to track your progress.">Action Plan</SectionTitle>

        <div style={{ display: "grid", gap: 30, marginBottom: 50 }}>
          {actionPlan.map(phase => (
            <div key={phase.phase}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 4, height: 28, borderRadius: 2, background: phase.color }} />
                <h3 style={{ fontSize: 20, fontWeight: 600, color: phase.color, fontFamily: "'Unbounded', sans-serif" }}>{phase.phase}</h3>
              </div>
              <div style={{ display: "grid", gap: 6 }}>
                {phase.items.map((item, i) => {
                  const key = `${phase.phase}-${i}`;
                  const checked = checkedItems[key];
                  return (
                    <div key={key} onClick={() => toggleCheck(key)} style={{
                      display: "flex", gap: 12, alignItems: "center", padding: "12px 16px",
                      borderRadius: 12, cursor: "pointer", transition: "all 0.2s",
                      background: checked ? `${phase.color}08` : "rgba(255,255,255,0.02)",
                      border: `1px solid ${checked ? `${phase.color}30` : "rgba(255,255,255,0.05)"}`,
                    }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                        border: `2px solid ${checked ? phase.color : "rgba(255,255,255,0.15)"}`,
                        background: checked ? phase.color : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.2s",
                      }}>
                        {checked && <span style={{ color: "#000", fontSize: 13, fontWeight: 700 }}>\u2713</span>}
                      </div>
                      <span style={{
                        fontSize: 14, color: checked ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.6)",
                        textDecoration: checked ? "line-through" : "none", transition: "all 0.2s", lineHeight: 1.5,
                      }}>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: 14, color: "#00aaff", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20, fontFamily: "'DM Mono', monospace" }}>
          Weekly Schedule
        </h3>
        <div style={{ display: "grid", gap: 10, marginBottom: 50 }}>
          {weeklySchedule.map(s => (
            <Card key={s.day}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span style={{ fontSize: 28 }}>{s.icon}</span>
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>{s.day}</h4>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{s.activity}</p>
                  </div>
                </div>
                <span style={{
                  padding: "4px 12px", borderRadius: 8, fontSize: 13, fontWeight: 500,
                  background: "rgba(0,170,255,0.1)", color: "#00aaff",
                  fontFamily: "'DM Mono', monospace",
                }}>{s.hours}</span>
              </div>
            </Card>
          ))}
          <div style={{
            textAlign: "center", padding: 16, fontSize: 14,
            color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace",
          }}>
            Total: ~6-7 hrs/week \u00b7 Adjust based on Grazimo + agency workload
          </div>
        </div>

        <Card style={{ borderColor: "rgba(255,255,255,0.1)", textAlign: "center", padding: 40 }}>
          <p style={{
            fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.8,
            maxWidth: 500, margin: "0 auto", fontStyle: "italic",
          }}>
            The AI tools aren't replacing your creativity \u2014 they're removing friction so you can focus on the artistic vision.
          </p>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.2)", marginTop: 16, fontFamily: "'DM Mono', monospace" }}>
            Learn \u2192 Create \u2192 Record \u2192 Publish \u2192 Perform
          </p>
        </Card>
      </section>

      <div style={{ height: 80 }} />
    </div>
  );
}
