// story.jsx — Our Story timeline 2014 → 2026, vertical with photo placeholders

const STORY = [
  {
    year: '2014',
    place: 'Miami',
    title: '初见',
    en: 'we met',
    body: '迈阿密大学的校园，棕榈树下的初遇。那时候，你是我的好朋友。',
    photo: { label: '校园 · UMiami · 2014', src: 'photos/web-d16acf45097b6f6769e5db11308e475d.jpg', objectPosition: 'center 32%' },
    accent: 'sage',
  },
  {
    year: '2014–2019',
    place: '太平洋两岸',
    title: '五年的朋友',
    en: 'friends for five years',
    body: '我们做了五年的朋友。后来又各自去了不同的城市，但故事没有结束。',
    photo: { label: '五年的朋友 · 2018', src: 'photos/web-66dd1935bb38399ce4f59a16644b7756.jpg' },
    accent: 'amber',
  },
  {
    year: '2019',
    place: 'Shanghai',
    title: '在上海，重新开始',
    en: 'something more',
    body: '上海的秋天，我们在外滩重新认识了一次。这一次，不再只是朋友。',
    photo: { label: '上海 · 重新开始', src: 'photos/web-IMG_0250.jpg' },
    accent: 'rose',
  },
  {
    year: '2020.04.24',
    place: '我们的家',
    title: '结婚',
    en: 'married',
    body: '不到一年我们就结婚了，从来没有过这么确定的一件事。\n\n你说你的人生信条是"听蕾蕾保平安"。\n你说"当我意识到 you are more important than everything 的时候"——\n那就是想跟我结婚的时候。',
    photo: { label: '婚礼 · 2020.4.24', src: 'photos/web-e463991bc56663b7e614067ff3629d84.jpg', objectPosition: 'center 35%' },
    accent: 'rose',
  },
  {
    year: '2021–2023',
    place: '我们的世界',
    title: '一起去看世界',
    en: 'made memories',
    body: '每一次出发，都是你查的攻略。我们一起走过的路，比任何人都多。',
    photo: { label: '一起去看世界', src: 'photos/web-IMG_4730.jpg', objectPosition: 'center 70%' },
    accent: 'sage',
  },
  {
    year: '2024.02.06',
    place: '医院 · 凌晨',
    title: '阿迪来了',
    en: 'baby came',
    body: '小小的、皱皱的、最大声哭的那个。从此你多了一个名字：爸爸。',
    photo: { label: '阿迪来了', src: 'photos/web-IMG_9670.jpg' },
    accent: 'amber',
  },
  {
    year: '2026.05.05',
    place: '今天',
    title: '36 岁生日 🎂',
    en: 'today',
    body: '今天是你的生日。谢谢你一直在我身边，也谢谢你把我们的日子过得这么踏实、这么温暖。',
    photo: null,
    accent: 'rose',
  },
];

function StoryNode({ item, idx, last }) {
  const accent = {
    rose: 'var(--rose-deep)', amber: 'var(--amber-deep)', sage: 'var(--sage-deep)',
  }[item.accent];

  return (
    <div className="reveal" style={{
      display: 'grid',
      gridTemplateColumns: '32px 1fr',
      gap: 14,
      paddingBottom: last ? 0 : 28,
      position: 'relative',
    }}>
      {/* rail */}
      <div style={{ position: 'relative' }}>
        <div style={{
          width: 12, height: 12, borderRadius: '50%',
          background: accent,
          boxShadow: `0 0 0 4px var(--bg), 0 0 0 5px ${accent}`,
          marginTop: 6,
          marginLeft: 10,
        }} />
        {!last && (
          <div style={{
            position: 'absolute', top: 24, bottom: -28,
            left: 15, width: 2,
            background: `repeating-linear-gradient(180deg, ${accent} 0 4px, transparent 4px 8px)`,
            opacity: 0.4,
          }} />
        )}
      </div>

      {/* content */}
      <div>
        <div className="mono" style={{ color: accent, marginBottom: 4 }}>
          {item.year} · {item.place}
        </div>
        <div className="h-en" style={{ fontSize: 15, color: 'var(--ink-3)', marginBottom: 2 }}>
          {item.en}
        </div>
        <h3 className="h-display" style={{
          fontSize: 26, margin: '0 0 8px', color: 'var(--ink)',
        }}>
          {item.title}
        </h3>
        <p style={{ color: 'var(--ink-2)', fontSize: 15, marginBottom: 12, whiteSpace: 'pre-line' }}>
          {item.body}
        </p>
        {item.photo && (
          <div className="ph ph-wide photo-cell" style={{ marginTop: 6, padding: 0 }}>
            {item.photo.src ? (
              <img
                src={item.photo.src}
                alt={item.photo.label}
                style={{ objectPosition: item.photo.objectPosition || 'center center' }}
              />
            ) : (
              <>照片占位 · {item.photo.label}</>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Story() {
  return (
    <section id="story" className="sec">
      <div className="sec-label">our story</div>
      <h2 className="h-display" style={{
        fontSize: 36, margin: '0 0 6px', color: 'var(--ink)',
      }}>
        我们的故事
      </h2>
      <p style={{ color: 'var(--ink-2)', marginBottom: 28 }}>
        从迈阿密到上海，从朋友到一家三口。
      </p>

      <div>
        {STORY.map((item, i) => (
          <StoryNode key={i} item={item} idx={i} last={i === STORY.length - 1} />
        ))}
      </div>
    </section>
  );
}

window.Story = Story;
