export function EzeePayLogo() {
  return (
    <svg
      width="240"
      height="80"
      viewBox="0 0 240 80"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#fcd739] fill-current"
    >
      <defs>
        <linearGradient id="z-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1400ff" />
          <stop offset="100%" stopColor="#00ffff" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="60"
        fontFamily="Inter, sans-serif"
        fontWeight="bold"
        fontSize="50"
      >
        e
      </text>
      <path
        d="M 55 15 L 115 15 L 55 65 L 115 65"
        stroke="url(#z-gradient)"
        strokeWidth="12"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text
        x="125"
        y="37"
        fontFamily="Inter, sans-serif"
        fontWeight="bold"
        fontSize="40"
      >
        ee
      </text>
      <text
        x="125"
        y="77"
        fontFamily="Inter, sans-serif"
        fontWeight="bold"
        fontSize="40"
      >
        Pay
      </text>
    </svg>
  );
}