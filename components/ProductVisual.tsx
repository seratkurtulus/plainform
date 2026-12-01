import { getProduct, type Product } from "@/lib/products";

const SERIF = "var(--font-instrument), Georgia, serif";
const SANS = "var(--font-geist-sans), system-ui, sans-serif";
const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const INK = "#151515";

type Shape = {
  body: string;
  label: { x: number; y: number; w: number; h: number };
  top: React.ReactNode;
  shadowRx: number;
};

function glassStops(glass: Product["glass"]) {
  if (glass === "amber") return ["#5E2F0F", "#9C5522", "#B8692C", "#6B3510"];
  if (glass === "white") return ["#E3DFD7", "#F7F5F0", "#FBFAF7", "#DDD8CE"];
  return ["#DCD8D0", "#F1EEE8", "#FAF9F6", "#D6D1C7"];
}

function shapeFor(p: Product, id: string): Shape {
  const capGrad = `url(#${id}-cap)`;
  if (p.pack === "pump") {
    return {
      body: "M58 172 Q58 150 80 150 L120 150 Q142 150 142 172 L142 336 Q142 350 128 350 L72 350 Q58 350 58 336 Z",
      label: { x: 66, y: 186, w: 68, h: 140 },
      shadowRx: 52,
      top: (
        <g>
          <rect x="80" y="126" width="40" height="26" rx="3" fill={capGrad} />
          <rect x="95" y="100" width="10" height="28" fill={INK} />
          <rect x="78" y="84" width="44" height="18" rx="3" fill={capGrad} />
          <rect x="118" y="88" width="30" height="7" rx="3.5" fill={INK} />
        </g>
      ),
    };
  }
  if (p.pack === "jar") {
    return {
      body: "M42 282 Q42 272 52 272 L148 272 Q158 272 158 282 L158 338 Q158 350 146 350 L54 350 Q42 350 42 338 Z",
      label: { x: 50, y: 286, w: 100, h: 52 },
      shadowRx: 70,
      top: <rect x="38" y="238" width="124" height="38" rx="6" fill={capGrad} />,
    };
  }
  // dropper
  return {
    body: "M52 196 Q52 166 80 162 L80 146 L120 146 L120 162 Q148 166 148 196 L148 336 Q148 350 134 350 L66 350 Q52 350 52 336 Z",
    label: { x: 62, y: 206, w: 76, h: 124 },
    shadowRx: 58,
    top: (
      <g>
        <path d="M84 120 L84 74 Q84 50 100 50 Q116 50 116 74 L116 120 Z" fill={capGrad} />
        <rect x="76" y="118" width="48" height="30" rx="3" fill={capGrad} />
        <rect x="76" y="126" width="48" height="1" fill="#ffffff" opacity="0.12" />
        <rect x="76" y="132" width="48" height="1" fill="#ffffff" opacity="0.12" />
        <rect x="76" y="138" width="48" height="1" fill="#ffffff" opacity="0.12" />
      </g>
    ),
  };
}

function Label({ p, box, compact }: { p: Product; box: Shape["label"]; compact: boolean }) {
  const { x, y, w, h } = box;
  const cx = x + w / 2;
  const pad = 6;
  const words = p.name.replace(/\s\d+%.*$/, "").replace(/\s\+.*$/, "");
  if (compact) {
    // short jar label: two columns
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx="2" fill="#FCFBF8" />
        <text x={x + pad} y={y + 13} fontFamily={SANS} fontSize="6.4" fontWeight="500" letterSpacing="-0.2" fill={INK}>
          plainform
        </text>
        <text x={x + pad} y={y + 38} fontFamily={SERIF} fontSize="22" fill={INK}>
          {p.code}
        </text>
        <circle cx={x + pad + 33} cy={y + 24} r="2.2" fill="#D9542C" />
        <text x={x + w - pad} y={y + 13} textAnchor="end" fontFamily={MONO} fontSize="4.6" fill="#5C5850">
          {p.size}
        </text>
        <text x={x + w - pad} y={y + 30} textAnchor="end" fontFamily={SANS} fontSize="6" fill={INK}>
          {p.category === "set" ? "Routine set" : words}
        </text>
        <text x={x + w - pad} y={y + 40} textAnchor="end" fontFamily={MONO} fontSize="7" fill={INK}>
          {p.strength}
        </text>
        <line x1={x + pad} x2={x + w - pad} y1={y + h - 8} y2={y + h - 8} stroke={INK} strokeWidth="0.4" />
        <text x={x + pad} y={y + h - 3} fontFamily={MONO} fontSize="3.6" fill="#5C5850">
          BATCH {p.batch.id}
        </text>
      </g>
    );
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill="#FCFBF8" />
      <text x={cx} y={y + 15} textAnchor="middle" fontFamily={SANS} fontSize="7" fontWeight="500" letterSpacing="-0.25" fill={INK}>
        plainform
      </text>
      <line x1={x + pad} x2={x + w - pad} y1={y + 21} y2={y + 21} stroke={INK} strokeWidth="0.4" />
      <text x={cx} y={y + 52} textAnchor="middle" fontFamily={SERIF} fontSize="30" fill={INK}>
        {p.code}
      </text>
      <circle cx={cx + 22} cy={y + 32} r="2.4" fill="#D9542C" />
      <text x={cx} y={y + 66} textAnchor="middle" fontFamily={SANS} fontSize="6.6" fill={INK}>
        {words}
      </text>
      <text x={cx} y={y + 86} textAnchor="middle" fontFamily={MONO} fontSize="13" fill={INK}>
        {p.strength}
      </text>
      <line x1={x + pad} x2={x + w - pad} y1={y + h - 22} y2={y + h - 22} stroke={INK} strokeWidth="0.4" />
      <text x={x + pad} y={y + h - 13} fontFamily={MONO} fontSize="4.4" fill="#5C5850">
        {p.size.toUpperCase()}
      </text>
      <text x={x + w - pad} y={y + h - 13} textAnchor="end" fontFamily={MONO} fontSize="4.4" fill="#5C5850">
        BATCH {p.batch.id}
      </text>
      <text x={x + pad} y={y + h - 6} fontFamily={MONO} fontSize="4.4" fill="#5C5850">
        TESTED {p.batch.tested.toUpperCase()}
      </text>
    </g>
  );
}

function Pack({ p, id }: { p: Product; id: string }) {
  const shape = shapeFor(p, id);
  const [a, b, c, d] = glassStops(p.glass);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset="0.3" stopColor={b} />
          <stop offset="0.55" stopColor={c} />
          <stop offset="1" stopColor={d} />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0B0B0B" />
          <stop offset="0.35" stopColor="#2A2A28" />
          <stop offset="0.6" stopColor="#3A3936" />
          <stop offset="1" stopColor="#0E0E0E" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="351" rx={shape.shadowRx + 14} ry="9" fill={`url(#${id}-shadow)`} />
      {shape.top}
      <path d={shape.body} fill={`url(#${id}-glass)`} />
      <Label p={p} box={shape.label} compact={p.pack === "jar"} />
      {/* glass highlight */}
      <path d={shape.body} fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
      <rect
        x={shape.label.x - 5}
        y={shape.label.y - 10}
        width="3"
        height={shape.label.h + 20}
        rx="1.5"
        fill="#ffffff"
        opacity={p.glass === "amber" ? 0.25 : 0.5}
      />
    </g>
  );
}

type Props = {
  product: Product;
  className?: string;
  /** distinguishes gradient ids when the same product renders twice on a page */
  variant?: string;
};

export function ProductVisual({ product, className, variant = "a" }: Props) {
  const id = `pf-${product.code}-${variant}`;
  const label = `${product.name}, ${product.size}`;

  if (product.category === "set") {
    const trio = ["gel-cleanser", "niacinamide-5", "ceramide-cream"]
      .map((s) => getProduct(s))
      .filter((x): x is Product => Boolean(x));
    return (
      <svg viewBox="0 0 360 360" className={className} role="img" aria-label={label}>
        <g transform="translate(-22 18) scale(0.95)">
          <Pack p={trio[0]} id={`${id}-1`} />
        </g>
        <g transform="translate(196 18) scale(0.95)">
          <Pack p={trio[2]} id={`${id}-3`} />
        </g>
        <g transform="translate(80 0)">
          <Pack p={trio[1]} id={`${id}-2`} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 360" className={className} role="img" aria-label={label}>
      <Pack p={product} id={id} />
    </svg>
  );
}
