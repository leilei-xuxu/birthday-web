// app.jsx — root, tweaks, scroll reveal, bottom nav

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "warm",
  "typeFeel": "kuaile",
  "motion": "lively"
}/*EDITMODE-END*/;

const PALETTES = {
  warm: {
    label: '暖玫瑰',
    vars: {
      '--bg': '#FBF3EC', '--bg-2': '#F5E9DC', '--paper': '#FFFAF3',
      '--rose': '#E8A6A1', '--rose-deep': '#C97064',
      '--amber': '#E0B36A', '--amber-deep': '#B8853F',
      '--sage': '#A8C0A0', '--sage-deep': '#6E8A66',
      '--cream': '#FDF6EA',
    },
  },
  pastel: {
    label: '粉彩',
    vars: {
      '--bg': '#FFF8F0', '--bg-2': '#FCEDE3', '--paper': '#FFFCF6',
      '--rose': '#F4C2C2', '--rose-deep': '#E89A9A',
      '--amber': '#FFD6A5', '--amber-deep': '#E8B36A',
      '--sage': '#C9D9C0', '--sage-deep': '#9DBA92',
      '--cream': '#FFF8EC',
    },
  },
  earth: {
    label: '陶土',
    vars: {
      '--bg': '#F5EDE0', '--bg-2': '#EDDFCB', '--paper': '#FAF5EB',
      '--rose': '#D88C7A', '--rose-deep': '#A85C4A',
      '--amber': '#C9A878', '--amber-deep': '#8E6E3F',
      '--sage': '#9BAE8A', '--sage-deep': '#5F7250',
      '--cream': '#F8EFDF',
    },
  },
};

const TYPE_FEELS = {
  kuaile: { display: "'ZCOOL KuaiLe'", script: "'Ma Shan Zheng'" },
  mashan: { display: "'Ma Shan Zheng'", script: "'Ma Shan Zheng'" },
  xiaowei: { display: "'ZCOOL XiaoWei'", script: "'Ma Shan Zheng'" },
  wenkai: { display: "'LXGW WenKai'", script: "'LXGW WenKai'" },
};

function applyTweaks(t) {
  const root = document.documentElement;
  const p = PALETTES[t.palette] || PALETTES.warm;
  Object.entries(p.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  const tf = TYPE_FEELS[t.typeFeel] || TYPE_FEELS.kuaile;
  root.style.setProperty('--font-display', `${tf.display}, 'LXGW WenKai', serif`);
  root.style.setProperty('--font-script', `${tf.script}, cursive`);
  root.dataset.motion = t.motion;
}

function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function BottomNav() {
  const [active, setActive] = React.useState('hero');
  React.useEffect(() => {
    const sections = ['hero', 'story', 'travels', 'photos', 'letter', 'adi', 'game', 'anniv', 'wish'];
    const onScroll = () => {
      let cur = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    { id: 'hero', l: '首页' },
    { id: 'story', l: '故事' },
    { id: 'travels', l: '旅行' },
    { id: 'photos', l: '相册' },
    { id: 'game', l: '游戏' },
    { id: 'letter', l: '信' },
    { id: 'wish', l: '许愿' },
  ];
  return (
    <div className="nav-chip">
      {items.map((it) => (
        <button key={it.id} className={active === it.id ? 'active' : ''}
          onClick={() => document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
          {it.l}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => { applyTweaks(t); }, [t]);
  useReveal();

  return (
    <div className="app">
      <Hero />
      <Story />
      <Travels />
      <Gallery />
      <AdiVideo />
      <GameSection />
      <Letter />
      <Anniversary />
      <Candles />
      <BottomNav />

      <TweaksPanel>
        <TweakSection label="配色" />
        <TweakRadio label="调色板" value={t.palette}
          options={[
            { value: 'warm', label: '暖玫瑰' },
            { value: 'pastel', label: '粉彩' },
            { value: 'earth', label: '陶土' },
          ]}
          onChange={(v) => setTweak('palette', v)} />
        <TweakSection label="字体" />
        <TweakSelect label="标题字体" value={t.typeFeel}
          options={[
            { value: 'kuaile', label: 'ZCOOL KuaiLe（圆润手写）' },
            { value: 'mashan', label: 'Ma Shan Zheng（毛笔）' },
            { value: 'xiaowei', label: 'ZCOOL XiaoWei（雅致）' },
            { value: 'wenkai', label: 'LXGW WenKai（柔软）' },
          ]}
          onChange={(v) => setTweak('typeFeel', v)} />
        <TweakSection label="动效" />
        <TweakRadio label="动效程度" value={t.motion}
          options={[
            { value: 'calm', label: '安静' },
            { value: 'lively', label: '活泼' },
          ]}
          onChange={(v) => setTweak('motion', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
