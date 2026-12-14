import type { Project } from "@/lib/projects";

type ArtworkVariant = Project["visual"] | "hero";

function InsightArtwork() {
  return (
    <svg viewBox="0 0 720 480" role="presentation">
      <defs>
        <linearGradient id="insight-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f46a34" stopOpacity=".27" />
          <stop offset="1" stopColor="#f46a34" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="64" y="58" width="592" height="364" rx="3" fill="#171716" stroke="#42413e" />
      <path d="M64 104h592" stroke="#42413e" />
      <circle cx="87" cy="82" r="4" fill="#f46a34" />
      <circle cx="102" cy="82" r="4" fill="#77736e" />
      <circle cx="117" cy="82" r="4" fill="#77736e" />
      <text x="88" y="135" fill="#b9b4ab" fontSize="13">OVERVIEW / THIS MONTH</text>
      <text x="88" y="179" fill="#f4f0e9" fontSize="34" fontWeight="500">A clearer picture.</text>
      <rect x="88" y="198" width="156" height="74" fill="#20201e" />
      <rect x="257" y="198" width="156" height="74" fill="#20201e" />
      <rect x="426" y="198" width="205" height="74" fill="#20201e" />
      <text x="104" y="220" fill="#99948a" fontSize="10">SALES SIGNAL</text>
      <text x="104" y="250" fill="#f4f0e9" fontSize="24">01 / trends</text>
      <text x="273" y="220" fill="#99948a" fontSize="10">PERFORMANCE</text>
      <text x="273" y="250" fill="#f4f0e9" fontSize="24">02 / context</text>
      <text x="442" y="220" fill="#99948a" fontSize="10">NEXT TO EXPLORE</text>
      <text x="442" y="249" fill="#f4f0e9" fontSize="16">Forecasts with focus ↗</text>
      <path d="M88 368H632" stroke="#373633" />
      <path d="M108 347 168 324 228 341 288 295 348 312 408 266 468 286 528 232 588 249 625 210V368H108Z" fill="url(#insight-fill)" />
      <path d="M108 347 168 324 228 341 288 295 348 312 408 266 468 286 528 232 588 249 625 210" fill="none" stroke="#f46a34" strokeWidth="2" />
      {[108, 168, 228, 288, 348, 408, 468, 528, 588, 625].map((x, i) => (
        <circle key={x} cx={x} cy={[347, 324, 341, 295, 312, 266, 286, 232, 249, 210][i]} r="3" fill="#f4f0e9" />
      ))}
    </svg>
  );
}

function ClipArtwork() {
  return (
    <svg viewBox="0 0 720 480" role="presentation">
      <rect x="0" y="0" width="720" height="480" fill="#1d1916" />
      <path d="M0 350 164 160 296 311 430 89 720 388V480H0Z" fill="#36302a" />
      <path d="m0 399 184-167 116 128L447 204l273 167v109H0Z" fill="#62503e" opacity=".8" />
      <circle cx="544" cy="112" r="44" fill="#f4b77a" opacity=".8" />
      <rect x="38" y="34" width="250" height="48" fill="#151412" fillOpacity=".78" />
      <circle cx="58" cy="58" r="5" fill="#f46a34" />
      <text x="74" y="63" fill="#f4f0e9" fontSize="12">CLIP 02 / MOMENT FOUND</text>
      <rect x="36" y="359" width="648" height="82" fill="#171614" stroke="#545049" />
      <text x="58" y="388" fill="#c6beb2" fontSize="10">CAPTIONS / EDITABLE</text>
      <text x="58" y="415" fill="#f4f0e9" fontSize="17">“Make the moment matter.”</text>
      <path d="M387 380h260M387 400h211M387 420h234" stroke="#746d63" strokeWidth="3" />
      <path d="M360 359v82" stroke="#f46a34" strokeWidth="2" />
    </svg>
  );
}

function AutoOpsArtwork() {
  return (
    <svg viewBox="0 0 720 480" role="presentation">
      <rect x="42" y="42" width="636" height="396" fill="#171716" stroke="#42413e" />
      <text x="76" y="92" fill="#b9b4ab" fontSize="12">A SIMPLE FLOW / EXAMPLE</text>
      <text x="76" y="127" fill="#f4f0e9" fontSize="29">Less repeat. More room.</text>
      <rect x="76" y="190" width="160" height="118" fill="#22211f" stroke="#5b5750" />
      <rect x="280" y="190" width="160" height="118" fill="#22211f" stroke="#5b5750" />
      <rect x="484" y="190" width="160" height="118" fill="#22211f" stroke="#5b5750" />
      <circle cx="156" cy="233" r="18" fill="none" stroke="#f46a34" strokeWidth="2" />
      <path d="M147 233h18m-9-9v18" stroke="#f46a34" strokeWidth="2" />
      <path d="m351 221 18 12-18 12m-9-12h25" fill="none" stroke="#f46a34" strokeWidth="2" />
      <rect x="544" y="216" width="40" height="34" fill="none" stroke="#f46a34" strokeWidth="2" />
      <path d="M544 226h40m-30 0v24m20-24v24" stroke="#f46a34" />
      <text x="96" y="280" fill="#f4f0e9" fontSize="13">A trigger</text>
      <text x="302" y="280" fill="#f4f0e9" fontSize="13">A connected step</text>
      <text x="518" y="280" fill="#f4f0e9" fontSize="13">A clearer hand-off</text>
      <path d="M237 249h41m163 0h41" stroke="#f46a34" strokeWidth="2" strokeDasharray="4 6" />
      <circle cx="258" cy="249" r="3" fill="#f46a34" />
      <circle cx="463" cy="249" r="3" fill="#f46a34" />
      <path d="M76 354h568" stroke="#393835" />
      <text x="76" y="391" fill="#99948a" fontSize="12">MAP THE WORK / CONNECT THE TOOLS / KEEP IT CLEAR</text>
    </svg>
  );
}

function PulseArtwork() {
  return (
    <svg viewBox="0 0 720 480" role="presentation">
      <rect width="720" height="480" fill="#151a19" />
      <circle cx="555" cy="205" r="154" fill="#24332d" />
      <circle cx="555" cy="205" r="114" fill="none" stroke="#617466" strokeOpacity=".38" />
      <circle cx="555" cy="205" r="77" fill="none" stroke="#617466" strokeOpacity=".52" />
      <circle cx="555" cy="205" r="39" fill="#f46a34" />
      <path d="M555 51v308M401 205h308M446 96l218 218M664 96 446 314" stroke="#829384" strokeOpacity=".3" />
      <path d="M78 329 149 304 220 315 291 250 362 271 433 186 504 202 575 127" fill="none" stroke="#f4f0e9" strokeWidth="2" />
      <path d="M78 362 149 337 220 348 291 283 362 304 433 219 504 235 575 160" fill="none" stroke="#f46a34" strokeWidth="3" />
      {[78, 149, 220, 291, 362, 433, 504, 575].map((x, i) => (
        <circle key={x} cx={x} cy={[362, 337, 348, 283, 304, 219, 235, 160][i]} r="4" fill="#f46a34" />
      ))}
      <text x="66" y="72" fill="#aeb6ae" fontSize="12">PERFORMANCE / OVER TIME</text>
      <text x="66" y="112" fill="#f4f0e9" fontSize="30">Notice the signal.</text>
      <text x="66" y="417" fill="#aeb6ae" fontSize="11">SELECTED METRICS · CLEARER CONTEXT · BETTER QUESTIONS</text>
    </svg>
  );
}

function HeroArtwork() {
  return (
    <svg viewBox="0 0 640 610" role="presentation">
      <defs>
        <radialGradient id="hero-haze">
          <stop offset="0" stopColor="#f46a34" stopOpacity=".22" />
          <stop offset="1" stopColor="#f46a34" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="344" cy="297" r="274" fill="url(#hero-haze)" />
      <circle cx="344" cy="297" r="217" fill="none" stroke="#49433d" strokeDasharray="1 9" />
      <circle cx="344" cy="297" r="167" fill="none" stroke="#49433d" />
      <path d="M138 368c59-121 130-179 213-174 69 4 107 49 145 22" fill="none" stroke="#f46a34" strokeWidth="2" />
      <path d="M168 425c45-66 96-98 153-96 67 2 103 52 163 44" fill="none" stroke="#dfd5c9" strokeOpacity=".55" />
      <circle cx="495" cy="216" r="8" fill="#f46a34" />
      <circle cx="321" cy="369" r="6" fill="#f4f0e9" />
      <circle cx="344" cy="297" r="87" fill="#171615" stroke="#81766b" />
      <text x="344" y="288" textAnchor="middle" fill="#f4f0e9" fontSize="31" fontWeight="500">Make</text>
      <text x="344" y="327" textAnchor="middle" fill="#f46a34" fontSize="31" fontWeight="500">it useful.</text>
      <rect x="47" y="118" width="153" height="54" fill="#1d1b19" stroke="#49433d" />
      <circle cx="69" cy="145" r="5" fill="#f46a34" />
      <text x="84" y="150" fill="#d2cbc1" fontSize="11">THINK / CLEARLY</text>
      <rect x="398" y="443" width="189" height="54" fill="#1d1b19" stroke="#49433d" />
      <circle cx="421" cy="470" r="5" fill="#f46a34" />
      <text x="437" y="475" fill="#d2cbc1" fontSize="11">BUILD / WITH INTENT</text>
      <path d="M344 69v20m0 416v20M116 297h20m416 0h20" stroke="#81766b" />
    </svg>
  );
}

export function ProjectArtwork({
  variant,
  className = "",
}: {
  variant: ArtworkVariant;
  className?: string;
}) {
  const artwork = {
    insightflow: <InsightArtwork />,
    clipforge: <ClipArtwork />,
    autoops: <AutoOpsArtwork />,
    pulsetrack: <PulseArtwork />,
    hero: <HeroArtwork />,
  }[variant];

  return (
    <div className={`project-artwork artwork-${variant} ${className}`} aria-hidden="true">
      {artwork}
    </div>
  );
}
