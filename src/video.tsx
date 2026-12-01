import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const C = { bg: "#101827", panel: "#172438", blue: "#4D8DFF", yellow: "#FFD45A", white: "#F7F9FC", muted: "#AAB7CA", green: "#55D6A4" };
const fa = { fontFamily: "Tahoma, Arial, sans-serif" } as const;

const scenes = [
  { start: 0, end: 240, title: "چرا ساعت‌ها درس می‌خونی، اما نتیجه نمی‌گیری؟", sub: "شاید وقتشه روش مطالعه‌ات رو تغییر بدی", tag: "تمرکزت رو پس بگیر" },
  { start: 240, end: 540, title: "تکنیک پومودورو", sub: "یک روش ساده برای مدیریت زمان و افزایش تمرکز", tag: "کار عمیق، استراحت کوتاه" },
  { start: 540, end: 1050, title: "۲۵ دقیقه تمرکز", sub: "یک کار مشخص انتخاب کن؛ گوشی و حواس‌پرتی‌ها رو کنار بذار", tag: "فقط یک کار، با تمام توجه" },
  { start: 1050, end: 1350, title: "۵ دقیقه استراحت", sub: "کمی قدم بزن، آب بخور و به ذهنت فرصت بازیابی بده", tag: "استراحت کوتاه و واقعی" },
  { start: 1350, end: 1650, title: "چهار دور تکرار کن", sub: "بعد از دور چهارم، ۱۵ تا ۳۰ دقیقه استراحت طولانی داشته باش", tag: "۲۵ + ۵ | چهار بار" },
  { start: 1650, end: 1800, title: "هوشمندانه‌تر درس بخون", sub: "نورست؛ یک قدم بهتر به سمت یادگیری", tag: "NEVEREST" }
];

export const PomodoroVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = scenes.find(s => frame >= s.start && frame < s.end) ?? scenes[scenes.length - 1];
  const local = frame - scene.start;
  const enter = interpolate(local, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const fade = interpolate(frame, [scene.end - 12, scene.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const seconds = Math.max(0, Math.ceil((scene.end - frame) / fps));
  const isFocus = frame >= 540 && frame < 1050;
  const isBreak = frame >= 1050 && frame < 1350;
  const accent = isBreak ? C.green : C.yellow;
  return <AbsoluteFill style={{ background: C.bg, color: C.white, ...fa, direction: "rtl", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 0.18, backgroundImage: "radial-gradient(circle at 15% 20%, #4D8DFF 0, transparent 28%), radial-gradient(circle at 85% 80%, #FFD45A 0, transparent 24%)" }} />
    <div style={{ position: "absolute", top: 54, right: 80, fontSize: 28, fontWeight: 800, letterSpacing: 2, color: C.white }}>NEVEREST <span style={{ color: C.yellow }}>●</span></div>
    <div style={{ position: "absolute", top: 60, left: 80, fontSize: 22, color: C.muted }}>یادگیری هوشمندانه</div>
    <div style={{ width: 1400, textAlign: "center", transform: `translateY(${(1-enter)*35}px) scale(${0.97+enter*0.03})`, opacity: enter*fade }}>
      <div style={{ display: "inline-block", padding: "14px 32px", borderRadius: 40, background: "#243653", color: accent, fontSize: 28, fontWeight: 700, marginBottom: 42 }}>{scene.tag}</div>
      <div style={{ fontSize: frame >= 1650 ? 76 : 88, fontWeight: 900, lineHeight: 1.45, marginBottom: 28 }}>{scene.title}</div>
      <div style={{ fontSize: 38, color: C.muted, lineHeight: 1.8 }}>{scene.sub}</div>
    </div>
    {(isFocus || isBreak) && <div style={{ position: "absolute", bottom: 115, display: "flex", alignItems: "center", gap: 30, background: C.panel, padding: "24px 44px", borderRadius: 28, border: `2px solid ${accent}` }}>
      <div style={{ fontSize: 28, color: accent, fontWeight: 700 }}>{isFocus ? "زمان تمرکز" : "زمان استراحت"}</div>
      <div style={{ fontSize: 58, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{isFocus ? "25:00" : "05:00"}</div>
      <div style={{ width: 230, height: 12, borderRadius: 20, background: "#33445C", overflow: "hidden" }}><div style={{ width: `${Math.min(100, (local/(scene.end-scene.start))*100)}%`, height: "100%", background: accent }} /></div>
      <div style={{ color: C.muted, fontSize: 22 }}>{seconds} ثانیه تا تغییر صحنه</div>
    </div>}
    {frame >= 1350 && frame < 1650 && <div style={{ position: "absolute", bottom: 125, display: "flex", gap: 22, direction: "ltr" }}>{[1,2,3,4].map(n => <div key={n} style={{ width: 74, height: 74, borderRadius: 22, background: n <= 3 ? C.blue : C.yellow, color: C.bg, display: "grid", placeItems: "center", fontSize: 34, fontWeight: 900 }}>{n}</div>)}</div>}
    <div style={{ position: "absolute", bottom: 48, left: 80, right: 80, height: 5, borderRadius: 8, background: "#29384D" }}><div style={{ width: `${frame/1799*100}%`, height: "100%", background: C.blue, borderRadius: 8 }} /></div>
  </AbsoluteFill>;
};