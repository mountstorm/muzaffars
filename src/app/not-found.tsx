import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found' };

// "404" drawn in knights on the homepage's hatched board.
const ROWS = [
  '.............',
  '.N.N.NNN.N.N.',
  '.N.N.N.N.N.N.',
  '.NNN.N.N.NNN.',
  '...N.N.N...N.',
  '...N.NNN...N.',
  '.............'
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;1,400&family=Grenze+Gotisch:wght@500&display=swap');
@font-face{font-family:Chess;src:url(/knight/pieces.ttf)}
body:has(.lost)>header,body:has(.lost)>footer,body:has(.lost)>.ambient{display:none}
.lost{--paper:#FAF6ED;--line:#00040D;--hatch:#48494F;--size:min(100vw - 40px,860px,max(320px,(100dvh - 275px)*1.857));min-height:100dvh;display:flex;flex-direction:column;background:var(--paper);color:var(--line);font:20px/1.3 Alegreya,Georgia,serif}
.dark .lost{--paper:#00040D;--line:#FAF6ED;--hatch:#C4C1BA}
.lost a{color:inherit;text-underline-offset:5px}
.lost .who{align-self:flex-start;padding:22px 5vw;font-size:clamp(22px,2.3vw,36px);line-height:1;letter-spacing:-.02em;text-decoration:none}
.lost .mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:0 20px 48px;text-align:center}
.lost .grid{display:grid;grid-template:repeat(7,1fr)/repeat(13,1fr);width:var(--size);aspect-ratio:13/7;outline:1px solid var(--line);font:calc(var(--size)/13*.8)/1 Chess}
.lost .grid span{display:grid;place-items:center;min-width:0;min-height:0}
.lost .grid .dk{background:repeating-linear-gradient(132deg,transparent 0 2px,var(--hatch) 2px 2.85px,transparent 2.85px 4px)}
.lost .grid b{font-weight:400;-webkit-text-stroke:calc(var(--size)*.004) var(--paper);paint-order:stroke fill;animation:land .35s ease-out backwards;animation-delay:calc(var(--i)*28ms)}
.lost h1{font:500 clamp(34px,5vw,52px)/1 'Grenze Gotisch',Alegreya,serif;letter-spacing:-.01em;margin:0}
.lost p{margin:0;display:flex;gap:26px;justify-content:center}
.lost p a{min-height:44px;display:grid;place-items:center}
@keyframes land{from{opacity:0;transform:translateY(-60%) scale(1.25)}}
@media(prefers-reduced-motion:reduce){.lost .grid b{animation:none}}
`;

export default function NotFound() {
  let i = 0;
  return (
    <div className="lost">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a className="who" href="/">
        Muzaffar <em>Khaydarov</em>
      </a>
      <div className="mid">
        <div
          className="grid"
          role="img"
          aria-label="404, spelled out in knights on a chessboard"
        >
          {ROWS.flatMap((row, r) =>
            row.split('').map((cell, c) => (
              <span
                key={`${r}-${c}`}
                className={(r + c) % 2 ? 'dk' : undefined}
              >
                {cell === 'N' && (
                  <b style={{ '--i': i++ } as React.CSSProperties}>
                    {'\u265e'}
                  </b>
                )}
              </span>
            ))
          )}
        </div>
        <h1>Page not found</h1>
        <p>
          <a href="/">Back to the board</a>
          <a href="/#projects">Projects</a>
          <a href="/resume">Resume</a>
        </p>
      </div>
    </div>
  );
}
