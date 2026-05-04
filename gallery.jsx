// gallery.jsx — Photo gallery (with unlock gate), letter, video from 阿迪

function Gallery() {
  const albumSources = [
    'photos/web-IMG_8074.jpg',
    'photos/web-IMG_6980.jpg',
    'photos/web-d16acf45097b6f6769e5db11308e475d.jpg',
    'photos/web-66dd1935bb38399ce4f59a16644b7756.jpg',
    'photos/web-IMG_0250.jpg',
    'photos/web-e463991bc56663b7e614067ff3629d84.jpg',
    'photos/web-IMG_4730.jpg',
    'photos/web-IMG_9670.jpg',
    'photos/web-f0938c521b7b0d03e048a4b7c5fed092.jpg',
    'photos/web-IMG_7074.jpg',
    'photos/web-IMG_6692.jpg',
    'photos/web-IMG_1470.jpg',
    'photos/web-IMG_5868.jpg',
    'photos/web-IMG_8508.jpg',
    'photos/web-IMG_5274.jpg',
    'photos/web-IMG_3743.jpg',
    'photos/web-IMG_1752.jpg',
    'photos/web-e9d9d825as4d43aa4a34ea468a5102ba.jpg',
    'photos/web-IMG_8153.jpg',
    'photos/web-094f3feecf1288cd81206c19367d48f2.jpg',
    'photos/web-123.jpg',
    'photos/web-547418f7b3fa0f2bebb1362872b5d907.jpg',
    'photos/web-6360acc2c2ef848f790b4fb399b2d26a.jpg',
    'photos/web-8e75d5a44f086a9cee41c6553ef9f2aa.jpg',
    'photos/web-IMG_0432.jpg',
    'photos/web-IMG_0651.jpg',
    'photos/web-IMG_1472.jpg',
    'photos/web-IMG_1482.jpg',
    'photos/web-IMG_1536.jpg',
    'photos/web-IMG_1617.jpg',
    'photos/web-IMG_1828.jpg',
    'photos/web-IMG_1856.jpg',
    'photos/web-IMG_2226.jpg',
    'photos/web-IMG_2971.jpg',
    'photos/web-IMG_3397.jpg',
    'photos/web-IMG_3690.jpg',
    'photos/web-IMG_4203.jpg',
    'photos/web-IMG_4490.jpg',
    'photos/web-IMG_4678.jpg',
    'photos/web-IMG_5050.jpg',
    'photos/web-IMG_5213.jpg',
    'photos/web-IMG_5215.jpg',
    'photos/web-IMG_5247.jpg',
    'photos/web-IMG_5614.jpg',
    'photos/web-IMG_5903.jpg',
    'photos/web-IMG_5941.jpg',
    'photos/web-IMG_5993.jpg',
    'photos/web-IMG_6696.jpg',
    'photos/web-IMG_7173.jpg',
    'photos/web-IMG_7312.jpg',
    'photos/web-IMG_7365.jpg',
    'photos/web-IMG_7865.jpg',
    'photos/web-IMG_7890.jpg',
    'photos/web-IMG_8212.jpg',
    'photos/web-IMG_8638.jpg',
    'photos/web-IMG_8756.jpg',
    'photos/web-IMG_8805.jpg',
    'photos/web-IMG_9058.jpg',
    'photos/web-IMG_9629.jpg',
    'photos/web-IMG_9783.jpg',
  ];

  const publicCells = albumSources.map((src, i) => ({
    label: `我们 · ${i + 1}`,
    src,
    objectPosition: src.includes('web-IMG_5274') ? 'center 70%' : 'center center',
    shape: ['hero', 'tall', 'sq', 'wide', 'sq', 'tall', 'mini', 'sq', 'wide', 'mini'][i % 10],
  }));

  const renderSilhouettePoster = (cells) => (
    <div className="silhouette-poster">
      <div className="silhouette-grid">
        {cells.map((c, i) => (
          <div key={i} className={`silhouette-tile ${c.shape}`}>
            <img src={c.src} alt={c.label} style={{ objectPosition: c.objectPosition }} />
          </div>
        ))}
      </div>
      <div className="silhouette-title">
        <span>2014 → 2026</span>
        <b>我们的好多好多瞬间</b>
      </div>
    </div>
  );

  return (
    <section id="photos" className="sec" style={{ background: 'var(--bg-2)' }}>
      <div className="sec-label">photo album</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px' }}>
        十二年的快门
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 24 }}>
        2014 → 2026 · 一些我最喜欢的瞬间
      </p>

      {renderSilhouettePoster(publicCells)}

      <p style={{ textAlign: 'center', marginTop: 22, color: 'var(--ink-3)', fontSize: 12 }}>
        ✦ 还有好多好多，留给我们慢慢看 ✦
      </p>
    </section>
  );
}

function Travels() {
  const places = [
    { name: 'Japan', en: 'Japan', y: '2021', tag: 'tall', src: 'photos/web-f0938c521b7b0d03e048a4b7c5fed092.jpg' },
    { name: 'Thailand', en: 'Thailand', y: '2022', tag: 'sq', src: 'photos/web-IMG_7074.jpg' },
    { name: 'Hong Kong', en: 'Hong Kong', y: '2022', tag: 'sq', src: 'photos/web-IMG_6692.jpg' },
    { name: '深圳', en: 'Shenzhen', y: '2023', tag: 'wide', src: 'photos/web-IMG_1470.jpg' },
    { name: '北京', en: 'Beijing', y: '2023', tag: 'sq', src: 'photos/web-IMG_5868.jpg' },
    { name: '贵州', en: 'Guizhou', y: '2023', tag: 'sq', src: 'photos/web-IMG_8508.jpg' },
    { name: '海南', en: 'Hainan', y: '2023', tag: 'wide', src: 'photos/web-IMG_5274.jpg' },
    { name: '莫干山', en: 'Moganshan', y: '2024', tag: 'sq', src: 'photos/web-IMG_3743.jpg' },
    { name: '杭州', en: 'Hangzhou', y: '2024', tag: 'sq', src: 'photos/web-IMG_1752.jpg' },
    { name: '桂林', en: 'Guilin', y: '2024', tag: 'wide', src: 'photos/web-e9d9d825as4d43aa4a34ea468a5102ba.jpg' },
    { name: '南昌', en: 'Nanchang', y: '2025', tag: 'sq', src: 'photos/web-IMG_8153.jpg' },
  ];

  return (
    <section id="travels" className="sec" style={{
      background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)',
    }}>
      <div className="sec-label">our adventures</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px' }}>
        我们去过的地方
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 4 }}>
        创造了好多回忆，<br />
        飞过的航班、看过的海、走错的路。
      </p>
      <p className="mono" style={{ color: 'var(--rose-deep)', marginBottom: 22 }}>
        听蕾蕾保平安 · since forever
      </p>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, gridAutoFlow: 'dense',
      }}>
        {places.map((p, i) => {
          const aspect = p.tag === 'tall' ? '3/4' : p.tag === 'wide' ? '2/1' : '1/1';
          const colspan = p.tag === 'wide' ? 'span 2' : 'span 1';
          return (
            <div key={i} style={{ gridColumn: colspan, position: 'relative' }}>
              <div className="ph photo-cell" style={{ aspectRatio: aspect, padding: 0 }}>
                <img src={p.src} alt={p.name} />
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  textTransform: 'none', letterSpacing: 0,
                  background: 'linear-gradient(180deg, rgba(58,47,38,0.04) 0%, rgba(58,47,38,0.54) 100%)',
                  color: '#FFFAF3',
                }}>
                  <div className="h-display" style={{
                    fontSize: 26, color: '#FFFAF3',
                    textShadow: '0 2px 8px rgba(0,0,0,0.38)',
                  }}>{p.name}</div>
                  <div className="h-en" style={{ fontSize: 14, color: '#F5D1C8' }}>
                    {p.en}
                  </div>
                  <div className="mono" style={{ marginTop: 2, color: '#FFFAF3' }}>{p.y}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="paper" style={{ marginTop: 22, padding: '14px 16px' }}>
        <div className="paper-tape" style={{ background: 'rgba(224,179,106,0.55)' }} />
        <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-2)' }}>
          每一次出发都是你在查攻略，<br />
          每一次迷路都是因为你 <i>没</i> 听蕾蕾。<br />
          但每一段路，因为有你才像旅行 ❀
        </p>
      </div>
    </section>
  );
}

function Letter() {
  const [unlocked, setUnlocked] = React.useState(() => {
    try { return localStorage.getItem('xx_letter_unlocked') === '1'; } catch { return false; }
  });
  const [opened, setOpened] = React.useState(false);
  const [canOpenFallback, setCanOpenFallback] = React.useState(false);

  const unlockLetter = React.useCallback(() => {
    setUnlocked(true);
    try { localStorage.setItem('xx_letter_unlocked', '1'); } catch {}
  }, []);

  React.useEffect(() => {
    const onUnlock = () => unlockLetter();
    window.addEventListener('xx-unlock', onUnlock);
    return () => window.removeEventListener('xx-unlock', onUnlock);
  }, [unlockLetter]);

  React.useEffect(() => {
    if (unlocked) return;
    const timer = setTimeout(() => setCanOpenFallback(true), 60000);
    const onFallback = () => setCanOpenFallback(true);
    window.addEventListener('xx-letter-fallback', onFallback);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('xx-letter-fallback', onFallback);
    };
  }, [unlocked]);

  return (
    <section id="letter" className="sec">
      <div className="sec-label">a letter for you</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px' }}>
        给我最爱的人
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 22 }}>
        {unlocked
          ? '通关解锁 · 请慢慢看'
          : '这封信被时间龙锁住了 —— 通关游戏才能打开。'}
      </p>

      {!unlocked && (
        <LockedEnvelope canOpenFallback={canOpenFallback} onFallbackOpen={unlockLetter} />
      )}

      {unlocked && !opened && (
        <ClosedEnvelope onOpen={() => setOpened(true)} />
      )}

      {unlocked && opened && (
        <OpenedLetter />
      )}
    </section>
  );
}

function LockedEnvelope({ canOpenFallback, onFallbackOpen }) {
  return (
    <div style={{ position: 'relative' }}>
      {/* envelope shape */}
      <div style={{
        position: 'relative',
        margin: '0 auto',
        maxWidth: 320,
        aspectRatio: '4/3',
        background: 'linear-gradient(180deg, #F5DCD0 0%, #E8C5B5 100%)',
        borderRadius: 8,
        boxShadow: '0 14px 32px rgba(58,47,38,0.18), inset 0 0 0 1px rgba(255,255,255,0.4)',
        overflow: 'hidden',
        filter: 'saturate(0.7) brightness(0.92)',
      }}>
        {/* envelope flap */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '55%',
          background: 'linear-gradient(180deg, #EDC9B8 0%, #D9AC97 100%)',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        }} />
        {/* wax seal w/ lock */}
        <div style={{
          position: 'absolute', left: '50%', top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 70, height: 70, borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #C97064 0%, #8C3F36 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.25), inset 0 -3px 6px rgba(0,0,0,0.2)',
          border: '2px solid #6B2F28',
        }}>
          <span style={{ fontSize: 28 }}>🔒</span>
        </div>
        {/* corner stamp */}
        <div className="mono" style={{
          position: 'absolute', top: 10, right: 10,
          color: 'var(--ink-3)', fontSize: 9,
          border: '1px dashed var(--ink-3)',
          padding: '3px 6px', borderRadius: 3,
          opacity: 0.7,
        }}>
          to · 序哥
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 22 }}>
        <button className="btn" onClick={() => {
          document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          打败时间龙 · 拿到这封信 →
        </button>
        <div className="mono" style={{ marginTop: 12, color: 'var(--ink-3)' }}>
          unlock by beating memory quest
        </div>
        {canOpenFallback && (
          <button className="btn btn-ghost" onClick={onFallbackOpen} style={{
            marginTop: 16,
            fontSize: 15,
            padding: '10px 16px',
          }}>
            蕾蕾偷偷给你开门 →
          </button>
        )}
      </div>
    </div>
  );
}

function ClosedEnvelope({ onOpen }) {
  return (
    <div>
      <div onClick={onOpen} style={{
        position: 'relative',
        margin: '0 auto',
        maxWidth: 320,
        aspectRatio: '4/3',
        background: 'linear-gradient(180deg, #F5DCD0 0%, #E8C5B5 100%)',
        borderRadius: 8,
        boxShadow: '0 14px 32px rgba(201,112,100,0.25), inset 0 0 0 1px rgba(255,255,255,0.4)',
        overflow: 'hidden',
        cursor: 'pointer',
        animation: 'pulse-soft 2.4s ease-in-out infinite',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '55%',
          background: 'linear-gradient(180deg, #EDC9B8 0%, #D9AC97 100%)',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        }} />
        <div style={{
          position: 'absolute', left: '50%', top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 70, height: 70, borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #E8A6A1 0%, #C97064 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(201,112,100,0.4)',
          border: '2px solid #8C3F36',
          color: '#FDF6EA',
          fontFamily: 'var(--font-script)',
          fontSize: 28,
        }}>
          蕾
        </div>
        <div className="mono" style={{
          position: 'absolute', top: 10, right: 10,
          color: 'var(--rose-deep)', fontSize: 9,
          border: '1px dashed var(--rose-deep)',
          padding: '3px 6px', borderRadius: 3,
        }}>
          to · 序哥 ✓
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 22 }}>
        <div className="h-display" style={{ fontSize: 22, color: 'var(--rose-deep)' }}>
          ✦ 已解锁 ✦
        </div>
        <button className="btn" onClick={onOpen} style={{ marginTop: 12 }}>
          拆开信封 →
        </button>
      </div>
    </div>
  );
}

function OpenedLetter() {
  return (
    <div className="reveal in" style={{ animation: 'none' }}>
      <div className="paper" style={{
        background:
          'repeating-linear-gradient(180deg, transparent 0 31px, rgba(184,133,63,0.12) 31px 32px), var(--paper)',
      }}>
        <div className="paper-tape" />
        <div className="h-script" style={{ fontSize: 26, color: 'var(--rose-deep)', marginBottom: 14 }}>
          序哥：
        </div>
        <p style={{ fontSize: 16, color: 'var(--ink)', marginBottom: 14 }}>
          想了很久要写什么，可一坐下来又什么都写不出来。<br />
          十二年了——从你在迈阿密第一次跟我说话，到现在阿迪已经会喊你"爸爸"。
        </p>
        <p style={{ fontSize: 16, color: 'var(--ink)', marginBottom: 14 }}>
          谢谢你做了五年我的朋友，再做了一辈子的我的人。<br />
          谢谢你把"听蕾蕾保平安"当成人生信条 :)
        </p>
        <p style={{ fontSize: 16, color: 'var(--ink)', marginBottom: 14 }}>
          今年的生日礼物有点不一样：<br />
          一个网站、一封信、一段阿迪录的话、一个小游戏，<br />
          全是悄悄做的——你拿到这封信，是因为你真的打败了时间龙。
        </p>
        <p style={{ fontSize: 16, color: 'var(--ink)', marginBottom: 8 }}>
          我爱你，今年、明年、以后的每一年。
        </p>
        <div style={{ textAlign: 'right', marginTop: 18 }}>
          <span className="h-script" style={{ fontSize: 22, color: 'var(--rose-deep)' }}>
            —— 蕾蕾
          </span><br />
          <span className="h-en" style={{ fontSize: 16, color: 'var(--ink-3)' }}>
            with all my love, always
          </span>
        </div>
      </div>
    </div>
  );
}

function AdiVideo() {
  return (
    <section id="adi" className="sec" style={{ background: 'var(--cream)' }}>
      <div className="sec-label">from 阿迪</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px' }}>
        阿迪有话对你说
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 22 }}>
        两岁半的小录音师，作品是一句"爸爸我爱你"。
      </p>

      <div className="paper" style={{ padding: 14, position: 'relative' }}>
        <div className="paper-tape" style={{ background: 'rgba(168,192,160,0.55)' }} />

        <div style={{
          aspectRatio: '9/16',
          maxHeight: 460,
          margin: '6px auto 8px',
          maxWidth: 280,
          background: '#15110C',
          borderRadius: 14,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 10px 28px rgba(58,47,38,0.25)',
        }}>
          <video
            src="media/adi-love-dad.mp4"
            controls
            playsInline
            preload="metadata"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
              background: '#15110C',
            }}
          />
        </div>

        <div style={{
          textAlign: 'center', fontSize: 13, color: 'var(--ink-3)',
          padding: '6px 0',
        }}>
          —— 阿迪录的，第 17 次才录成功
        </div>
      </div>
    </section>
  );
}

window.Gallery = Gallery;
window.Travels = Travels;
window.Letter = Letter;
window.AdiVideo = AdiVideo;
