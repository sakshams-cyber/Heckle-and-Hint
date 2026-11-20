import React from "react";
import { useLang } from "@/lib/lang";
import { WifiOff } from "lucide-react";

export const ANSWER = [
  { color: "#E21B3C", shape: "triangle", key: "a" },
  { color: "#1368CE", shape: "diamond", key: "b" },
  { color: "#D89E00", shape: "circle", key: "c" },
  { color: "#26890C", shape: "square", key: "d" },
];

export const Btn = React.forwardRef(function Btn({ variant = "pink", size = "md", className = "", children, ...rest }, ref) {
  return (
    <button ref={ref} className={`hh-btn hh-${variant} hh-size-${size} ${className}`} {...rest}>
      {children}
    </button>
  );
});

export function Shape({ shape, size = 28, fill = "#fff", className = "" }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" className={className} aria-hidden="true">
      {shape === "triangle" && <polygon points="12,2 23,21 1,21" fill={fill} stroke="#000" strokeWidth="1.6" />}
      {shape === "diamond" && <polygon points="12,1 23,12 12,23 1,12" fill={fill} stroke="#000" strokeWidth="1.6" />}
      {shape === "circle" && <circle cx="12" cy="12" r="10.5" fill={fill} stroke="#000" strokeWidth="1.6" />}
      {shape === "square" && <rect x="2" y="2" width="20" height="20" fill={fill} stroke="#000" strokeWidth="1.6" />}
    </svg>
  );
}

export function LangToggle({ className = "", onChange }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`hh-lang ${className}`} data-testid="language-toggle" role="group" aria-label="Language">
      {["vi", "en"].map((l) => (
        <button
          key={l}
          type="button"
          data-testid={`language-toggle-${l}`}
          className={lang === l ? "on" : ""}
          aria-pressed={lang === l}
          onClick={() => { setLang(l); onChange && onChange(l); }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function ReconnectBadge({ show }) {
  const { t } = useLang();
  if (!show) return null;
  return (
    <div className="hh-reconnect" data-testid="reconnect-badge" role="status">
      <WifiOff size={14} /> {t("reconnecting")}
    </div>
  );
}

export function Wordmark({ size = "md", className = "" }) {
  return (
    <div className={`hh-wordmark hh-wm-${size} ${className}`} aria-label="Heckle & Hint">
      <span className="wm-a">HECKLE</span>
      <span className="wm-amp">&amp;</span>
      <span className="wm-b">HINT</span>
    </div>
  );
}

export function TimerBar({ fraction, frozen, className = "", testid = "countdown-bar" }) {
  const low = fraction < 0.25;
  return (
    <div className={`hh-timerbar ${className}`} data-testid={testid}>
      <div
        className={`fill ${low ? "low" : ""} ${frozen ? "frozen" : ""}`}
        style={{ transform: `scaleX(${Math.max(0, Math.min(1, fraction))})` }}
      />
    </div>
  );
}

export function teamLabel(team, t) {
  if (!team) return "";
  return team.name || t("team_n", { n: team.number });
}

export function Stamp({ children, color = "#FFE14D", className = "", rotate = -4 }) {
  return (
    <span className={`hh-stamp ${className}`} style={{ borderColor: color, color, transform: `rotate(${rotate}deg)` }}>
      {children}
    </span>
  );
}

export function Marquee({ items, testid = "ticker" }) {
  if (!items || !items.length) return null;
  const doubled = [...items, ...items];
  const dur = Math.max(20, items.join(" ").length * 0.22);
  return (
    <div className="hh-marquee" data-testid={testid}>
      <div className="track" style={{ animationDuration: `${dur}s` }}>
        {doubled.map((x, i) => (
          <span key={i} className="item">{x}<span className="sep">✶</span></span>
        ))}
      </div>
    </div>
  );
}

export function FullCenter({ children, className = "" }) {
  return <div className={`min-h-dvh flex flex-col items-center justify-center p-6 ${className}`}>{children}</div>;
}

export function LoadingStage() {
  const { t } = useLang();
  return (
    <FullCenter>
      <div className="hh-loader" aria-hidden="true"><span /><span /><span /></div>
      <p className="mt-6 hh-meta" data-testid="loading">{t("loading")}</p>
    </FullCenter>
  );
}

export function fmtSec(ms) {
  return Math.ceil(Math.max(0, ms) / 1000);
}

export function reducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
