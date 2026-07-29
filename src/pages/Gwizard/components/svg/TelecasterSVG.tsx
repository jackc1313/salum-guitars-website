import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,195 C60,193 35,200 22,220 C12,240 10,270 10,300 C10,340 14,370 22,400 C32,430 58,455 100,460 C142,455 168,430 178,400 C186,370 190,340 190,300 C190,270 188,240 178,220 C168,202 150,190 140,185 C130,180 124,190 118,195";

const HEADSTOCK_PATH =
  "M84,10 C84,4 88,0 100,0 C112,0 116,4 116,10 L116,75 L84,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 280)}{single(90, 320)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 278)}{single(90, 320)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 290)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const TelecasterSVG = ({
  bodyFill,
  topFill,
  neckFill,
  fretboardFill,
  pickupConfig,
  hardwareColor,
  finishFill,
  finishType,
}: GuitarSVGProps) => {
  const bodyColor = finishType === "natural" || !finishFill ? bodyFill : finishFill;

  return (
    <svg viewBox="0 0 200 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x={88} y={70} width={24} height={140} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-tele" cx="50%" cy="55%" r="50%">
              <stop offset="40%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-tele)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={76} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={124} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={75} width={22} height={130} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={82} y={380} width={36} height={16} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={60} cy={400} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={60} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <rect x={165} y={410} width={12} height={8} rx={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
