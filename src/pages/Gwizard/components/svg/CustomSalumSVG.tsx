import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,190 C62,185 38,178 28,170 C16,160 12,165 10,182 C6,210 4,245 8,280 C12,310 10,335 14,360 C20,392 35,418 58,438 C78,455 92,462 104,462 C118,460 138,448 155,430 C170,412 180,388 186,360 C190,335 188,310 190,280 C192,250 190,218 185,192 C182,178 178,175 170,182 C158,192 136,195 118,190";

const HEADSTOCK_PATH =
  "M82,8 C82,3 87,0 100,0 C113,0 118,3 118,8 L118,75 L82,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 278)}{single(90, 318)}{single(90, 358)}</>;
    case "hsh": return <>{humbucker(86, 276)}{single(90, 318)}{humbucker(86, 353)}</>;
    case "hh": return <>{humbucker(86, 288)}{humbucker(86, 353)}</>;
    case "h": return humbucker(86, 353);
    default: return null;
  }
};

export const CustomSalumSVG = ({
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
      <rect x={88} y={70} width={24} height={130} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-cs" cx="45%" cy="52%" r="50%">
              <stop offset="35%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-cs)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={74} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={126} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={75} width={22} height={128} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={84} y={383} width={32} height={12} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={55} cy={410} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={55} cy={436} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={160} cy={440} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
