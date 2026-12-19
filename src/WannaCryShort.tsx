import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const INK = "#171424";

const BeanPerson: React.FC<{
  x: number;
  y: number;
  scale?: number;
  hair?: string;
  shirt?: string;
  pose?: "desk" | "walk" | "alarm";
}> = ({ x, y, scale = 1, hair = "#402d24", shirt = "#2f7990", pose = "desk" }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="225" rx="82" ry="18" fill="#151322" opacity=".18" />
    {pose === "alarm" && (
      <>
        <circle cx="-105" cy="-145" r="18" fill="#ffb36b" opacity=".9" />
        <circle cx="105" cy="-145" r="18" fill="#ffb36b" opacity=".9" />
      </>
    )}
    <path d="M-74 210 Q-88 285 -62 310 L-8 310 L-2 205 Z" fill="#26344c" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <path d="M8 205 L4 310 L58 310 Q82 276 72 210 Z" fill="#26344c" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <path d="M-104 20 Q-118 118 -78 210 Q0 235 78 210 Q118 118 104 20 Z" fill={shirt} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
    <path d="M-76 58 Q-118 98 -112 178" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
    <path d="M76 58 Q118 98 112 178" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
    {pose === "desk" ? (
      <>
        <circle cx="-112" cy="178" r="13" fill="#f4c9a5" stroke={INK} strokeWidth="8" />
        <circle cx="112" cy="178" r="13" fill="#f4c9a5" stroke={INK} strokeWidth="8" />
      </>
    ) : (
      <>
        <circle cx="-112" cy="178" r="13" fill="#f4c9a5" stroke={INK} strokeWidth="8" />
        <circle cx="112" cy="178" r="13" fill="#f4c9a5" stroke={INK} strokeWidth="8" />
      </>
    )}
    <ellipse cx="0" cy="-82" rx="102" ry="118" fill="#f1c4a2" stroke={INK} strokeWidth="12" />
    <path d="M-92 -110 Q-68 -190 12 -192 Q88 -188 94 -98 Q72 -138 38 -150 Q-34 -152 -92 -110 Z" fill={hair} stroke={INK} strokeWidth="10" />
    <ellipse cx="-38" cy="-70" rx="10" ry="7" fill={INK} />
    <ellipse cx="38" cy="-70" rx="10" ry="7" fill={INK} />
    <path d="M-20 -25 Q0 -12 20 -25" fill="none" stroke="#a54f59" strokeWidth="8" strokeLinecap="round" />
  </g>
);

const Monitor: React.FC<{ pulse?: number; danger?: boolean }> = ({ pulse = 0, danger = true }) => (
  <g>
    <rect x="-330" y="-210" rx="28" width="660" height="420" fill="#c9d6d8" stroke={INK} strokeWidth="18" />
    <rect x="-292" y="-172" rx="16" width="584" height="330" fill={danger ? "#b83b50" : "#6f9d75"} />
    {Array.from({ length: 8 }).map((_, i) => (
      <circle key={i} cx={-238 + (i % 4) * 155} cy={-120 + Math.floor(i / 4) * 150} r={18 + pulse * 3} fill="#fff" opacity=".65" />
    ))}
  </g>
);

const SceneBackground: React.FC<{ tone: "day" | "night" | "red" | "gold"; frame: number }> = ({ tone, frame }) => {
  const palette = {
    day: ["#8ab1d7", "#d8e8f2"],
    night: ["#25396a", "#8a88ad"],
    red: ["#7a3044", "#c96d71"],
    gold: ["#b95f45", "#f2c46e"],
  }[tone];
  const drift = Math.sin(frame * 0.012) * 8;
  return (
    <g>
      <rect width="1440" height="2560" fill={`url(#bg-${tone})`} />
      <defs>
        <linearGradient id={`bg-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette[0]} />
          <stop offset="1" stopColor={palette[1]} />
        </linearGradient>
        <filter id="soft-shadow">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <circle cx={1080 + drift} cy="390" r="210" fill="#fff" opacity=".12" />
      <path d="M0 2050 Q360 1970 720 2035 T1440 1980 V2560 H0 Z" fill="#5f6d89" opacity=".45" />
    </g>
  );
};

const DataPackets: React.FC<{ frame: number; fast?: boolean }> = ({ frame, fast = true }) => {
  const speed = fast ? 13 : 4;
  return (
    <g>
      {Array.from({ length: 14 }).map((_, i) => {
        const y = 500 + ((i * 137) % 1450);
        const x = ((i * 211 + frame * speed) % 1700) - 130;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-25" y="-18" width="50" height="36" rx="8" fill={i % 3 === 0 ? "#ffbf69" : "#74a9d8"} stroke={INK} strokeWidth="6" />
            <circle cx="0" cy="0" r="5" fill={INK} />
          </g>
        );
      })}
    </g>
  );
};

export const WannaCryShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sceneLength = 206;
  const scene = Math.min(9, Math.floor(frame / sceneLength));
  const local = frame - scene * sceneLength;
  const enter = interpolate(local, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const push = 1 + interpolate(local, [0, 180], [0, 0.055], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#8ab1d7" }}>
      <svg
        viewBox="0 0 1440 2560"
        width="100%"
        height="100%"
        style={{ transform: `scale(${push})`, transformOrigin: "50% 50%" }}
      >
        <SceneBackground tone={scene < 3 ? "day" : scene < 7 ? "night" : scene === 7 ? "gold" : scene === 8 ? "red" : "day"} frame={frame} />
        <g opacity={enter}>
          {scene === 0 && (
            <>
              <DataPackets frame={frame} fast />
              <g transform="translate(720 1180)">
                <Monitor pulse={Math.sin(frame * 0.18)} danger />
              </g>
              <g transform="translate(720 1970)"><BeanPerson x={0} y={0} scale={1.4} shirt="#d45e66" pose="alarm" /></g>
            </>
          )}
          {scene === 1 && (
            <>
              <path d="M-100 1700 Q720 1530 1540 1700" fill="none" stroke="#f1c46d" strokeWidth="42" opacity=".35" />
              <g transform="translate(720 1450)">
                <Monitor pulse={Math.sin(frame * 0.13)} danger />
              </g>
              <g transform="translate(720 2170)"><BeanPerson x={0} y={0} scale={1.25} shirt="#b55f76" /></g>
            </>
          )}
          {scene === 2 && (
            <>
              <rect x="150" y="430" rx="80" width="1140" height="1300" fill="#eef2ef" stroke={INK} strokeWidth="22" />
              <g transform="translate(720 920)">
                <rect x="-430" y="-320" rx="35" width="860" height="640" fill="#25263d" stroke={INK} strokeWidth="20" />
                <rect x="-390" y="-280" rx="20" width="780" height="520" fill="#171828" />
                {Array.from({ length: 18 }).map((_, i) => (
                  <circle key={i} cx={-330 + (i % 6) * 132} cy={-210 + Math.floor(i / 6) * 210} r="22" fill="#66c5bb" opacity={0.35 + 0.5 * ((i + frame) % 5) / 5} />
                ))}
              </g>
              <g transform="translate(720 2000)"><BeanPerson x={0} y={0} scale={1.45} shirt="#3d7aa3" pose="desk" /></g>
            </>
          )}
          {scene === 3 && (
            <>
              <g transform={`translate(720 1120) rotate(${Math.sin(frame * 0.07) * 3})`}>
                <rect x="-510" y="-320" rx="90" width="1020" height="640" fill="#ffd67a" stroke={INK} strokeWidth="24" />
                <circle cx="-340" cy="0" r="82" fill="#bd4d67" stroke={INK} strokeWidth="18" />
                <circle cx="-340" cy="0" r="24" fill="#fff" />
                <path d="M-230 0 H340" stroke={INK} strokeWidth="22" strokeLinecap="round" strokeDasharray="32 24" />
              </g>
              <path d="M720 1450 Q720 1900 720 2050" stroke="#28233d" strokeWidth="26" strokeDasharray="20 20" />
              <g transform="translate(720 2150)"><BeanPerson x={0} y={0} scale={1.35} shirt="#e09a55" /></g>
            </>
          )}
          {scene === 4 && (
            <>
              <g transform="translate(720 780)">
                <circle r="430" fill="#2e3158" stroke={INK} strokeWidth="24" />
                <circle r="330" fill="#75a6cf" stroke={INK} strokeWidth="16" />
                <circle r="220" fill="#f1d2a0" stroke={INK} strokeWidth="14" />
                <path d="M-220 40 Q0 -140 220 40" fill="none" stroke={INK} strokeWidth="18" />
              </g>
              <g transform={`translate(${720 + Math.sin(frame * 0.05) * 20} 1600)`}>
                <Monitor pulse={0} danger={false} />
              </g>
            </>
          )}
          {scene === 5 && (
            <>
              <circle cx="720" cy="980" r="560" fill="#f0d59a" opacity=".38" />
              <circle cx="720" cy="980" r={260 + Math.sin(frame * 0.08) * 18} fill="#75bda8" stroke={INK} strokeWidth="24" />
              <path d="M720 420 L720 1540 M160 980 H1280" stroke="#4c5a72" strokeWidth="18" strokeDasharray="28 20" opacity=".7" />
              <g transform="translate(720 1880)"><BeanPerson x={0} y={0} scale={1.5} shirt="#58a58e" /></g>
            </>
          )}
          {scene === 6 && (
            <>
              <DataPackets frame={frame} fast={false} />
              <g transform="translate(720 1050)">
                <rect x="-520" y="-320" rx="70" width="1040" height="640" fill="#f1ece2" stroke={INK} strokeWidth="24" />
                <circle cx="-280" cy="-40" r="145" fill="#77bfa3" stroke={INK} strokeWidth="18" />
                <path d="M-280 -100 L-280 20 M-350 -40 H-210" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
                <path d="M-80 -180 H350 M-80 -80 H350 M-80 20 H350 M-80 120 H350" stroke="#71828d" strokeWidth="18" strokeLinecap="round" />
              </g>
              <g transform="translate(720 2050)"><BeanPerson x={0} y={0} scale={1.35} shirt="#5d9b83" /></g>
            </>
          )}
          {scene === 7 && (
            <>
              <g transform="translate(720 760)">
                <circle r="500" fill="#f7ca72" stroke={INK} strokeWidth="26" />
                {Array.from({ length: 18 }).map((_, i) => {
                  const angle = (i / 18) * Math.PI * 2;
                  return <line key={i} x1={Math.cos(angle) * 530} y1={Math.sin(angle) * 530} x2={Math.cos(angle) * 620} y2={Math.sin(angle) * 620} stroke={INK} strokeWidth="18" strokeLinecap="round" />;
                })}
              </g>
              <g transform="translate(720 1800)">
                <Monitor pulse={0.5} danger />
              </g>
            </>
          )}
          {scene === 8 && (
            <>
              <DataPackets frame={frame} fast />
              <g transform="translate(720 1180)">
                <rect x="-520" y="-430" rx="70" width="1040" height="860" fill="#1f2237" stroke={INK} strokeWidth="26" />
                <rect x="-460" y="-370" rx="20" width="920" height="740" fill="#b84756" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <circle key={i} cx={-330 + (i % 4) * 220} cy={-230 + Math.floor(i / 4) * 260} r="58" fill="#f6d18b" opacity=".8" />
                ))}
              </g>
            </>
          )}
          {scene === 9 && (
            <>
              <path d="M0 2080 Q360 1940 720 2030 T1440 1980 V2560 H0 Z" fill="#5a9e83" />
              <g transform="translate(720 1390)">
                <path d="M-520 -420 Q0 -620 520 -420 L420 520 Q0 650 -420 520 Z" fill="#73a6cf" stroke={INK} strokeWidth="26" />
                <circle cx="-210" cy="-50" r="112" fill="#8fd0bc" stroke={INK} strokeWidth="18" />
                <circle cx="210" cy="-50" r="112" fill="#8fd0bc" stroke={INK} strokeWidth="18" />
                <path d="M-360 240 Q0 330 360 240" fill="none" stroke="#e8c66b" strokeWidth="30" strokeLinecap="round" />
              </g>
              <g transform="translate(720 2200)"><BeanPerson x={0} y={0} scale={1.45} shirt="#397d67" /></g>
            </>
          )}
        </g>
      </svg>
      <Audio src={staticFile("wannacry/voice.mp3")} />
      <Audio src={staticFile("wannacry/mix.wav")} volume={0.38} />
    </AbsoluteFill>
  );
};
