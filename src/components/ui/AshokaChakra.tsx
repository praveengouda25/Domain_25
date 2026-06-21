import { memo, useId } from "react";

/**
 * Premium Ashoka Chakra — 24-spoke gold wheel with metallic shine,
 * soft saffron/white highlights, and luxury glow. Single slow rotation.
 */
function AshokaChakraInner() {
  const uid = useId().replace(/:/g, "");
  const rimGrad = `rimGrad-${uid}`;
  const hubGrad = `hubGrad-${uid}`;
  const faceGrad = `faceGrad-${uid}`;
  const spokeGrad = `spokeGrad-${uid}`;
  const spokeShineGrad = `spokeShineGrad-${uid}`;

  const cx = 100;
  const cy = 100;
  const outerR = 88;
  const rimR = 92;
  const hubR = 13;
  const spokeInner = hubR;
  const spokeOuter = outerR;
  const spokes = 24;

  return (
    <div className="chakra-premium relative w-full h-full" aria-hidden>
      {/* Soft gold ambient — static, no neon */}
      <div className="chakra-ambient absolute inset-[8%] rounded-full" />

      {/* 3 static, nearly invisible outer rings — do not rotate */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 pointer-events-none">
        <circle
          cx={cx}
          cy={cy}
          r="99"
          fill="none"
          stroke="rgba(232, 220, 196, 0.22)"
          strokeWidth="0.35"
        />
        <circle
          cx={cx}
          cy={cy}
          r="96.5"
          fill="none"
          stroke="rgba(200, 169, 107, 0.14)"
          strokeWidth="0.3"
        />
        <circle
          cx={cx}
          cy={cy}
          r="94"
          fill="none"
          stroke="rgba(255, 255, 255, 0.35)"
          strokeWidth="0.25"
        />
      </svg>

      {/* Main wheel — one smooth continuous rotation */}
      <div className="absolute inset-[6%] chakra-wheel-rotate">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            {/* Spoke body — gold with saffron warmth and white tip highlight */}
            <linearGradient
              id={spokeGrad}
              gradientUnits="userSpaceOnUse"
              x1={cx}
              y1={cy + hubR}
              x2={cx}
              y2={cy - outerR}
            >
              <stop offset="0%" stopColor="#C89440" />
              <stop offset="18%" stopColor="#FF9933" stopOpacity="0.45" />
              <stop offset="42%" stopColor="#D4AF37" />
              <stop offset="72%" stopColor="#E2C068" />
              <stop offset="100%" stopColor="#FFF8F0" stopOpacity="0.85" />
            </linearGradient>

            {/* Spoke metallic shine — directional white/saffron sheen */}
            <linearGradient
              id={spokeShineGrad}
              gradientUnits="userSpaceOnUse"
              x1={cx - 40}
              y1={cy - 40}
              x2={cx + 40}
              y2={cy + 40}
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#FFE8CC" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>

            {/* Outer rim bevel — gold with saffron warmth */}
            <linearGradient id={rimGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5E6" />
              <stop offset="25%" stopColor="#FF9933" stopOpacity="0.35" />
              <stop offset="45%" stopColor="#C8A96B" />
              <stop offset="72%" stopColor="#E8D4A8" />
              <stop offset="100%" stopColor="#A88848" />
            </linearGradient>

            {/* 3D hub highlight */}
            <radialGradient id={hubGrad} cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#F5F0E6" />
              <stop offset="100%" stopColor="#C8A96B" />
            </radialGradient>

            {/* Wheel face depth — warm ivory with soft gold falloff */}
            <radialGradient id={faceGrad} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#FAFAF8" />
              <stop offset="58%" stopColor="#F5F0E6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E8DCC8" stopOpacity="0.88" />
            </radialGradient>

            {/* Soft spoke glow — luxury halo, not neon */}
            <filter
              id={`spokeGlow-${uid}`}
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1 0 0 0 0  0 0.85 0 0 0  0 0 0.4 0 0  0 0 0 0.55 0"
                result="goldGlow"
              />
              <feMerge>
                <feMergeNode in="goldGlow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id={`shadow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="3"
                floodColor="#C8A96B"
                floodOpacity="0.18"
              />
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="8"
                floodColor="#1A1A1A"
                floodOpacity="0.06"
              />
            </filter>
          </defs>

          <g filter={`url(#shadow-${uid})`}>
            {/* Wheel face — subtle 3D disc */}
            <circle cx={cx} cy={cy} r={outerR} fill={`url(#${faceGrad})`} />

            {/* Spoke soft glow layer */}
            <g opacity="0.55" filter={`url(#spokeGlow-${uid})`}>
              {Array.from({ length: spokes }).map((_, i) => {
                const angle = (i * 360) / spokes;
                return (
                  <line
                    key={`glow-${i}`}
                    x1={cx}
                    y1={cy - spokeInner}
                    x2={cx}
                    y2={cy - spokeOuter}
                    stroke="#D4AF37"
                    strokeWidth="3.2"
                    strokeLinecap="butt"
                    transform={`rotate(${angle} ${cx} ${cy})`}
                  />
                );
              })}
            </g>

            {/* 24 bold metallic spokes — hub to outer wheel */}
            {Array.from({ length: spokes }).map((_, i) => {
              const angle = (i * 360) / spokes;
              return (
                <line
                  key={`spoke-${i}`}
                  x1={cx}
                  y1={cy - spokeInner}
                  x2={cx}
                  y2={cy - spokeOuter}
                  stroke={`url(#${spokeGrad})`}
                  strokeWidth="2.1"
                  strokeLinecap="butt"
                  transform={`rotate(${angle} ${cx} ${cy})`}
                />
              );
            })}

            {/* Spoke shine highlights — thin white/saffron sheen */}
            {Array.from({ length: spokes }).map((_, i) => {
              const angle = (i * 360) / spokes;
              return (
                <line
                  key={`shine-${i}`}
                  x1={cx}
                  y1={cy - (spokeInner + 2)}
                  x2={cx}
                  y2={cy - (spokeOuter - 6)}
                  stroke={`url(#${spokeShineGrad})`}
                  strokeWidth="0.65"
                  strokeLinecap="round"
                  transform={`rotate(${angle} ${cx} ${cy})`}
                />
              );
            })}

            {/* Outer rim — premium gold ring */}
            <circle
              cx={cx}
              cy={cy}
              r={rimR}
              fill="none"
              stroke={`url(#${rimGrad})`}
              strokeWidth="2.4"
            />
            <circle
              cx={cx}
              cy={cy}
              r={outerR}
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="0.4"
            />

            {/* Inner hub ring */}
            <circle
              cx={cx}
              cy={cy}
              r={hubR}
              fill="none"
              stroke={`url(#${rimGrad})`}
              strokeWidth="1.6"
            />

            {/* Center hub — 3D dome */}
            <circle cx={cx} cy={cy} r="5.5" fill={`url(#${hubGrad})`} />
            <circle
              cx={cx}
              cy={cy}
              r="5.5"
              fill="none"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="0.35"
            />
          </g>
        </svg>
      </div>

      {/* Static soft reflection — luxury glass sheen, does not rotate */}
      <div className="chakra-reflection absolute inset-[6%] pointer-events-none rounded-full" />
    </div>
  );
}

export const AshokaChakra = memo(AshokaChakraInner);
