import './App.css';

// Deterministic subtle background particles (zero runtime JS animation loop)
const PARTICLES = [
  { x: '8%', y: '18%', size: 2, dur: '16s', delay: '-2s', peak: 0.36 },
  { x: '15%', y: '72%', size: 2.5, dur: '19s', delay: '-7s', peak: 0.28 },
  { x: '22%', y: '34%', size: 1.5, dur: '14s', delay: '-4s', peak: 0.32 },
  { x: '28%', y: '86%', size: 2, dur: '21s', delay: '-11s', peak: 0.24 },
  { x: '34%', y: '14%', size: 2.5, dur: '17s', delay: '-9s', peak: 0.34 },
  { x: '41%', y: '62%', size: 1.5, dur: '15s', delay: '-3s', peak: 0.22 },
  { x: '48%', y: '22%', size: 2, dur: '20s', delay: '-13s', peak: 0.26 },
  { x: '56%', y: '80%', size: 2, dur: '18s', delay: '-6s', peak: 0.3 },
  { x: '63%', y: '12%', size: 2.5, dur: '22s', delay: '-15s', peak: 0.34 },
  { x: '68%', y: '48%', size: 1.5, dur: '15s', delay: '-1s', peak: 0.24 },
  { x: '74%', y: '88%', size: 2, dur: '19s', delay: '-8s', peak: 0.28 },
  { x: '81%', y: '26%', size: 2.5, dur: '16s', delay: '-10s', peak: 0.36 },
  { x: '87%', y: '68%', size: 2, dur: '21s', delay: '-5s', peak: 0.3 },
  { x: '92%', y: '38%', size: 1.5, dur: '14s', delay: '-12s', peak: 0.25 },
  { x: '12%', y: '52%', size: 2, dur: '20s', delay: '-14s', peak: 0.26 },
  { x: '89%', y: '14%', size: 2, dur: '17s', delay: '-4s', peak: 0.32 },
  { x: '38%', y: '90%', size: 1.5, dur: '18s', delay: '-9s', peak: 0.22 },
  { x: '59%', y: '28%', size: 2, dur: '23s', delay: '-16s', peak: 0.24 },
  { x: '6%', y: '84%', size: 2, dur: '18s', delay: '-6s', peak: 0.28 },
  { x: '94%', y: '78%', size: 2.5, dur: '20s', delay: '-3s', peak: 0.3 },
];

const COMPASS_TICKS = [0, 45, 90, 135, 180, 225, 270, 315];

function App() {
  return (
    <main className="hero-viewport" aria-label="Technognite Industries Coming Soon">
      {/* Subtle layered midnight-navy to royal-blue ambient depth */}
      <div className="ambient-backdrop" aria-hidden="true" />

      {/* Very subtle floating metallic gold particles */}
      <div className="particles-layer" aria-hidden="true">
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className="particle"
            style={{
              '--x': p.x,
              '--y': p.y,
              '--size': `${p.size}px`,
              '--dur': p.dur,
              '--delay': p.delay,
              '--peak': p.peak,
            }}
          />
        ))}
      </div>

      {/* Centered Single-Screen Hero */}
      <section className="hero-content">
        <div className="logo-stage-wrapper">
          {/* Delicate orbital lines inspired by the logo's 8-spoke wheel geometry */}
          <svg
            className="orbital-geometry"
            viewBox="0 0 800 800"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="orbitalFade" cx="50%" cy="50%" r="50%">
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
              <mask id="orbitalRadialMask">
                <circle cx="400" cy="400" r="395" fill="url(#orbitalFade)" />
              </mask>
            </defs>

            <g mask="url(#orbitalRadialMask)">
              {/* Outer slow-rotating segmented orbital ring */}
              <g className="orbit-cw">
                <circle
                  cx="400"
                  cy="400"
                  r="364"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1.2"
                  strokeDasharray="6 14"
                  opacity="0.58"
                />
                <circle
                  cx="400"
                  cy="400"
                  r="322"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1.1"
                  strokeDasharray="110 24 22 24"
                  opacity="0.52"
                />
                {COMPASS_TICKS.map((deg) => (
                  <g key={deg} transform={`rotate(${deg} 400 400)`}>
                    <line
                      x1="400"
                      y1="26"
                      x2="400"
                      y2="54"
                      stroke="#C9A45C"
                      strokeWidth="1.2"
                      opacity="0.62"
                    />
                    <circle
                      cx="400"
                      cy="78"
                      r="2.6"
                      fill="#C9A45C"
                      opacity="0.72"
                    />
                  </g>
                ))}
              </g>

              {/* Inner counter-rotating precision orbital ring */}
              <g className="orbit-ccw">
                <circle
                  cx="400"
                  cy="400"
                  r="278"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1.1"
                  strokeDasharray="72 18 8 18"
                  opacity="0.62"
                />
                <circle
                  cx="400"
                  cy="400"
                  r="246"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="0.9"
                  opacity="0.38"
                />
              </g>
            </g>
          </svg>

          {/* Gentle breathing golden light behind the logo */}
          <div className="golden-halo" aria-hidden="true" />

          {/* Official Logo on clean pure-white presentation stage */}
          <div className="logo-plaque">
            <img
              src="/technognite-logo.svg"
              alt="Technognite Industries Pvt Ltd"
              width="1024"
              height="1024"
              decoding="async"
              fetchPriority="high"
              className="official-logo"
            />
          </div>
        </div>

        <div className="copy-block">
          <h1 className="headline">COMING SOON</h1>
          <div className="gold-accent-line" aria-hidden="true" />
          <p className="tagline">Something innovative is on its way.</p>
        </div>
      </section>

      <footer className="hero-footer">
        <p>© 2026 Technognite Industries Pvt Ltd. All Rights Reserved.</p>
      </footer>
    </main>
  );
}

export default App;
