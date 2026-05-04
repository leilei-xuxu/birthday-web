// anniversary.jsx — 6-year marker + final candles moment

function Anniversary() {
  return (
    <section id="anniv" className="sec" style={{
      background: 'var(--bg-2)',
    }}>
      <div className="sec-label">six years</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px' }}>
        2020 · 4 · 24
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 22 }}>
        我们结婚整整六年了。
      </p>

      <div className="paper" style={{
        background: 'linear-gradient(180deg, var(--paper) 0%, #FBEFE2 100%)',
        textAlign: 'center',
        padding: '32px 22px',
      }}>
        <div className="h-en" style={{ fontSize: 18, color: 'var(--rose-deep)' }}>
          six years married, twelve years known
        </div>
        <div style={{
          margin: '18px auto',
          width: 120, height: 120,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            border: '2px solid var(--rose-deep)',
            borderRadius: '50%',
            opacity: 0.3,
          }} />
          <div style={{
            position: 'absolute', inset: 12,
            border: '1px solid var(--rose-deep)',
            borderRadius: '50%',
            opacity: 0.5,
          }} />
          <div className="h-display" style={{ fontSize: 60, color: 'var(--rose-deep)' }}>
            6
          </div>
        </div>
        <p style={{ color: 'var(--ink-2)', fontSize: 15 }}>
          在迈阿密做朋友的五年，<br />
          加上结婚的六年，<br />
          一共十一年的"我们" ——<br />
          再加上 2014 年第一次见面，<br />
          整整 <b style={{ color: 'var(--rose-deep)' }}>十二年</b>。
        </p>
      </div>
    </section>
  );
}

function Candles() {
  const [blown, setBlown] = React.useState(false);

  return (
    <section id="wish" className="sec" style={{
      background: 'linear-gradient(180deg, var(--bg-2) 0%, #2A2018 100%)',
      color: '#F5E9DC',
      paddingTop: 60, paddingBottom: 80,
      transition: 'background 1.2s ease',
    }}>
      <div className="sec-label" style={{ color: '#E8A6A1' }}>make a wish</div>
      <h2 className="h-display" style={{
        fontSize: 36, margin: '0 0 6px',
        color: '#F5E9DC',
      }}>
        许个愿吧
      </h2>
      <p style={{ color: '#D8C7A8', marginBottom: 30 }}>
        闭上眼睛，想一个，<br />
        然后轻轻吹一下蜡烛。
      </p>

      {/* Cake */}
      <div style={{
        margin: '0 auto',
        width: 240, height: 220,
        position: 'relative',
      }}>
        {/* candles */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 30 + i * 32;
          return (
            <div key={i} style={{
              position: 'absolute', left: x, top: 10,
              width: 6, height: 50,
              background: 'linear-gradient(180deg, #F5E9DC 0%, #E8A6A1 100%)',
              borderRadius: 2,
            }}>
              {!blown && (
                <div style={{
                  position: 'absolute', top: -18, left: -5,
                  width: 16, height: 22,
                  background: 'radial-gradient(ellipse at 50% 80%, #FFE08A 0%, #E8A256 50%, transparent 70%)',
                  borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                  animation: `flicker ${1 + (i % 3) * 0.2}s ease-in-out infinite`,
                  filter: 'blur(0.5px)',
                  opacity: 0.95,
                }} />
              )}
              {!blown && (
                <div style={{
                  position: 'absolute', top: -34, left: -14,
                  width: 34, height: 34,
                  background: 'radial-gradient(circle, rgba(255,224,138,0.4) 0%, transparent 60%)',
                  pointerEvents: 'none',
                }} />
              )}
            </div>
          );
        })}

        {/* cake top */}
        <div style={{
          position: 'absolute', top: 60, left: 10,
          width: 220, height: 22,
          background: 'linear-gradient(180deg, #FFFAF3 0%, #F5E9DC 100%)',
          borderRadius: '8px 8px 4px 4px',
          boxShadow: '0 2px 0 rgba(0,0,0,0.1)',
        }} />
        {/* drips */}
        <div style={{
          position: 'absolute', top: 78, left: 10,
          width: 220, height: 14,
          background: '#FFFAF3',
          borderRadius: '0 0 14px 14px',
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 92% 50%, 80% 100%, 65% 60%, 50% 100%, 35% 55%, 22% 100%, 8% 60%, 0 100%)',
        }} />
        {/* layer 1 */}
        <div style={{
          position: 'absolute', top: 90, left: 10,
          width: 220, height: 50,
          background: 'linear-gradient(180deg, #E8A6A1 0%, #C97064 100%)',
          borderRadius: '4px',
        }}>
          <div style={{
            position: 'absolute', top: 18, left: 0, right: 0,
            textAlign: 'center', color: '#FDF6EA',
            fontFamily: 'var(--font-script)', fontSize: 16,
            letterSpacing: '0.1em',
          }}>
            ❀ 序哥 · 36 ❀
          </div>
        </div>
        {/* layer 2 */}
        <div style={{
          position: 'absolute', top: 142, left: 24,
          width: 192, height: 60,
          background: 'linear-gradient(180deg, #E0B36A 0%, #B8853F 100%)',
          borderRadius: '4px',
        }} />
        {/* plate */}
        <div style={{
          position: 'absolute', top: 200, left: 0,
          width: 240, height: 14,
          background: '#3A2F26',
          borderRadius: '50%',
          boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
        }} />
      </div>

      <div style={{ textAlign: 'center', marginTop: 28 }}>
        {!blown ? (
          <button className="btn" onClick={() => setBlown(true)} style={{
            background: '#F5E9DC', color: '#2A2018',
            boxShadow: '0 6px 18px rgba(245,233,220,0.3)',
          }}>
            轻轻吹一下 →
          </button>
        ) : (
          <div className="reveal in">
            <div className="h-display" style={{
              fontSize: 32, color: '#E8A6A1', marginBottom: 8,
            }}>
              愿你
            </div>
            <p style={{ color: '#F5E9DC', maxWidth: 300, margin: '0 auto', fontSize: 16, lineHeight: 1.9 }}>
              身体健康，<br />
              工作顺心，<br />
              篮球场上一直有你最爱的位置，<br />
              耳机里一直有最对的歌。<br />
              ——<br />
              而我和阿迪，<br />
              永远在你回家的路上。
            </p>
          </div>
        )}
      </div>

      <div style={{
        textAlign: 'center', marginTop: 40,
        color: '#A89376', fontFamily: 'var(--font-mono)', fontSize: 10,
        letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        a tiny site by your wife · 2026.5.6
      </div>
    </section>
  );
}

window.Anniversary = Anniversary;
window.Candles = Candles;
