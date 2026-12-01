import Image from 'next/image';

/**
 * Glass tiles drifting behind the hero, bouncing off the edges like a DVD
 * screensaver. Each mark is something real: where he studies, where he
 * interned, what he reads, what he plays, what he researches.
 * The bounce is two CSS animations (.mark-x / .mark-y in globals.css) with
 * different periods, so the path never visibly repeats.
 */
const MARKS = [
  { src: '/images/logos/cspire.png', size: 76, tx: 23, ty: 17 },
  { src: '/images/logos/olemiss.png', size: 84, tx: 29, ty: 13 },
  { src: '/images/logos/chess.png', size: 64, tx: 19, ty: 21 },
  { src: '/images/logos/camus.webp', size: 76, tx: 26, ty: 15, photo: true },
  { src: '/images/logos/neural.png', size: 70, tx: 21, ty: 19 }
];

export default function FloatingMarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden [container-type:size] lg:block"
    >
      {MARKS.map((m, i) => (
        <div
          key={m.src}
          className="mark-x absolute left-0 top-0"
          style={{ '--s': `${m.size}px`, '--tx': `${m.tx}s`, '--ty': `${m.ty}s`, '--i': i } as React.CSSProperties}
        >
          <div
            className="mark-y glass pointer-events-auto grid place-items-center opacity-80 transition-[scale,opacity] duration-300 hover:opacity-100 hover:[scale:1.15]"
            style={{ width: m.size, height: m.size, borderRadius: m.size * 0.28 }}
          >
            {m.photo ? (
              // A photograph fills the tile and is cropped to it.
              <div
                className="relative overflow-hidden"
                style={{ width: m.size * 0.84, height: m.size * 0.84, borderRadius: m.size * 0.21 }}
              >
                <Image src={m.src} alt="" fill sizes="96px" className="object-cover" />
              </div>
            ) : (
              // Logos are white-background files, so they need a white chip to
              // sit on, otherwise they disappear into light glass.
              <div
                className="grid place-items-center bg-white"
                style={{ width: m.size * 0.78, height: m.size * 0.78, borderRadius: m.size * 0.2 }}
              >
                <Image
                  src={m.src}
                  alt=""
                  width={Math.round(m.size * 0.62)}
                  height={Math.round(m.size * 0.62)}
                  className="object-contain"
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
