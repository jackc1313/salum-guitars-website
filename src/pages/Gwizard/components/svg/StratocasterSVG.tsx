import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,195 C68,190 50,183 40,175 C28,165 24,170 20,185 C14,208 12,240 14,270 C16,295 14,315 18,340 C24,370 36,400 56,425 C76,448 92,458 100,460 C108,458 124,448 144,425 C164,400 176,370 182,340 C186,315 184,295 186,270 C188,240 186,208 180,185 C176,170 172,165 160,175 C150,183 132,190 118,195";

const HEADSTOCK_PATH =
  "M84,10 C84,4 88,0 100,0 C112,0 116,4 116,10 L116,75 L84,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const pickup = (x: number, y: number, w: number, h: number) => (
    <rect x={x} y={y} width={w} height={h} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => pickup(x, y, 20, 8);
  const humbucker = (x: number, y: number) => pickup(x, y, 28, 14);

  switch (config) {
    case "sss": return <>{single(90, 280)}{single(90, 320)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 278)}{single(90, 320)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 290)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const StratocasterSVG = ({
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
      {/* Neck (behind body) */}
      <rect x={88} y={70} width={24} height={140} rx={2} fill={neckFill} />

      {/* Body */}
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />

      {/* Top overlay */}
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}

      {/* Sunburst gradient */}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-strat" cx="50%" cy="55%" r="50%">
              <stop offset="40%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-strat)" />
        </>
      )}

      {/* Headstock */}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />

      {/* Tuners */}
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={76} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={124} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}

      {/* Nut */}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />

      {/* Fretboard */}
      <rect x={89} y={75} width={22} height={130} rx={1} fill={fretboardFill} />

      {/* Fret lines */}
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}

      {/* Fret dots */}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}

      {/* Pickups */}
      {renderPickups(pickupConfig, hardwareColor)}

      {/* Bridge */}
      <rect x={85} y={385} width={30} height={12} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />

      {/* Knobs */}
      <circle cx={145} cy={390} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={155} cy={415} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />

      {/* Output jack */}
      <circle cx={165} cy={440} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
