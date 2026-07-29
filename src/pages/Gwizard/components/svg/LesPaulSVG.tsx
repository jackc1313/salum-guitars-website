import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,200 C55,198 28,210 16,235 C6,260 2,295 4,330 C6,365 14,395 30,420 C48,445 74,462 100,465 C126,462 152,445 170,420 C186,395 194,365 196,330 C198,295 194,260 184,235 C174,215 160,200 150,192 C140,184 132,190 118,200";

const HEADSTOCK_PATH =
  "M80,5 C80,2 85,0 100,0 C115,0 120,2 120,5 L120,80 L80,80 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 290)}{single(90, 325)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 288)}{single(90, 325)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 295)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const LesPaulSVG = ({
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
      <rect x={88} y={75} width={24} height={135} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-lp" cx="50%" cy="55%" r="50%">
              <stop offset="30%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-lp)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[18, 33, 48].map((y) => (
        <g key={y}>
          <circle cx={72} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={128} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={84} y={77} width={32} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={80} width={22} height={128} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 90 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[110, 130, 150, 170].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={85} y={385} width={30} height={8} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <rect x={88} y={398} width={24} height={6} rx={1} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={70} cy={395} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={130} cy={395} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={70} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={130} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <rect x={90} y={445} width={8} height={4} rx={2} fill={hardwareColor} />
    </svg>
  );
};
