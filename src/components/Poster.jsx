// Generated poster (free, no image files): gradient + motif + title in Bebas Neue.
const motifs = {
  planet: (c) => (
    <g>
      <circle cx="150" cy="170" r="70" fill={c} opacity=".9" />
      <ellipse
        cx="150"
        cy="170"
        rx="115"
        ry="18"
        fill="none"
        stroke="#fff"
        strokeOpacity=".5"
        strokeWidth="3"
        transform="rotate(-18 150 170)"
      />
    </g>
  ),
  city: (c) => (
    <g>
      <circle cx="215" cy="95" r="34" fill={c} opacity=".9" />
      {[20, 55, 90, 130, 165, 205, 240].map((x, i) => (
        <rect key={x} x={x} y={250 - ((i * 37) % 90) - 40} width="30" height={200} fill="#05060d" opacity=".92" />
      ))}
    </g>
  ),
  bubbles: (c) => (
    <g>
      {[
        [90, 120, 46],
        [190, 90, 30],
        [210, 190, 52],
        [110, 220, 28],
        [60, 230, 18],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.35 + i * 0.1} />
      ))}
    </g>
  ),
  beam: (c) => (
    <g>
      <polygon points="150,0 215,0 80,330 20,330" fill={c} opacity=".35" />
      <circle cx="150" cy="150" r="42" fill={c} opacity=".9" />
    </g>
  ),
};
export default function Poster({ movie, className = "" }) {
  const id = "g" + String(movie.id).replace(/\W/g, "");
  const c1 = movie.c1 || "#222",
    c2 = movie.c2 || "#555";
  const words = movie.title.toUpperCase().split(" ");
  const mid = Math.ceil(words.length / 2);
  const lines =
    words.length > 2 ? [words.slice(0, mid).join(" "), words.slice(mid).join(" ")] : [movie.title.toUpperCase()];
  return (
    <svg
      className={"poster " + className}
      viewBox="0 0 300 450"
      role="img"
      aria-label={`${movie.title} poster`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c2} />
          <stop offset="1" stopColor={c1} />
        </linearGradient>
        <linearGradient id={id + "v"} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <rect width="300" height="450" fill={`url(#${id})`} />
      {(motifs[movie.motif] || motifs.beam)("#fff")}
      <rect width="300" height="450" fill={`url(#${id}v)`} />
      <g fontFamily="'Bebas Neue', Impact, sans-serif" textAnchor="middle" fill="#fff">
        {lines.map((l, i) => (
          <text
            key={i}
            x="150"
            y={360 + i * 40 - (lines.length - 1) * 20}
            fontSize={l.length > 14 ? 34 : 44}
            letterSpacing="2"
          >
            {l}
          </text>
        ))}
        <text x="150" y="425" fontSize="14" letterSpacing="5" opacity=".7">
          {movie.year || ""}
        </text>
      </g>
    </svg>
  );
}
