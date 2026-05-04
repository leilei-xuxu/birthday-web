// stamp.jsx — calligraphy seal of "听蕾蕾保平安"

function Stamp({ note, compact }) {
  if (compact) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '14px 0' }}>
        <div className="seal" style={{ transform: 'rotate(-3deg) scale(0.7)' }}>
          <div className="seal-chars">
            <span>听</span><span>蕾</span><span>蕾</span><span>保</span><span>平</span><span>安</span>
          </div>
          <div className="seal-en">listen to lei · stay safe</div>
        </div>
      </div>
    );
  }
  return (
    <div className="seal-stamp">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div className="seal">
          <div className="seal-chars">
            <span>听</span><span>蕾</span><span>蕾</span><span>保</span><span>平</span><span>安</span>
          </div>
          <div className="seal-en">listen to lei · stay safe</div>
        </div>
        {note && <div className="mono" style={{ color: 'var(--ink-3)', textAlign: 'center', maxWidth: 280 }}>{note}</div>}
      </div>
    </div>
  );
}

window.Stamp = Stamp;
