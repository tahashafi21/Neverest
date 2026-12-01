import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  ink: "#17233F",
  navy: "#243B73",
  blue: "#477BFF",
  violet: "#8B69F5",
  cyan: "#33C7C4",
  mint: "#A8E6CF",
  lime: "#C9EA62",
  orange: "#FF9A62",
  coral: "#FF6F79",
  pink: "#F39BC7",
  paper: "#FFF9EF",
  muted: "#6E7890",
  white: "#FFFFFF",
};

const scenes = [
  { from: 0, to: 201, bg: "#FFF7EC", accent: C.orange },
  { from: 201, to: 375, bg: "#F0F6FF", accent: C.blue },
  { from: 375, to: 522, bg: "#F8F2FF", accent: C.violet },
  { from: 522, to: 735, bg: "#F1FAF8", accent: C.cyan },
  { from: 735, to: 882, bg: "#F0FBFF", accent: C.blue },
  { from: 882, to: 1056, bg: "#F3FBF3", accent: C.lime },
  { from: 1056, to: 1149, bg: "#FFF4EC", accent: C.coral },
  { from: 1149, to: 1335, bg: "#F2F5FF", accent: C.violet },
  { from: 1335, to: 1416, bg: "#FFF7EC", accent: C.orange },
  { from: 1416, to: 1548, bg: "#F3F8FF", accent: C.blue },
  { from: 1548, to: 1650, bg: "#F5F2FF", accent: C.violet },
];

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const springConfig = { damping: 15, stiffness: 110, mass: 0.75 };

const Bubble: React.FC<{
  x: number; y: number; size: number; color: string; opacity?: number;
  rotate?: number; radius?: number | string; border?: string;
}> = ({ x, y, size, color, opacity = 1, rotate = 0, radius = "50%", border }) => (
  <div style={{
    position: "absolute", left: x, top: y, width: size, height: size,
    borderRadius: radius, background: color, opacity, border,
    transform: "rotate(" + rotate + "deg)", boxSizing: "border-box",
  }} />
);

const Kicker: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.blue }) => (
  <div style={{
    display: "inline-flex", alignItems: "center", gap: 12, padding: "11px 22px",
    borderRadius: 999, background: "rgba(255,255,255,.82)",
    boxShadow: "0 9px 28px rgba(37,56,107,.08)", color,
    fontSize: 20, fontWeight: 800, letterSpacing: 0,
  }}>
    <span style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
    {children}
  </div>
);

const Heading: React.FC<{
  kicker?: string; title: React.ReactNode; sub?: string; accent?: string;
  top?: number; size?: number;
}> = ({ kicker, title, sub, accent = C.ink, top = 220, size = 54 }) => (
  <div style={{
    position: "absolute", top, left: 34, right: 34,
    display: "flex", flexDirection: "column", alignItems: "center",
    textAlign: "center", direction: "rtl",
  }}>
    {kicker ? <Kicker color={accent}>{kicker}</Kicker> : null}
    <div style={{
      color: C.ink, fontSize: size, lineHeight: 1.48, fontWeight: 900,
      marginTop: kicker ? 22 : 0, maxWidth: 650,
      textShadow: "0 2px 0 rgba(255,255,255,.55)",
    }}>{title}</div>
    {sub ? <div style={{
      color: C.muted, fontSize: 24, lineHeight: 1.8, fontWeight: 600,
      marginTop: 10, maxWidth: 620,
    }}>{sub}</div> : null}
  </div>
);

const ClockFace: React.FC<{ size: number; accent: string; frame: number; handSpeed?: number }> = ({
  size, accent, frame, handSpeed = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 420 420">
    <circle cx="210" cy="210" r="190" fill="#FFFFFF" />
    <circle cx="210" cy="210" r="178" fill="none" stroke="#E9EEF8" strokeWidth="17" />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1="210" y1="48" x2="210" y2="65"
        transform={"rotate(" + (i * 30) + " 210 210)"} stroke="#B8C5DC"
        strokeWidth={i % 3 === 0 ? 8 : 4} strokeLinecap="round" />
    ))}
    <g transform={"rotate(" + (frame * handSpeed * 1.25) + " 210 210)"}>
      <path d="M210 210 L210 92" stroke={accent} strokeWidth="13" strokeLinecap="round" />
    </g>
    <g transform={"rotate(" + (frame * handSpeed * 0.22 + 35) + " 210 210)"}>
      <path d="M210 210 L290 210" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
    </g>
    <circle cx="210" cy="210" r="14" fill={C.ink} />
    <circle cx="210" cy="210" r="7" fill={C.white} />
  </svg>
);

const TimerRing: React.FC<{
  size: number; accent: string; frame: number; value: string; unit: string; label?: string;
}> = ({ size, accent, frame, value, unit, label }) => {
  const circumference = 2 * Math.PI * 166;
  const offset = circumference * 0.22;
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: "white",
      boxShadow: "0 28px 75px rgba(33,55,105,.13)",
      display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
    }}>
      <svg width={size} height={size} viewBox="0 0 360 360"
        style={{ position: "absolute", transform: "rotate(-90deg)" }}>
        <circle cx="180" cy="180" r="166" fill="none" stroke="#E8EDF7" strokeWidth="16" />
        <circle cx="180" cy="180" r="166" fill="none" stroke={accent} strokeWidth="16"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          transform={"rotate(" + (frame * 0.38) + " 180 180)"} />
      </svg>
      <div style={{ textAlign: "center", zIndex: 1, direction: "rtl" }}>
        {label ? <div style={{ fontSize: 19, color: accent, fontWeight: 900, marginBottom: 3 }}>{label}</div> : null}
        <div style={{ color: C.ink, fontSize: 82, lineHeight: 1.1, fontWeight: 950, fontVariantNumeric: "tabular-nums" }}>{value}</div>
        <div style={{ color: C.muted, fontSize: 25, fontWeight: 800 }}>{unit}</div>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ x: number; y: number; rotate: number; frame: number }> = ({ x, y, rotate, frame }) => (
  <div style={{
    position: "absolute", left: x, top: y, width: 190, height: 148,
    borderRadius: 26, background: "rgba(255,255,255,.96)",
    boxShadow: "0 20px 55px rgba(39,58,107,.12)", padding: 18,
    transform: "rotate(" + (rotate + Math.sin(frame / 16) * 2) + "deg)",
    boxSizing: "border-box",
  }}>
    <div style={{ width: 45, height: 7, borderRadius: 8, background: "#D8E1F2", marginBottom: 15 }} />
    {[0, 1, 2].map((n) => (
      <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
        <div style={{ width: 17, height: 17, border: "2px solid " + (n === 0 ? C.cyan : "#D4DDED"),
          borderRadius: 6, background: n === 0 ? C.cyan : "white", color: "white",
          fontSize: 13, lineHeight: "14px", textAlign: "center", fontWeight: 900 }}>
          {n === 0 ? "✓" : ""}
        </div>
        <div style={{ height: 7, width: 93 - n * 10, borderRadius: 8, background: "#D8E1F2" }} />
      </div>
    ))}
  </div>
);

const Notification: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{
    position: "absolute", right: 68, top: 720, width: 204, height: 68,
    borderRadius: 20, background: "#FFFFFF", boxShadow: "0 16px 35px rgba(39,58,107,.12)",
    display: "flex", alignItems: "center", gap: 12, padding: "0 17px",
    transform: "translateX(" + interpolate(frame % 90, [0, 24, 90], [70, 0, -70], clamp) + "px)",
  }}>
    <div style={{ width: 35, height: 35, borderRadius: 12, background: "#FFE1E2", display: "grid", placeItems: "center", color: C.coral, fontSize: 19 }}>●</div>
    <div style={{ flex: 1 }}>
      <div style={{ height: 7, width: 96, borderRadius: 8, background: "#CDD7E8" }} />
      <div style={{ height: 6, width: 63, borderRadius: 8, background: "#E5EAF3", marginTop: 8 }} />
    </div>
    <div style={{ position: "absolute", right: 7, top: 7, width: 30, height: 30, borderRadius: 50, background: C.coral, color: "white", fontWeight: 900, display: "grid", placeItems: "center", fontSize: 18 }}>×</div>
  </div>
);

export const PomodoroVideo: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneIndex = scenes.findIndex((s) => f >= s.from && f < s.to);
  const index = sceneIndex < 0 ? scenes.length - 1 : sceneIndex;
  const scene = scenes[index];
  const local = Math.max(0, f - scene.from);
  const duration = scene.to - scene.from;
  const enter = spring({ frame: local, fps, config: springConfig });
  const sceneOpacity = interpolate(local, [0, 8, duration - 8, duration], [0, 1, 1, 0], clamp);
  const lift = (1 - enter) * 42;
  const pulse = 1 + Math.sin(f / 11) * 0.035;
  const drift = Math.sin(f / 34) * 25;
  const bgStyle: React.CSSProperties = {
    background: scene.bg,
    backgroundImage:
      "radial-gradient(circle at 12% 18%, rgba(255,255,255,.9), transparent 28%)," +
      "radial-gradient(circle at 90% 78%, rgba(255,255,255,.75), transparent 30%)," +
      "radial-gradient(circle, rgba(91,115,169,.11) 1px, transparent 1.6px)",
    backgroundSize: "auto, auto, 30px 30px",
  };
  const topMark = (
    <div style={{ position: "absolute", top: 58, left: 48, display: "flex", alignItems: "center", gap: 9, opacity: 0.85 }}>
      <Img src={staticFile("neverest-logo.svg")} style={{ width: 68, height: 35, objectFit: "contain" }} />
      <span style={{ color: C.navy, fontSize: 15, fontWeight: 950, letterSpacing: 1.2 }}>NEVEREST</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ ...bgStyle, color: C.ink, fontFamily: "Vazirmatn, sans-serif", overflow: "hidden" }}>
      <Bubble x={-150} y={160 + drift} size={370} color={scene.accent} opacity={0.10} rotate={f * 0.22} radius="43%" />
      <Bubble x={515} y={-115 + drift * 0.5} size={330} color={C.cyan} opacity={0.12} rotate={-f * 0.18} radius="42%" />
      <Bubble x={490} y={965 - drift} size={330} color={C.orange} opacity={0.11} rotate={f * 0.16} radius="46%" />
      <div style={{
        position: "absolute", top: 300, right: -80, width: 260, height: 260,
        borderRadius: "50%", border: "2px solid rgba(93,117,166,.14)",
        transform: "rotate(" + (f * 0.12) + "deg) translateY(" + drift + "px)",
      }} />
      {topMark}

      <AbsoluteFill style={{ opacity: sceneOpacity, transform: "translateY(" + lift + "px) scale(" + (0.975 + enter * 0.025) + ")" }}>
        {index === 0 && <>
          <Heading kicker="یه سؤال آشنا" accent={C.orange} top={225} size={48}
            title={<>ساعت‌ها درس می‌خونی…<br />اما آخر روز چی؟</>} />
          <div style={{ position: "absolute", top: 620, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 410, height: 410, transform: "translateY(" + Math.sin(f / 13) * 10 + "px)" }}>
              <Bubble x={12} y={18} size={375} color="#FFE6D1" opacity={0.9} />
              <div style={{ position: "absolute", left: 0, top: 0, transform: "rotate(" + (-6 + Math.sin(f / 20) * 3) + "deg)" }}>
                <ClockFace size={400} accent={C.orange} frame={f} handSpeed={1.8} />
              </div>
              <div style={{ position: "absolute", right: -42, top: 25, width: 92, height: 92, borderRadius: 27,
                background: C.coral, color: "white", display: "grid", placeItems: "center", fontSize: 42, fontWeight: 900,
                transform: "rotate(" + (f * 0.45) + "deg)" }}>؟</div>
            </div>
          </div>
          <TaskCard x={48} y={830} rotate={-9} frame={f} />
          <TaskCard x={470} y={855} rotate={8} frame={f + 20} />
        </>}

        {index === 1 && <>
          <Heading kicker="یک نکته مهم" accent={C.blue} top={255} size={55}
            title={<>گاهی مشکل،<br /><span style={{ color: C.blue }}>کمبود زمان</span> نیست</>} />
          <div style={{ position: "absolute", top: 670, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
            <div style={{ width: 190, height: 170, borderRadius: 35, background: "#FFFFFF", boxShadow: "0 20px 60px rgba(41,68,124,.12)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(-6deg)" }}>
              <ClockFace size={112} accent={C.blue} frame={f} />
              <div style={{ fontSize: 18, fontWeight: 900, color: C.muted, marginTop: -4 }}>زمان</div>
            </div>
            <div style={{ fontSize: 54, color: C.coral, fontWeight: 900, transform: "scale(" + pulse + ")" }}>≠</div>
            <div style={{ width: 190, height: 170, borderRadius: 35, background: "linear-gradient(145deg,#FFFFFF,#E7F5FF)", boxShadow: "0 20px 60px rgba(41,68,124,.12)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: "rotate(5deg)" }}>
              <div style={{ width: 90, height: 66, borderRadius: 20, background: C.cyan, display: "grid", placeItems: "center", color: "white", fontSize: 44, fontWeight: 900 }}>✓</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.muted, marginTop: 12 }}>تمرکز</div>
            </div>
          </div>
          <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", color: C.muted, fontSize: 23, fontWeight: 650 }}>مهمه که چطور از زمانت استفاده می‌کنی</div>
        </>}

        {index === 2 && <>
          <Heading kicker="یک روش ساده برای تمرکز" accent={C.violet} top={235} size={58}
            title={<>تکنیک<br /><span style={{ color: C.violet }}>پومودورو</span></>} />
          <div style={{ position: "absolute", top: 625, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ position: "relative", width: 390, height: 390, borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 24px 70px rgba(59,49,116,.13)", display: "grid", placeItems: "center" }}>
              <svg width="365" height="365" viewBox="0 0 365 365" style={{ position: "absolute", transform: "rotate(-90deg)" }}>
                <circle cx="182.5" cy="182.5" r="158" fill="none" stroke="#ECE8F7" strokeWidth="26" />
                <circle cx="182.5" cy="182.5" r="158" fill="none" stroke={C.violet} strokeWidth="26" strokeDasharray="700 993" strokeLinecap="round"
                  transform={"rotate(" + (f * 0.45) + " 182.5 182.5)"} />
                <circle cx="182.5" cy="182.5" r="158" fill="none" stroke={C.cyan} strokeWidth="26" strokeDasharray="210 993" strokeDashoffset="-740" strokeLinecap="round"
                  transform={"rotate(" + (f * 0.45) + " 182.5 182.5)"} />
              </svg>
              <div style={{ textAlign: "center", zIndex: 1 }}>
                <div style={{ fontSize: 78, fontWeight: 950, color: C.ink, lineHeight: 1.1 }}>۲۵<span style={{ color: C.violet }}>+</span>۵</div>
                <div style={{ color: C.muted, fontWeight: 800, fontSize: 22 }}>تمرکز و استراحت</div>
              </div>
              <Bubble x={-20} y={20} size={48} color={C.orange} rotate={f * 2} />
              <Bubble x={350} y={290} size={30} color={C.lime} rotate={-f * 2} />
            </div>
          </div>
          <div style={{ position: "absolute", top: 1045, left: 0, right: 0, textAlign: "center", fontSize: 23, fontWeight: 800, color: C.violet }}>تمرکز کوتاه، استراحت منظم</div>
        </>}

        {index === 3 && <>
          <Heading kicker="مرحله اول" accent={C.cyan} top={220} size={48}
            title={<>یک کار مشخص انتخاب کن</>} sub="اعلان‌ها رو کنار بذار و فقط روی همون کار بمون" />
          <div style={{ position: "absolute", top: 620, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <TimerRing size={380} accent={C.cyan} frame={f} value="۲۵" unit="دقیقه" label="تمرکز عمیق" />
          </div>
          <TaskCard x={45} y={775} rotate={-8} frame={f + 10} />
          <div style={{ position: "absolute", left: 45, top: 965, width: 180, height: 60, borderRadius: 18, background: "#E0F7F1", color: "#168E87",
            display: "grid", placeItems: "center", fontSize: 20, fontWeight: 900, transform: "rotate(-5deg)" }}>فقط یک کار</div>
          <Notification frame={f} />
          <div style={{ position: "absolute", right: 54, top: 900, width: 160, height: 44, borderRadius: 25, background: "#FFFFFF", boxShadow: "0 12px 30px rgba(39,58,107,.1)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 9, color: C.muted, fontSize: 16, fontWeight: 800 }}>
            <span style={{ width: 12, height: 12, background: C.coral, borderRadius: "50%" }} /> حواس‌پرتی: خاموش
          </div>
        </>}

        {index === 4 && <>
          <Heading kicker="بعد از ۲۵ دقیقه" accent={C.blue} top={260} size={50}
            title={<>۵ دقیقه<br /><span style={{ color: C.blue }}>استراحت</span></>} />
          <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <TimerRing size={365} accent={C.blue} frame={f} value="۰۵" unit="دقیقه" label="مکث کوتاه" />
          </div>
          <Bubble x={78} y={890} size={70} color={C.lime} opacity={0.85} rotate={f * 0.8} radius="25%" />
          <Bubble x={545} y={870} size={58} color={C.coral} opacity={0.8} rotate={-f * 0.9} radius="25%" />
        </>}

        {index === 5 && <>
          <Heading kicker="استراحت یعنی بازیابی" accent={C.lime} top={235} size={48}
            title={<>از جات بلند شو،<br />کمی حرکت کن</>} sub="به ذهنت فرصت تازه شدن بده" />
          <div style={{ position: "absolute", top: 635, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <svg width="420" height="390" viewBox="0 0 420 390">
              <ellipse cx="210" cy="345" rx="150" ry="22" fill="#DFF2E6" />
              <g transform={"translate(" + (Math.sin(f / 12) * 12) + " 0) rotate(" + (Math.sin(f / 15) * 4) + " 210 200)"}>
                <circle cx="210" cy="74" r="42" fill="#FFC59F" />
                <path d="M177 125 Q210 105 243 125 L265 235 Q210 270 155 235 Z" fill={C.cyan} />
                <path d="M178 140 Q120 98 105 40" fill="none" stroke="#FFC59F" strokeWidth="22" strokeLinecap="round" />
                <path d="M242 140 Q305 100 315 43" fill="none" stroke="#FFC59F" strokeWidth="22" strokeLinecap="round" />
                <path d="M180 230 Q164 285 132 320" fill="none" stroke={C.navy} strokeWidth="24" strokeLinecap="round" />
                <path d="M240 230 Q260 286 295 318" fill="none" stroke={C.navy} strokeWidth="24" strokeLinecap="round" />
                <path d="M102 40 L88 22 M105 40 L127 25 M315 43 L298 22 M315 43 L338 25" stroke={C.orange} strokeWidth="10" strokeLinecap="round" />
              </g>
              <path d="M55 180 C20 155 20 110 53 89" fill="none" stroke={C.lime} strokeWidth="10" strokeLinecap="round" strokeDasharray="3 18" />
              <path d="M368 180 C402 155 401 110 368 89" fill="none" stroke={C.coral} strokeWidth="10" strokeLinecap="round" strokeDasharray="3 18" />
            </svg>
          </div>
          <div style={{ position: "absolute", top: 1020, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, alignItems: "center" }}>
            {[0, 1, 2, 3].map((n) => (
              <div key={n} style={{ width: 30, height: 50, borderRadius: "70% 70% 70% 15%", background: n % 2 ? C.cyan : C.lime,
                transform: "rotate(" + (n % 2 ? 35 : -35) + "deg) translateY(" + Math.sin(f / 8 + n) * 7 + "px)" }} />
            ))}
          </div>
        </>}

        {index === 6 && <>
          <Heading kicker="تکرار چرخه" accent={C.coral} top={255} size={57}
            title={<>۴ بار تکرار کن</>} sub="هر چرخه: تمرکز، بعد استراحت" />
          <div style={{ position: "absolute", top: 680, left: 30, right: 30, display: "flex", justifyContent: "center", gap: 13, alignItems: "center" }}>
            {[0, 1, 2, 3].map((n) => {
              const pop = spring({ frame: local - n * 9, fps, config: { damping: 10, stiffness: 130 } });
              return (
                <div key={n} style={{
                  width: 145, height: 190, borderRadius: 28, background: "white",
                  boxShadow: "0 17px 45px rgba(37,56,107,.12)", display: "flex",
                  flexDirection: "column", alignItems: "center", justifyContent: "center",
                  transform: "translateY(" + ((n % 2 ? 18 : -10) + (1 - pop) * 65) + "px) rotate(" + (n % 2 ? 4 : -4) + "deg) scale(" + (0.9 + pop * 0.1) + ")",
                  opacity: pop,
                }}>
                  <div style={{ width: 76, height: 76, borderRadius: 50, background: [C.blue, C.cyan, C.orange, C.violet][n],
                    display: "grid", placeItems: "center", color: "white", fontSize: 39, fontWeight: 950 }}>{n + 1}</div>
                  <div style={{ color: C.muted, fontSize: 18, fontWeight: 850, marginTop: 14 }}>چرخه</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <div style={{ width: 22, height: 7, borderRadius: 5, background: C.blue }} />
                    <div style={{ width: 15, height: 7, borderRadius: 5, background: C.cyan }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", top: 925, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
            {[0, 1, 2, 3].map((n) => <div key={n} style={{ width: 12, height: 12, borderRadius: "50%", background: [C.blue, C.cyan, C.orange, C.violet][n], transform: "scale(" + (1 + Math.sin(f / 8 + n) * .2) + ")" }} />)}
          </div>
        </>}

        {index === 7 && <>
          <Heading kicker="بعد از چرخه چهارم" accent={C.violet} top={245} size={48}
            title={<>استراحت طولانی‌تر</>} sub="به خودت فرصت تازه شدن بده" />
          <div style={{ position: "absolute", top: 650, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ position: "relative", width: 480, height: 300, borderRadius: 48, background: "white",
              boxShadow: "0 25px 65px rgba(41,54,104,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 88, fontWeight: 950, color: C.violet, letterSpacing: -3 }}>۱۵–۳۰</div>
              <div style={{ position: "absolute", bottom: 45, color: C.muted, fontSize: 25, fontWeight: 850 }}>دقیقه</div>
              <Bubble x={-26} y={-35} size={95} color={C.lime} rotate={f * .6} radius="28%" />
              <Bubble x={408} y={228} size={75} color={C.coral} rotate={-f * .7} radius="28%" />
            </div>
          </div>
          <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
            {[0, 1, 2].map((n) => <div key={n} style={{ width: 48, height: 48, borderRadius: "50%", background: [C.mint, C.cyan, C.violet][n],
              transform: "translateY(" + Math.sin(f / 12 + n) * 12 + "px) scale(" + (1 + Math.sin(f / 15 + n) * .08) + ")" }} />)}
          </div>
        </>}

        {index === 8 && <>
          <Heading kicker="یادت باشه" accent={C.orange} top={315} size={52}
            title={<>قرار نیست<br />یک‌شبه تغییر کنی</>} />
          <div style={{ position: "absolute", top: 700, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 400, height: 210 }}>
              <div style={{ position: "absolute", left: 30, right: 30, top: 100, height: 12, borderRadius: 20, background: "#E9E0D9" }} />
              <div style={{ position: "absolute", left: 60, top: 65, width: 80, height: 80, borderRadius: 24, background: C.orange, transform: "rotate(8deg) translateY(" + Math.sin(f / 8) * 8 + "px)" }} />
              <div style={{ position: "absolute", left: 160, top: 38, width: 80, height: 107, borderRadius: 24, background: C.cyan, transform: "rotate(-5deg)" }} />
              <div style={{ position: "absolute", left: 260, top: 10, width: 80, height: 135, borderRadius: 24, background: C.violet, transform: "rotate(6deg)" }} />
            </div>
          </div>
        </>}

        {index === 9 && <>
          <Heading kicker="قدم‌های کوچک، نتیجه‌های بزرگ" accent={C.blue} top={255} size={53}
            title={<>هر روز،<br /><span style={{ color: C.blue }}>یک قدم بهتر</span></>} />
          <div style={{ position: "absolute", top: 695, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", height: 300, gap: 10 }}>
            {[0, 1, 2, 3, 4].map((n) => {
              const h = 70 + n * 37;
              return <div key={n} style={{
                width: 92, height: h, borderRadius: "22px 22px 8px 8px",
                background: [C.cyan, C.lime, C.orange, C.violet, C.blue][n],
                boxShadow: "0 18px 34px rgba(37,56,107,.12)",
                transform: "translateY(" + (Math.sin(f / 10 + n) * 5 - (n * 2)) + "px)",
              }} />;
            })}
            <div style={{ position: "absolute", right: 130, top: 22, fontSize: 76, color: C.blue, fontWeight: 900,
              transform: "translateY(" + Math.sin(f / 9) * 9 + "px) rotate(-8deg)" }}>↗</div>
          </div>
        </>}

        {index === 10 && <>
          <div style={{ position: "absolute", top: 270, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ position: "relative", width: 520, height: 280, display: "grid", placeItems: "center" }}>
              <Bubble x={40} y={20} size={105} color={C.lime} opacity={0.85} rotate={f * .4} radius="28%" />
              <Bubble x={375} y={145} size={90} color={C.cyan} opacity={0.8} rotate={-f * .5} radius="30%" />
              <Img src={staticFile("neverest-logo.svg")} style={{
                position: "relative", width: 440, height: 230, objectFit: "contain",
                filter: "drop-shadow(0 18px 28px rgba(32,45,95,.12))",
                transform: "scale(" + (0.92 + enter * .08 + Math.sin(f / 12) * .008) + ")",
              }} />
            </div>
          </div>
          <div style={{ position: "absolute", top: 635, left: 0, right: 0, textAlign: "center", direction: "rtl" }}>
            <div style={{ fontSize: 62, color: C.ink, fontWeight: 950, lineHeight: 1.4 }}>نِوِرِست</div>
            <div style={{ fontSize: 29, color: C.violet, fontWeight: 850, marginTop: 7 }}>هر روز، یک قدم جلوتر</div>
          </div>
          <div style={{ position: "absolute", top: 850, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 17 }}>
            {[C.orange, C.cyan, C.lime, C.violet, C.blue].map((color, n) => (
              <div key={n} style={{ width: 17, height: 17, borderRadius: "50%", background: color,
                transform: "translateY(" + Math.sin(f / 8 + n) * 13 + "px) scale(" + (1 + Math.sin(f / 11 + n) * .12) + ")" }} />
            ))}
          </div>
        </>}
      </AbsoluteFill>

      <div style={{ position: "absolute", left: 48, right: 48, bottom: 116, height: 7, background: "rgba(66,87,134,.12)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ width: (f / 1649 * 100) + "%", height: "100%", borderRadius: 99,
          background: "linear-gradient(90deg," + C.blue + "," + C.cyan + "," + C.violet + ")" }} />
      </div>
      <div style={{ position: "absolute", bottom: 65, left: 50, color: "rgba(36,59,115,.56)", fontSize: 15, fontWeight: 900, letterSpacing: 1 }}>NEVEREST • LEARN BETTER</div>
      <div style={{ position: "absolute", bottom: 65, right: 50, color: "rgba(36,59,115,.56)", fontSize: 15, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
        ۰{Math.floor(f / fps / 60)}:{String(Math.floor(f / fps % 60)).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
};
