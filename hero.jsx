// hero.jsx — Hero with layered fading photo bg, countdown

const COUPLE_PHOTOS = [
  'photos/web-IMG_8074.jpg',
  'photos/web-IMG_6980.jpg',
];

const HERO_LAYERS = [
  { caption: '我们 · 1', src: COUPLE_PHOTOS[0], bg: 'linear-gradient(135deg, #F5C99C 0%, #E89A7A 60%, #C97064 100%)' },
  { caption: '我们 · 2', src: COUPLE_PHOTOS[1], bg: 'linear-gradient(160deg, #6E2A3F 0%, #C97064 50%, #E0B36A 100%)' },
];

function LayeredBackdrop() {
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % HERO_LAYERS.length), 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {HERO_LAYERS.map((l, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          background: l.bg,
          opacity: i === idx ? 0.82 : 0,
          transition: 'opacity 1.6s ease',
        }}>
          <img src={l.src} alt="" style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            filter: 'saturate(1.08) contrast(1.05)',
            opacity: 1,
          }} />
        </div>
      ))}
      {HERO_LAYERS.map((l, i) => (
        <div key={'p' + i} style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          width: 200, height: 240,
          marginLeft: -100, marginTop: -120,
          background: l.bg,
          borderRadius: 12,
          boxShadow: '0 20px 50px rgba(58,47,38,0.35), inset 0 0 0 6px #FFFAF3, inset 0 0 0 7px rgba(58,47,38,0.15)',
          transform: i === idx
            ? `rotate(${(i % 2 === 0 ? -1 : 1) * 3}deg) scale(1)`
            : `rotate(${(i % 2 === 0 ? -8 : 8)}deg) scale(0.9)`,
          opacity: i === idx ? 0.58 : 0,
          transition: 'opacity 1.6s ease, transform 1.6s ease',
          filter: 'saturate(1.05)',
        }}>
          <img src={l.src} alt="" style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            display: 'block',
          }} />
          <div style={{
            position: 'absolute', bottom: 12, left: 0, right: 0,
            textAlign: 'center', color: '#FFFAF3',
            fontFamily: 'ui-monospace, monospace', fontSize: 9,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            opacity: 0.85,
          }}>
            {l.caption}
          </div>
        </div>
      ))}
      {/* paper-grain overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(251,243,236,0.52) 0%, rgba(251,243,236,0.38) 45%, rgba(251,243,236,0.6) 100%)',
      }} />
    </div>
  );
}

function Hero() {
  return (
    <section className="sec" style={{
      paddingTop: 64, paddingBottom: 56,
      position: 'relative',
      background: 'var(--bg)',
      overflow: 'hidden',
      minHeight: 620,
    }}>
      <LayeredBackdrop />

      <div style={{ position: 'relative', textAlign: 'center', zIndex: 2 }}>
        <div className="mono" style={{
          marginBottom: 18,
          color: '#4F4036',
          fontWeight: 700,
          textShadow: '0 1px 3px rgba(255,250,243,0.9), 0 0 10px rgba(255,250,243,0.8)',
        }}>2026 · 05 · 06</div>

        <div className="h-en" style={{
          fontSize: 22, color: '#A83D35', marginBottom: 6,
          fontWeight: 600,
          textShadow: '0 1px 3px rgba(255,250,243,0.95), 0 0 12px rgba(255,250,243,0.85)',
        }}>
          happy birthday, my love
        </div>

        <h1 className="h-display" style={{
          fontSize: 'clamp(48px, 13vw, 64px)',
          margin: '4px 0 6px',
          color: 'var(--ink)',
          textShadow: '0 1px 2px rgba(255,250,243,0.6)',
        }}>
          序哥
        </h1>
        <h2 className="h-script" style={{
          fontSize: 'clamp(38px, 11vw, 52px)',
          margin: '0 0 8px',
          color: '#B6463C',
          fontWeight: 700,
          textShadow: '0 2px 4px rgba(255,250,243,0.95), 0 0 12px rgba(255,250,243,0.72)',
        }}>
          生日快乐
        </h2>
        <div className="mono" style={{ color: 'var(--ink-2)', marginBottom: 22 }}>
          1990·5·6 → 2026·5·6
        </div>

        <p style={{
          maxWidth: 320, margin: '0 auto 28px',
          color: 'var(--ink)', fontSize: 15.5, lineHeight: 1.85,
          background: 'rgba(255,250,243,0.7)',
          backdropFilter: 'blur(4px)',
          padding: '12px 16px', borderRadius: 12,
        }}>
          这个小小的网站，<br />
          是我和阿迪偷偷为你准备的<br />
          礼物 ❀
        </p>

        <div style={{ marginTop: 28 }}>
          <button className="btn" onClick={() => {
            document.getElementById('story')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}>
            打开礼物 →
          </button>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
