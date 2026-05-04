// game.jsx — Memory Quest game shell with rich React-side chrome
// (boss intro, stage transition, upgrade pick, HUD, win/lose, curtain unlock)

const STAGES = [
  { ch: 'ROUND 1', nm: '球场之王', sub: '第一回合 · 篮球来袭' },
  { ch: 'ROUND 2', nm: '球场之王', sub: '第二回合 · 更快一点' },
  { ch: 'ROUND 3', nm: '球场之王', sub: '第三回合 · 守住球场' },
  { ch: 'ROUND 4', nm: '方少爷', sub: '第一回合 · 奶茶预警' },
  { ch: 'ROUND 5', nm: '方少爷', sub: '第二回合 · 奶茶加量' },
  { ch: 'ROUND 6', nm: '方少爷', sub: '第三回合 · 最后一杯' },
  { ch: 'FINAL BOSS', nm: '从前的自己', sub: '打败他，游戏结束' },
];

const BOSSES = {
  oldself: {
    label: 'FINAL BOSS',
    name: '从前的自己 · Old Bachelor',
    stage: '遇见蕾蕾以前的你',
    flavor: '"打败那个还没遇见我的你，回家。"',
    color: '#3A2F26',
  },
};

const UPGRADES = [
  { id: 'shield', ic: '🛡', nm: '听蕾蕾的话', ds: '护身时间 +50%' },
  { id: 'arrow', ic: '🏹', nm: '阿迪的箭', ds: '爱心子弹翻倍加速' },
  { id: 'magnet', ic: '💞', nm: '十二年默契', ds: '拾取范围扩大' },
  { id: 'ring', ic: '💍', nm: '婚戒护体', ds: '每章满血开局' },
  { id: 'speed', ic: '✦', nm: '6 年默契', ds: '移动速度 +25%' },
  { id: 'heal', ic: '❤', nm: '蕾蕾的拥抱', ds: '回 2 颗心' },
];

function GameSection() {
  const [started, setStarted] = React.useState(false);
  const [hud, setHud] = React.useState({ stage: 1, hp: 5, maxHp: 5, packages: 0, level: 1 });
  const [bossCard, setBossCard] = React.useState(null);
  const [stageBanner, setStageBanner] = React.useState(null);
  const [upgrades, setUpgrades] = React.useState(null);
  const [toasts, setToasts] = React.useState([]);
  const [endScreen, setEndScreen] = React.useState(null); // {win:true|false, time, packages}

  React.useEffect(() => {
    if (!started) return;
    if (window.__phaserGame) return;

    window.__game = {
      onHud: (h) => setHud((p) => ({ ...p, ...h })),
      onBossIntro: (key) => {
        setBossCard(BOSSES[key]);
        setTimeout(() => setBossCard(null), 2400);
      },
      onStageBanner: (i) => {
        setStageBanner(STAGES[i]);
        setTimeout(() => setStageBanner(null), 1600);
      },
      onUpgradePick: (cb) => {
        // pick 3 random upgrades
        const shuffled = [...UPGRADES].sort(() => Math.random() - 0.5).slice(0, 3);
        setUpgrades({ items: shuffled, cb });
      },
      onToast: (msg) => {
        const id = Date.now() + Math.random();
        setToasts((t) => [...t, { id, msg }]);
        setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 1700);
      },
      onWin: (s) => setEndScreen({ win: true, ...s }),
      onLose: (s) => {
        setEndScreen({ win: false, ...s });
        try { window.dispatchEvent(new CustomEvent('xx-letter-fallback')); } catch {}
      },
      onRestart: null,
    };

    window.bootMemoryQuest('phaser-root');
  }, [started]);

  const pickUpgrade = (u) => {
    upgrades.cb(u.id);
    setUpgrades(null);
  };

  const restart = () => {
    setEndScreen(null);
    setHud({ stage: 1, hp: 5, maxHp: 5, packages: 0, level: 1 });
    if (window.__game?.onRestart) window.__game.onRestart();
  };

  return (
    <section id="game" className="sec" style={{
      background: 'linear-gradient(180deg, var(--bg) 0%, #2A2018 60%, #15110C 100%)',
      paddingBottom: 40,
    }}>
      <div className="sec-label" style={{ color: '#E8A6A1' }}>memory quest</div>
      <h2 className="h-display" style={{ fontSize: 36, margin: '0 0 6px', color: 'var(--ink)' }}>
        记忆探险
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 6 }}>
        先过三回合球场之王，再过三回合方少爷。<br />
        操控 <b>序哥</b>，最后打败从前的自己。
      </p>
      <p className="mono" style={{ color: 'var(--rose-deep)', marginBottom: 18 }}>
        通关解锁 · 蕾蕾的信
      </p>

      <div style={{
        position: 'relative',
        background: '#15110C',
        borderRadius: 18,
        overflow: 'hidden',
        boxShadow: '0 14px 40px rgba(58,47,38,0.4), inset 0 0 0 1px rgba(255,255,255,0.06)',
      }}>
        <div id="phaser-root" style={{
          width: '100%',
          aspectRatio: '3/4',
          background: '#1F1A14',
          position: 'relative',
        }}>
          {!started && (
            <SplashIntro onStart={() => setStarted(true)} />
          )}

          {/* HUD */}
          {started && !endScreen && (
            <>
              <div className="hp-bar">
                <span>HP</span>
                {Array.from({ length: hud.maxHp }).map((_, i) => (
                  <div key={i} className={'hp-pip' + (i < hud.hp ? '' : ' empty')} />
                ))}
              </div>
              <div className="stage-title">RUN · LV {hud.level} · 包裹 {hud.packages}</div>
            </>
          )}

          {/* boss intro card */}
          {bossCard && (
            <div className="boss-card">
              <div className="label">{bossCard.label}</div>
              <div className="name">{bossCard.name}</div>
              <div className="stage">{bossCard.stage}</div>
              <div className="flavor">{bossCard.flavor}</div>
            </div>
          )}

          {/* stage page-turn */}
          {stageBanner && (
            <div className="stage-curl">
              <div className="ch">{stageBanner.ch}</div>
              <div className="nm">{stageBanner.nm}</div>
              <div className="sub">{stageBanner.sub}</div>
            </div>
          )}

          {/* upgrade pick */}
          {upgrades && (
            <div className="upgrade-overlay">
              <h3>升 · 级 · 了</h3>
              <div className="sub">level up · pick one</div>
              <div className="upgrade-cards">
                {upgrades.items.map((u) => (
                  <div key={u.id} className="upgrade-card" onClick={() => pickUpgrade(u)}>
                    <div className="ic">{u.ic}</div>
                    <div className="nm">{u.nm}</div>
                    <div className="ds">{u.ds}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* drop toasts */}
          {toasts.map((t) => (
            <div key={t.id} className="drop-toast">{t.msg}</div>
          ))}

          {/* end screens */}
          {endScreen && (
            <EndScreen result={endScreen} onRestart={restart} />
          )}
        </div>

        <div style={{
          padding: '10px 14px', background: '#15110C',
          color: '#A89376', fontFamily: 'var(--font-mono)',
          fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
          textAlign: 'center',
        }}>
          phaser 3 · made with love · 2026
        </div>
      </div>

      <div style={{ marginTop: 14, fontSize: 13, color: 'var(--ink-3)', textAlign: 'center' }}>
        手指拖动移动 · 序哥会自动发射爱心子弹 · 收包裹积累经验<br />
        蕾蕾会留下爱心和护身符 · 阿迪的箭会让爱心子弹翻倍加速
      </div>
    </section>
  );
}

function SplashIntro({ onStart }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: 12, padding: 22, textAlign: 'center',
      background: 'radial-gradient(ellipse at 50% 30%, #3A2F26 0%, #15110C 80%)',
    }}>
      <div className="mono" style={{ color: '#E8A6A1' }}>presented by · 蕾蕾 + 阿迪</div>
      <div className="h-display" style={{ fontSize: 36, color: '#FDF6EA', lineHeight: 1.1, marginTop: 4 }}>
        记忆探险
      </div>
      <div className="h-en" style={{ fontSize: 18, color: '#E0B36A' }}>
        memory quest
      </div>
      <div style={{
        width: 60, height: 1,
        background: 'linear-gradient(90deg, transparent, #C97064, transparent)',
        margin: '4px 0',
      }} />
      <div style={{ color: '#D8C7A8', fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>
        躲开篮球和奶茶<br />
        接住蕾蕾留下的爱心和护身符<br />
        最后打败从前的自己，回家。
      </div>
      <button className="btn" onClick={onStart} style={{ marginTop: 10 }}>
        开始 →
      </button>
      <div className="mono" style={{ color: '#A89376', marginTop: 4 }}>
        6 rounds + final boss · mobile friendly
      </div>
    </div>
  );
}

function EndScreen({ result, onRestart }) {
  if (result.win) {
    return (
      <div style={{
        position: 'absolute', inset: 0, zIndex: 25,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(232,166,161,0.4) 0%, rgba(15,12,9,0.95) 80%)',
        padding: 22, textAlign: 'center', gap: 8,
      }}>
        <div className="mono" style={{ color: '#E8A6A1' }}>victory</div>
        <div className="h-display" style={{ fontSize: 32, color: '#FDF6EA', lineHeight: 1.2 }}>
          回家的路<br />已经亮了
        </div>
        <div className="h-script" style={{ fontSize: 22, color: '#E8A6A1', marginTop: 6 }}>
          蕾蕾的信 · 已解锁 💌
        </div>
        <div className="mono" style={{ color: '#A8C0A0', marginTop: 8 }}>
          {result.packages} 包裹 · {result.time}
        </div>
        <button className="btn" onClick={() => {
          document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' });
        }} style={{ marginTop: 14 }}>
          去看蕾蕾的信 →
        </button>
        <button onClick={onRestart} style={{
          background: 'transparent', border: 0, color: '#A89376',
          fontFamily: 'var(--font-mono)', fontSize: 11, marginTop: 6, cursor: 'pointer',
        }}>
          [ 再玩一次 ]
        </button>
      </div>
    );
  }
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 25,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(15,12,9,0.92)',
      padding: 22, textAlign: 'center', gap: 10,
    }}>
      <div className="mono" style={{ color: '#C97064' }}>defeat</div>
      <div className="h-display" style={{ fontSize: 28, color: '#FDF6EA' }}>
        记忆守护者倒下了…
      </div>
      <div className="h-script" style={{ fontSize: 22, color: '#E8A6A1' }}>
        蕾蕾说：再来一次！
      </div>
      <div className="mono" style={{ color: '#A89376', marginTop: 4 }}>
        到达 第 {result.stage} 章 · {result.packages} 包裹
      </div>
      <button className="btn" onClick={onRestart} style={{ marginTop: 10 }}>
        重新开始 →
      </button>
    </div>
  );
}

window.GameSection = GameSection;
