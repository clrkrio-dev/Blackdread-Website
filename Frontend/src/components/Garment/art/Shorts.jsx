import GarmentShell from './GarmentShell';

const BODY = 'M96 62L304 62L332 330L216 330L200 168L184 330L68 330Z';

export default function Shorts() {
  return (
    <GarmentShell d={BODY}>
      {/* waistband and fly */}
      <path className="s-dk" d="M96 62L304 62L307 92L93 92Z" />
      <path className="s-ln" d="M93 92L307 92" />
      <path className="s-ln" d="M200 92L200 168" />
      <path className="s-hl" d="M202 92L202 166" />
      {/* drawcord */}
      <path className="s-cord" d="M188 92C186 118 180 138 176 158M212 92C214 118 220 138 224 158" />
      <rect className="s-aglet" x="172" y="156" width="6" height="12" rx="2" />
      <rect className="s-aglet" x="222" y="156" width="6" height="12" rx="2" />
      {/* cargo pockets */}
      <path className="s-ln" d="M85 196L141 196L141 262L81 262Z" />
      <path className="s-dk" d="M85 196L141 196L141 214L84 214Z" />
      <path className="s-ln" d="M315 196L259 196L259 262L319 262Z" />
      <path className="s-dk" d="M315 196L259 196L259 214L316 214Z" />
      {/* leg hems */}
      <path className="s-dk" d="M68 316L184 316L184 330L68 330Z" />
      <path className="s-dk" d="M216 316L332 316L332 330L216 330Z" />
      {/* folds */}
      <path className="s-ln" d="M150 230C158 262 152 300 158 316M250 230C242 262 248 300 242 316" />
      <path className="s-hl" d="M153 230C161 262 155 300 161 316M253 230C245 262 251 300 245 316" />
    </GarmentShell>
  );
}
