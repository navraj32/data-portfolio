const DataVisualization = () => {
  return (
    <div className="relative w-full max-w-md aspect-square">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-glow" />
      
      {/* Animated chart visualization */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
        <g opacity="0.15">
          {[...Array(8)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="50"
              y1={50 + i * 40}
              x2="350"
              y2={50 + i * 40}
              stroke="hsl(var(--foreground))"
              strokeWidth="1"
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={50 + i * 40}
              y1="50"
              x2={50 + i * 40}
              y2="350"
              stroke="hsl(var(--foreground))"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Bar chart */}
        <g className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          {[
            { x: 80, height: 180 },
            { x: 140, height: 240 },
            { x: 200, height: 160 },
            { x: 260, height: 280 },
            { x: 320, height: 200 },
          ].map((bar, i) => (
            <rect
              key={i}
              x={bar.x}
              y={350 - bar.height}
              width="30"
              height={bar.height}
              fill="url(#barGradient)"
              rx="4"
              className="animate-fade-in-up"
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            />
          ))}
        </g>

        {/* Line chart overlay */}
        <path
          d="M 80 250 Q 140 180, 200 220 T 320 140"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="300"
          className="animate-draw-line"
          style={{ animationDelay: "0.8s" }}
        />

        {/* Data points */}
        {[
          { cx: 80, cy: 250 },
          { cx: 140, cy: 180 },
          { cx: 200, cy: 220 },
          { cx: 260, cy: 160 },
          { cx: 320, cy: 140 },
        ].map((point, i) => (
          <circle
            key={i}
            cx={point.cx}
            cy={point.cy}
            r="6"
            fill="hsl(var(--background))"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            className="animate-scale-in"
            style={{ animationDelay: `${1 + i * 0.1}s` }}
          />
        ))}

        {/* Floating card */}
        <g className="animate-float">
          <rect
            x="280"
            y="60"
            width="80"
            height="50"
            rx="8"
            fill="hsl(var(--card))"
            stroke="hsl(var(--border))"
            filter="drop-shadow(0 4px 12px rgba(0,0,0,0.08))"
          />
          <text
            x="290"
            y="82"
            fill="hsl(var(--muted-foreground))"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            Growth
          </text>
          <text
            x="290"
            y="100"
            fill="hsl(var(--primary))"
            fontSize="16"
            fontWeight="600"
          >
            +42.5%
          </text>
        </g>

        {/* Gradient definitions */}
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default DataVisualization;
