// memory-quest.js — Phaser 3 game
// 1 final boss, readable enemy archetypes, level-up system. React-side chrome handles boss
// intros, stage transitions, upgrade picks, HUD, win/lose.

(function () {
  const W = 360;
  const H = 480;

  const RUN_CONFIG = {
    name: 'Final Run', sub: 'love vs old self',
    bg: 0x6B3A2A, fog: 0xE89A7A,
    pickupRate: 1450,
    bossKey: 'oldself',
  };

  const WAVES = [
    { kind: 'king', label: '球场之王 · 第一回合', count: 4, hp: 3, speed: 82, spawnEvery: 1050 },
    { kind: 'king', label: '球场之王 · 第二回合', count: 5, hp: 3, speed: 92, spawnEvery: 950 },
    { kind: 'king', label: '球场之王 · 第三回合', count: 6, hp: 4, speed: 102, spawnEvery: 900 },
    { kind: 'fang', label: '方少爷 · 第一回合', count: 5, hp: 3, speed: 90, spawnEvery: 950 },
    { kind: 'fang', label: '方少爷 · 第二回合', count: 6, hp: 3, speed: 102, spawnEvery: 850 },
    { kind: 'fang', label: '方少爷 · 第三回合', count: 7, hp: 4, speed: 112, spawnEvery: 780 },
  ];

  const BOSSES = {
    oldself: { hp: 150, color: 0x4A4138, accent: 0xC97064, size: 64, pattern: 'direct-shot' },
  };

  // ---------- texture factories ----------
  function tex(scene, key, w, h, draw) {
    const g = scene.add.graphics(); draw(g);
    g.generateTexture(key, w, h); g.destroy();
  }
  function portraitTex(scene, key, refKey, cfg) {
    const w = cfg.w || 38;
    const h = cfg.h || 44;
    const texture = scene.textures.createCanvas(key, w, h);
    const canvas = texture.getSourceImage();
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(42,32,24,0.35)';
    ctx.beginPath();
    ctx.ellipse(w / 2, h - 4, w * 0.36, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cfg.body || '#FDF6EA';
    roundRect(ctx, w / 2 - 10, 20, 20, 18, 5);
    ctx.fill();
    ctx.strokeStyle = cfg.trim || '#C97064';
    ctx.lineWidth = 2;
    roundRect(ctx, w / 2 - 10, 20, 20, 18, 5);
    ctx.stroke();

    ctx.strokeStyle = cfg.skin || '#FFE0C2';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 9, 26);
    ctx.lineTo(w / 2 - 16, 34);
    ctx.moveTo(w / 2 + 9, 26);
    ctx.lineTo(w / 2 + 16, 30);
    ctx.stroke();

    if (cfg.bow) {
      ctx.strokeStyle = '#8B5A2B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w - 7, 26, 6, -1.2, 1.2);
      ctx.stroke();
      ctx.fillStyle = '#E0B36A';
      ctx.fillRect(w - 13, 25, 4, 3);
    }

    const img = scene.textures.get(refKey)?.getSourceImage();
    const cx = w / 2;
    const cy = cfg.headY || 13;
    const r = cfg.radius || 11;
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      const focusX = cfg.focusX ?? 0.5;
      const focusY = cfg.focusY ?? 0.35;
      const zoom = cfg.zoom || 1.8;
      const crop = Math.min(img.width, img.height) / zoom;
      const sx = clamp(img.width * focusX - crop / 2, 0, img.width - crop);
      const sy = clamp(img.height * focusY - crop / 2, 0, img.height - crop);
      ctx.drawImage(img, sx, sy, crop, crop, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = cfg.skin || '#FFE0C2';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#FFFAF3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    if (cfg.hat) {
      ctx.fillStyle = '#FDF6EA';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - r - 1);
      ctx.lineTo(cx + 8, cy - r - 1);
      ctx.lineTo(cx, cy - r - 15);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4DA8D8';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#4DA8D8';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(cx - 8 + i * 5, cy - r - 1, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (cfg.heart) {
      ctx.fillStyle = '#E8A6A1';
      ctx.beginPath();
      ctx.arc(w - 10, h - 11, 3, 0, Math.PI * 2);
      ctx.arc(w - 5, h - 11, 3, 0, Math.PI * 2);
      ctx.moveTo(w - 13, h - 9);
      ctx.lineTo(w - 2, h - 9);
      ctx.lineTo(w - 7.5, h - 3);
      ctx.closePath();
      ctx.fill();
    }

    texture.refresh();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function makeAllTextures(scene) {
    // player — 序哥, based on IMG_5215
    portraitTex(scene, 'player', 'ref-player', {
      w: 38, h: 44, body: '#FDF6EA', trim: '#A8C0A0',
      focusX: 0.46, focusY: 0.30, zoom: 2.45,
    });
    // 蕾蕾, based on IMG_8074
    portraitTex(scene, 'ally-leilei', 'ref-leilei', {
      w: 38, h: 44, body: '#1F1A14', trim: '#E8A6A1',
      focusX: 0.46, focusY: 0.43, zoom: 1.08,
      heart: true,
    });
    // 阿迪 with bow, based on 9ba19...
    portraitTex(scene, 'ally-adi', 'ref-adi', {
      w: 38, h: 44, body: '#E8C2A0', trim: '#4DA8D8',
      focusX: 0.52, focusY: 0.34, zoom: 2.1,
      hat: true, bow: true,
    });
    // arrow
    tex(scene, 'arrow', 30, 10, (g) => {
      g.fillStyle(0xFDF6EA, 1); g.fillRoundedRect(0, 3, 22, 4, 2);
      g.fillStyle(0xE0B36A, 1); g.fillRoundedRect(2, 4, 20, 2, 1);
      g.fillStyle(0xC97064, 1); g.fillTriangle(22, 0, 30, 5, 22, 10);
      g.fillStyle(0xA8C0A0, 1); g.fillTriangle(0, 0, 7, 5, 0, 10);
    });
    tex(scene, 'love-bullet', 16, 16, (g) => {
      g.fillStyle(0xFDF6EA, 1); g.fillCircle(8, 8, 7);
      g.fillStyle(0xC97064, 1);
      g.fillCircle(5, 6, 3); g.fillCircle(10, 6, 3);
      g.fillTriangle(2, 8, 13, 8, 7.5, 14);
    });
    tex(scene, 'love-bolt', 28, 12, (g) => {
      g.fillStyle(0xFDF6EA, 1); g.fillRoundedRect(0, 3, 22, 6, 3);
      g.fillStyle(0xE8A6A1, 1); g.fillRoundedRect(2, 4, 17, 4, 2);
      g.fillStyle(0xC97064, 1); g.fillTriangle(20, 0, 28, 6, 20, 12);
    });
    // enemies
    tex(scene, 'enemy-fang', 44, 46, (g) => {
      // 方少爷 inspired: curly hair, navy shirt, milk tea, pout.
      g.fillStyle(0xF1B37E, 1); g.fillCircle(22, 16, 13);
      g.fillStyle(0x11182C, 1);
      for (let i = 0; i < 8; i++) g.fillCircle(10 + i * 4, 6 + (i % 2) * 3, 4);
      g.fillStyle(0x0D1B3D, 1); g.fillRoundedRect(9, 26, 24, 17, 4);
      g.fillStyle(0xFDF6EA, 1); g.fillRect(18, 30, 4, 9); g.fillRect(22, 37, 7, 3);
      g.fillStyle(0x8C3F36, 1); g.fillEllipse(20, 18, 8, 4);
      g.lineStyle(1, 0x6B2F28, 1); g.lineBetween(21, 20, 24, 25);
      g.fillStyle(0xD9C8A8, 1); g.fillRoundedRect(1, 23, 12, 18, 2);
      g.fillStyle(0x8B5A2B, 1); g.fillCircle(5, 34, 1.5); g.fillCircle(8, 36, 1.5);
      g.lineStyle(2, 0x6B2F28, 1); g.lineBetween(5, 23, 3, 15);
    });
    tex(scene, 'enemy-king', 42, 46, (g) => {
      // 球场之王: purple uniform, human silhouette, basketball on the side.
      g.fillStyle(0x6B4B3A, 1); g.fillCircle(19, 10, 7);
      g.fillStyle(0x1B1328, 1); g.fillRoundedRect(13, 3, 12, 4, 2);
      g.fillStyle(0x4A2E66, 1); g.fillRoundedRect(10, 18, 18, 22, 4);
      g.fillStyle(0xE0B36A, 1); g.fillRect(15, 20, 8, 2); g.fillRect(18, 24, 2, 9);
      g.lineStyle(3, 0x6B4B3A, 1); g.lineBetween(12, 24, 4, 31); g.lineBetween(27, 24, 34, 29);
      g.fillStyle(0xE0833A, 1); g.fillCircle(34, 32, 8);
      g.lineStyle(1, 0x6B2F28, 1); g.strokeCircle(34, 32, 8); g.lineBetween(26, 32, 42, 32); g.lineBetween(34, 24, 34, 40);
    });
    tex(scene, 'enemy-shadow', 26, 28, (g) => {
      g.fillStyle(0x2A2018, 1); g.fillRoundedRect(3, 8, 20, 20, 5);
      g.fillStyle(0xC97064, 1); g.fillCircle(10, 14, 1.5); g.fillCircle(16, 14, 1.5);
    });
    // pickups
    tex(scene, 'pkg-gold', 14, 14, (g) => {
      g.fillStyle(0xE0B36A, 1); g.fillRoundedRect(0, 0, 14, 14, 3);
      g.fillStyle(0xC97064, 1); g.fillRect(6, 0, 2, 14); g.fillRect(0, 6, 14, 2);
    });
    tex(scene, 'pkg-rose', 14, 14, (g) => {
      g.fillStyle(0xE8A6A1, 1); g.fillRoundedRect(0, 0, 14, 14, 3);
      g.fillStyle(0xFDF6EA, 1); g.fillRect(6, 0, 2, 14); g.fillRect(0, 6, 14, 2);
    });
    tex(scene, 'heart', 14, 14, (g) => {
      g.fillStyle(0xE8A6A1, 1);
      g.fillCircle(4, 5, 3.5); g.fillCircle(10, 5, 3.5);
      g.fillTriangle(0.5, 6.5, 13.5, 6.5, 7, 13);
    });
    // talisman
    tex(scene, 'talisman', 22, 22, (g) => {
      g.fillStyle(0xC97064, 1); g.fillRoundedRect(2, 2, 18, 18, 3);
      g.fillStyle(0xFDF6EA, 1); g.fillRoundedRect(4, 4, 14, 14, 2);
      g.fillStyle(0xC97064, 1);
      // tiny "听" — simplified glyph block
      g.fillRect(7, 7, 8, 1); g.fillRect(7, 9, 1, 6); g.fillRect(14, 9, 1, 6); g.fillRect(8, 14, 6, 1);
    });
    tex(scene, 'sparkle', 4, 4, (g) => {
      g.fillStyle(0xFFE6CF, 1); g.fillCircle(2, 2, 2);
    });
    // boss textures
    Object.entries(BOSSES).forEach(([key, b]) => {
      tex(scene, 'boss-' + key, b.size + 8, b.size + 8, (g) => {
        g.fillStyle(0x2A2018, 1); g.fillRoundedRect(4, 12, b.size, b.size - 8, 10);
        g.fillStyle(0xFFE0C2, 1); g.fillCircle(36, 22, 16);
        g.fillStyle(0x2F241C, 1); g.fillRoundedRect(20, 7, 30, 10, 5);
        g.lineStyle(2, 0x3A2F26, 1); g.strokeRoundedRect(23, 21, 10, 5, 2); g.strokeRoundedRect(39, 21, 10, 5, 2); g.lineBetween(33, 23, 39, 23);
        g.fillStyle(0xC97064, 1); g.fillRoundedRect(20, 38, 32, 18, 4);
        g.fillStyle(0xFDF6EA, 1); g.fillRect(30, 42, 12, 2); g.fillRect(32, 47, 8, 2);
      });
    });
    // boss projectile
    tex(scene, 'boss-proj', 18, 18, (g) => {
      g.fillStyle(0xC97064, 1); g.fillCircle(9, 9, 8);
      g.fillStyle(0xFDF6EA, 1); g.fillCircle(9, 9, 3);
    });
    tex(scene, 'basketball-proj', 18, 18, (g) => {
      g.fillStyle(0xE0833A, 1); g.fillCircle(9, 9, 8);
      g.lineStyle(1, 0x6B2F28, 1);
      g.strokeCircle(9, 9, 8); g.lineBetween(1, 9, 17, 9); g.lineBetween(9, 1, 9, 17);
      g.lineStyle(1, 0x6B2F28, 0.8); g.strokeEllipse(9, 9, 7, 16); g.strokeEllipse(9, 9, 16, 7);
    });
    tex(scene, 'milk-tea-proj', 16, 22, (g) => {
      g.fillStyle(0xD9C8A8, 1); g.fillRoundedRect(3, 5, 10, 15, 2);
      g.fillStyle(0x8B5A2B, 1); g.fillCircle(6, 16, 1.4); g.fillCircle(10, 18, 1.4);
      g.lineStyle(2, 0x6B2F28, 1); g.lineBetween(6, 5, 3, 0);
      g.fillStyle(0xFDF6EA, 0.7); g.fillRoundedRect(4, 6, 8, 3, 1);
    });
  }

  class MainScene extends Phaser.Scene {
    constructor() { super('main'); }

    preload() {
      this.load.image('ref-player', 'photos/web-IMG_5215.jpg');
      this.load.image('ref-leilei', 'photos/web-IMG_8074.jpg');
      this.load.image('ref-adi', 'photos/web-9ba19c64f11ed1920935c7538c1f827b.jpg');
    }

    init() {
      this.stageIdx = 0;
      this.waveIdx = 0;
      this.score = 0;
      this.lives = 5; this.maxHp = 5;
      this.level = 1; this.xp = 0; this.xpNeeded = 6;
      this.gameOver = false;
      this.shieldUntil = 0;
      this.startTime = Date.now();
      this.upgrades = { shield: 0, arrow: 0, magnet: 0, ring: 0, speed: 0 };
      this._paused = false;
    }

    create() {
      makeAllTextures(this);
      this.startStage();

      this.input.on('pointermove', (p) => {
        if (this.gameOver || this._paused) return;
        if (!p.isDown) return;
        this.targetX = Phaser.Math.Clamp(p.x, 18, W - 18);
        this.targetY = Phaser.Math.Clamp(p.y, 18, H - 18);
      });
      this.input.on('pointerdown', (p) => {
        if (this.gameOver || this._paused) return;
        this.targetX = Phaser.Math.Clamp(p.x, 18, W - 18);
        this.targetY = Phaser.Math.Clamp(p.y, 18, H - 18);
      });
    }

    startStage() {
      const cfg = RUN_CONFIG;
      this.children.removeAll();
      if (this.physics?.world) this.physics.world.colliders.destroy();
      this.cameras.main.setBackgroundColor(cfg.bg);

      // atmosphere — sparkles
      for (let i = 0; i < 30; i++) {
        const s = this.add.image(
          Phaser.Math.Between(0, W), Phaser.Math.Between(0, H), 'sparkle'
        ).setAlpha(0.25 + Math.random() * 0.3);
        this.tweens.add({
          targets: s, alpha: 0.05, duration: 800 + Math.random() * 1200,
          yoyo: true, repeat: -1,
        });
      }
      // fog gradient
      const fog = this.add.rectangle(W/2, H/2, W, H, cfg.fog, 0.12);
      this.tweens.add({ targets: fog, alpha: 0.18, duration: 2000, yoyo: true, repeat: -1 });

      // player
      this.player = this.physics.add.sprite(W/2, H - 60, 'player');
      this.player.setCollideWorldBounds(true);
      this.targetX = this.player.x; this.targetY = this.player.y;
      if (this.upgrades.ring > 0) this.lives = this.maxHp;

      // groups
      this.packages = this.physics.add.group();
      this.enemies = this.physics.add.group();
      this.heartDrops = this.physics.add.group();
      this.talismans = this.physics.add.group();
      this.arrows = this.physics.add.group();
      this.playerBullets = this.physics.add.group();
      this.bossProjectiles = this.physics.add.group();
      this.allies = this.physics.add.group();

      // player auto-attack: visible love bullets
      this.playerAttackTimer = this.time.addEvent({
        delay: 850, loop: true, callback: () => this.firePlayerBullet(),
      });
      this.enemyAttackTimer = this.time.addEvent({
        delay: 2400, loop: true, callback: () => this.fireEnemyProjectiles(),
      });

      // helper drop-ins: Lei and Adi appear, leave tools, then disappear.
      this.heartTimer = this.time.addEvent({
        delay: 5000, loop: true, callback: () => {
          if (this._paused || this.gameOver) return;
          this.spawnHelperDrop('leilei');
        },
      });
      this.arrowTimer = this.time.addEvent({
        delay: 7000 / (1 + this.upgrades.arrow * 0.6), loop: true,
        callback: () => {
          if (this._paused || this.gameOver) return;
          this.spawnHelperDrop('adi');
        },
      });

      // talisman spawner — every 18s
      this.talismanTimer = this.time.addEvent({
        delay: 18000, loop: true, callback: () => {
          if (this._paused || this.gameOver) return;
          const tx = Phaser.Math.Between(40, W - 40);
          const ty = Phaser.Math.Between(120, H - 160);
          const t = this.talismans.create(tx, ty, 'talisman');
          this.tweens.add({ targets: t, angle: 360, duration: 3000, repeat: -1 });
          this.tweens.add({ targets: t, scale: 1.2, duration: 600, yoyo: true, repeat: -1 });
        },
      });
      // first one quickly
      this.time.delayedCall(8000, () => {
        if (this.talismans.countActive() === 0 && !this.gameOver) {
          const t = this.talismans.create(W/2, H/2, 'talisman');
          this.tweens.add({ targets: t, angle: 360, duration: 3000, repeat: -1 });
        }
      });

      // pickup spawner
      this.pickupTimer = this.time.addEvent({
        delay: cfg.pickupRate, loop: true, callback: () => {
          if (this._paused || this.gameOver) return;
          if (this.packages.countActive() > 12) return;
          const tex = Math.random() < 0.5 ? 'pkg-gold' : 'pkg-rose';
          const p = this.packages.create(
            Phaser.Math.Between(30, W - 30),
            Phaser.Math.Between(80, H - 90), tex);
          this.tweens.add({ targets: p, y: p.y - 5, duration: 900, yoyo: true, repeat: -1 });
        },
      });

      this.remainingToSpawn = 0;
      this.waveClearQueued = false;
      this.stageTimeStart = Date.now();

      // overlaps
      this.physics.add.overlap(this.player, this.packages, (pl, pkg) => {
        if (!pkg.active) return;
        pkg.destroy();
        this.score += 1;
        this.gainXp(1);
        this.flash(0xE0B36A, 0.15);
      });
      this.physics.add.overlap(this.player, this.heartDrops, (pl, h) => {
        h.destroy();
        if (this.lives < this.maxHp) this.lives += 1;
        this.flash(0xE8A6A1, 0.2);
        this.emitHud();
        if (window.__game?.onToast) window.__game.onToast('+1 ❤ 蕾蕾的拥抱');
      });
      this.physics.add.overlap(this.player, this.talismans, (pl, t) => {
        t.destroy();
        const dur = 4500 * (1 + this.upgrades.shield * 0.5);
        this.shieldUntil = Date.now() + dur;
        this.flash(0xFDF6EA, 0.4);
        if (window.__game?.onToast) window.__game.onToast(`听蕾蕾保平安 ✦ ${(dur/1000).toFixed(1)}s`);
      });
      this.physics.add.overlap(this.arrows, this.enemies, (a, e) => {
        a.destroy();
        this.damageEnemy(e, 3);
      });
      this.physics.add.overlap(this.playerBullets, this.enemies, (b, e) => {
        b.destroy();
        this.damageEnemy(e, 1);
      });
      this.physics.add.overlap(this.playerBullets, this.bossProjectiles, (b, p) => {
        b.destroy(); p.destroy();
        this.flash(0xFDF6EA, 0.12);
      });
      this.physics.add.overlap(this.player, this.enemies, (pl, e) => {
        if (this._invuln) return;
        if (Date.now() < this.shieldUntil) {
          // deflect
          const ang = Phaser.Math.Angle.Between(pl.x, pl.y, e.x, e.y);
          e.setVelocity(Math.cos(ang) * 220, Math.sin(ang) * 220);
          this.flash(0xFDF6EA, 0.2);
          return;
        }
        this._invuln = true;
        this.lives -= 1;
        this.flash(0xC97064, 0.3);
        const ang = Phaser.Math.Angle.Between(e.x, e.y, pl.x, pl.y);
        pl.setVelocity(Math.cos(ang) * 220, Math.sin(ang) * 220);
        this.time.delayedCall(800, () => { this._invuln = false; pl.setVelocity(0, 0); });
        this.emitHud();
        if (this.lives <= 0) this.lose();
      });
      this.physics.add.overlap(this.player, this.bossProjectiles, (pl, b) => {
        if (this._invuln) return;
        if (Date.now() < this.shieldUntil) { b.destroy(); return; }
        b.destroy();
        this._invuln = true;
        this.lives -= 1;
        this.flash(0xC97064, 0.3);
        this.time.delayedCall(700, () => { this._invuln = false; });
        this.emitHud();
        if (this.lives <= 0) this.lose();
      });

      this.emitHud();
      this.time.delayedCall(600, () => this.startWave(0));
    }

    startWave(idx) {
      if (this.gameOver) return;
      this.waveIdx = idx;
      this.stageIdx = idx;
      this.waveClearQueued = false;

      if (idx >= WAVES.length) {
        if (window.__game?.onStageBanner) window.__game.onStageBanner(WAVES.length);
        this.time.delayedCall(1400, () => {
          if (!this.gameOver) this.spawnBoss();
        });
        this.emitHud();
        return;
      }

      const wave = WAVES[idx];
      if (window.__game?.onStageBanner) window.__game.onStageBanner(idx);
      this.remainingToSpawn = wave.count;
      this.enemyTimer?.remove();
      const spawnOne = () => {
        if (this.gameOver) return;
        if (this._paused) {
          this.time.delayedCall(250, spawnOne);
          return;
        }
        this.spawnEnemy(wave);
        this.remainingToSpawn -= 1;
        this.checkWaveClear();
      };
      this.enemyTimer = this.time.addEvent({
        delay: wave.spawnEvery,
        repeat: wave.count - 1,
        callback: spawnOne,
      });
      this.emitHud();
    }

    spawnEnemy(wave) {
      const kind = wave.kind;
      const side = Math.floor(Math.random() * 4);
      const x = side === 0 ? -10 : side === 1 ? W + 10 : Phaser.Math.Between(0, W);
      const y = side === 2 ? -10 : side === 3 ? H + 10 : Phaser.Math.Between(0, H);
      const e = this.enemies.create(x, y, 'enemy-' + kind);
      e.enemyKind = kind;
      e.enemyHP = wave.hp;
      e.setScale(kind === 'king' ? 1.08 : 1);
      e.nameLabel = this.add.text(x, y - 28, kind === 'king' ? '球场之王' : '方少爷', {
        fontFamily: 'monospace',
        fontSize: '9px',
        color: '#FDF6EA',
        backgroundColor: kind === 'king' ? '#4A2E66' : '#11182C',
        padding: { x: 4, y: 2 },
      }).setOrigin(0.5).setDepth(12);
      const ang = Phaser.Math.Angle.Between(x, y, this.player.x, this.player.y);
      const sp = wave.speed + Math.random() * 22;
      e.setVelocity(Math.cos(ang) * sp, Math.sin(ang) * sp);
      e.setCollideWorldBounds(true);
      e.setBounce(1, 1);
    }

    checkWaveClear() {
      if (this.waveClearQueued || this.boss || this.gameOver) return;
      if (this.remainingToSpawn > 0) return;
      if (this.enemies.countActive() > 0) return;
      this.waveClearQueued = true;
      this.time.delayedCall(850, () => this.startWave(this.waveIdx + 1));
    }

    spawnBoss() {
      const cfg = RUN_CONFIG;
      const b = BOSSES[cfg.bossKey];
      this._paused = true;
      if (window.__game?.onBossIntro) window.__game.onBossIntro(cfg.bossKey);
      this.enemyTimer?.remove();
      this.clearCombatField();

      this.time.delayedCall(2400, () => {
        if (this.gameOver) return;
        this._paused = false;
        this.clearCombatField();
        this.pickupTimer?.remove();
        this.boss = {
          active: true,
          x: W / 2,
          y: 122,
          vx: Phaser.Math.Between(-34, 34),
          vy: 28,
        };
        this.boss.bossHP = b.hp;
        this.boss.bossMaxHP = b.hp;
        this.boss.bossKind = cfg.bossKey;
        this.bossInvulnUntil = Date.now() + 1000;
        this.bossDefeated = false;
        this.bossAura = this.add.circle(this.boss.x, this.boss.y, 54, 0x2A2018, 0.68)
          .setStrokeStyle(4, 0xE8A6A1, 1)
          .setDepth(13);
        this.bossVisual = this.add.graphics().setDepth(15);
        this.bossHpBg = this.add.rectangle(W / 2, 20, 160, 8, 0x2A2018, 0.85)
          .setDepth(13);
        this.bossHpFill = this.add.rectangle(W / 2 - 80, 20, 160, 8, 0xE8A6A1, 1)
          .setOrigin(0, 0.5)
          .setDepth(14);
        this.boss.nameLabel = this.add.text(this.boss.x, this.boss.y - 40, '从前的自己', {
          fontFamily: 'monospace',
          fontSize: '10px',
          color: '#FDF6EA',
          backgroundColor: '#6B2F28',
          padding: { x: 5, y: 2 },
        }).setOrigin(0.5).setDepth(16);

        // boss attack pattern
        this.bossAttackTimer = this.time.addEvent({
          delay: 3200, loop: true,
          callback: () => this.bossAttack(b),
        });
        this.emitHud();
      });
    }

    clearCombatField() {
      this.enemies?.getChildren().forEach((e) => {
        if (e.nameLabel) e.nameLabel.destroy();
        e.destroy();
      });
      this.playerBullets?.getChildren().forEach(b => b.destroy());
      this.arrows?.getChildren().forEach(a => a.destroy());
      this.bossProjectiles?.getChildren().forEach(p => p.destroy());
    }

    nearestTarget(fromX, fromY) {
      const targets = [...this.enemies.getChildren()].filter(t => t.active);
      if (this.boss?.active) targets.push(this.boss);
      if (!targets.length) return null;
      let best = targets[0], bestD = Infinity;
      for (const t of targets) {
        const d = Phaser.Math.Distance.Between(fromX, fromY, t.x, t.y);
        if (d < bestD) { bestD = d; best = t; }
      }
      return best;
    }

    firePlayerBullet() {
      if (this._paused || this.gameOver || !this.player?.active) return;
      const target = this.nearestTarget(this.player.x, this.player.y);
      if (!target) return;
      const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, target.x, target.y);
      const bulletCount = Math.min(8, Math.pow(2, this.upgrades.arrow));
      const spread = this.boss?.active ? 0.08 : 0.12;
      const offsets = Array.from(
        { length: bulletCount },
        (_, i) => (i - (bulletCount - 1) / 2) * spread
      );
      offsets.forEach((offset) => this.createLoveBullet(ang + offset));
    }

    createLoveBullet(angle) {
      const cap = this.boss?.active ? 16 : 24;
      while (this.playerBullets.countActive() >= cap) {
        const oldest = this.playerBullets.getChildren().find(x => x.active);
        if (!oldest) break;
        oldest.destroy();
      }
      const b = this.playerBullets.create(this.player.x, this.player.y, this.boss?.active ? 'love-bolt' : 'love-bullet');
      b.setDepth(15);
      b.rotation = angle;
      b.setVelocity(Math.cos(angle) * 340, Math.sin(angle) * 340);
      this.time.delayedCall(1300, () => b && b.destroy());
    }

    fireEnemyProjectiles() {
      if (this._paused || this.gameOver || !this.player?.active) return;
      this.enemies.getChildren().forEach((e) => {
        if (!e.active || e.enemyKind === 'shadow') return;
        if (Phaser.Math.Distance.Between(e.x, e.y, this.player.x, this.player.y) > 260) return;
        if (Math.random() > 0.35) return;
        const tex = e.enemyKind === 'king' ? 'basketball-proj' : 'milk-tea-proj';
        const speed = e.enemyKind === 'king' ? 135 : 120;
        const p = this.bossProjectiles.create(e.x, e.y, tex);
        p.setDepth(9);
        const ang = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);
        p.setVelocity(Math.cos(ang) * speed, Math.sin(ang) * speed);
        this.time.delayedCall(2600, () => p && p.destroy());
      });
    }

    spawnHelperDrop(kind) {
      const x = kind === 'leilei' ? 42 : W - 42;
      const y = Phaser.Math.Between(100, H - 170);
      const helper = this.allies.create(x, y, kind === 'leilei' ? 'ally-leilei' : 'ally-adi');
      helper.setDepth(9);
      helper.setAlpha(0);
      this.tweens.add({ targets: helper, alpha: 1, y: y - 10, duration: 220, ease: 'Sine.easeOut' });

      if (kind === 'leilei') {
        const h = this.heartDrops.create(x + 8, y + 16, 'heart');
        h.setDepth(8);
        this.tweens.add({ targets: h, y: h.y + 74, duration: 4300, ease: 'Sine.easeOut' });
        this.time.delayedCall(7000, () => h && h.destroy());
        const t = this.talismans.create(x - 10, y + 14, 'talisman');
        t.setDepth(8);
        this.tweens.add({ targets: t, angle: 360, duration: 2500, repeat: -1 });
        this.tweens.add({ targets: t, y: t.y + 64, duration: 4300, ease: 'Sine.easeOut' });
        this.time.delayedCall(7000, () => t && t.destroy());
        if (window.__game?.onToast) window.__game.onToast('蕾蕾 · 爱心 + 护身符');
      } else {
        const target = this.nearestTarget(x, y);
        if (target) {
          const ang = Phaser.Math.Angle.Between(x, y, target.x, target.y);
          const ar = this.arrows.create(x - 4, y + 2, 'arrow');
          ar.setDepth(10);
          ar.setVelocity(Math.cos(ang) * 340, Math.sin(ang) * 340);
          ar.rotation = ang;
          this.time.delayedCall(2200, () => ar && ar.destroy());
          if (window.__game?.onToast) window.__game.onToast('阿迪的箭 🏹');
        }
      }

      this.time.delayedCall(520, () => {
        if (!helper?.active) return;
        this.tweens.add({
          targets: helper, alpha: 0, y: helper.y - 12, duration: 260,
          onComplete: () => helper.destroy(),
        });
      });
    }

    damageEnemy(e, amt) {
      if (!e?.active) return;
      e.enemyHP = (e.enemyHP || 1) - amt;
      this.tweens.add({ targets: e, alpha: 0.45, duration: 80, yoyo: true });
      if (e.enemyHP <= 0) {
        if (e.nameLabel) e.nameLabel.destroy();
        e.destroy();
        this.score += 1;
        this.gainXp(1);
        this.checkWaveClear();
      }
    }

    bossAttack(b) {
      if (!this.boss || !this.boss.active || this.gameOver) return;
      const pattern = b.pattern;
      if (pattern === 'bounce-ball') {
        // 3-shot spread
        for (let i = -1; i <= 1; i++) {
          const ang = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y) + i * 0.2;
          const p = this.bossProjectiles.create(this.boss.x, this.boss.y + 20, 'boss-proj');
          p.setVelocity(Math.cos(ang) * 180, Math.sin(ang) * 180);
          this.time.delayedCall(4000, () => p && p.destroy());
        }
      } else if (pattern === 'sound-wave') {
        // ring of 8
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const p = this.bossProjectiles.create(this.boss.x, this.boss.y, 'boss-proj');
          p.setVelocity(Math.cos(ang) * 150, Math.sin(ang) * 150);
          this.time.delayedCall(4000, () => p && p.destroy());
        }
      } else if (pattern === 'direct-shot') {
        const ang = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
        const p = this.bossProjectiles.create(this.boss.x, this.boss.y, 'boss-proj');
        p.setVelocity(Math.cos(ang) * 135, Math.sin(ang) * 135);
        this.time.delayedCall(2600, () => p && p.destroy());
      }
    }

    onBossHitPlayer() {
      if (this._invuln || !this.boss) return;
      if (Date.now() < this.shieldUntil) {
        // shield damages boss
        const boss = this.boss;
        this.damageBoss(2);
        if (boss.active) {
          const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, boss.x, boss.y);
          boss.vx = Math.cos(ang) * 180;
          boss.vy = Math.sin(ang) * 180;
        }
        this.flash(0xFDF6EA, 0.3);
        return;
      }
      this._invuln = true;
      this.lives -= 1;
      this.flash(0xC97064, 0.3);
      this.time.delayedCall(900, () => { this._invuln = false; });
      this.emitHud();
      if (this.lives <= 0) this.lose();
    }

    damageBoss(amt) {
      if (!this.boss || !this.boss.active || this.bossDefeated) return;
      if (Date.now() < (this.bossInvulnUntil || 0)) return;
      this.boss.bossHP -= amt;
      this.tweens.add({ targets: this.bossAura, scale: 1.08, duration: 70, yoyo: true });
      this.emitHud();
      if (this.boss.bossHP <= 0) {
        this.finishBoss();
      }
    }

    updateBossHpBar() {
      if (!this.bossHpFill || !this.boss) return;
      const ratio = Phaser.Math.Clamp(this.boss.bossHP / this.boss.bossMaxHP, 0, 1);
      this.bossHpFill.width = 160 * ratio;
      this.bossHpFill.fillColor = ratio > 0.5 ? 0xE8A6A1 : ratio > 0.25 ? 0xE0B36A : 0xC97064;
    }

    drawBossVisual() {
      if (!this.boss?.active || !this.bossVisual) return;
      const x = this.boss.x;
      const y = this.boss.y;
      const g = this.bossVisual;
      g.clear();
      // Shadow/outline
      g.fillStyle(0x2A2018, 1);
      g.fillEllipse(x, y + 42, 62, 16);
      // Legs
      g.fillStyle(0x15110C, 1);
      g.fillRoundedRect(x - 24, y + 24, 18, 27, 5);
      g.fillRoundedRect(x + 6, y + 24, 18, 27, 5);
      g.fillStyle(0xFDF6EA, 1);
      g.fillRoundedRect(x - 28, y + 47, 26, 8, 4);
      g.fillRoundedRect(x + 2, y + 47, 26, 8, 4);
      // Shirt
      g.fillStyle(0xFDF6EA, 1);
      g.fillRoundedRect(x - 32, y - 2, 64, 38, 8);
      g.lineStyle(3, 0xC97064, 1);
      g.strokeRoundedRect(x - 32, y - 2, 64, 38, 8);
      const dots = [
        [-22, 8, 0xC97064], [-10, 18, 0xA8C0A0], [4, 8, 0xE0B36A],
        [18, 22, 0xC97064], [24, 10, 0xA8C0A0], [-2, 27, 0xE0B36A],
      ];
      dots.forEach(([dx, dy, color]) => {
        g.fillStyle(color, 1);
        g.fillCircle(x + dx, y + dy, 3);
      });
      // Arms
      g.lineStyle(8, 0xFFE0C2, 1);
      g.lineBetween(x - 32, y + 8, x - 45, y + 24);
      g.lineBetween(x + 32, y + 8, x + 45, y + 18);
      // Head
      g.fillStyle(0xFFE0C2, 1);
      g.fillCircle(x, y - 28, 23);
      // Hair
      g.fillStyle(0x2A2018, 1);
      g.fillRoundedRect(x - 22, y - 50, 44, 16, 8);
      for (let i = 0; i < 5; i++) {
        g.fillCircle(x - 18 + i * 9, y - 36 - (i % 2) * 3, 8);
      }
      // Glasses and expression
      g.lineStyle(3, 0x3A2F26, 1);
      g.strokeRoundedRect(x - 18, y - 31, 14, 9, 3);
      g.strokeRoundedRect(x + 4, y - 31, 14, 9, 3);
      g.lineBetween(x - 4, y - 27, x + 4, y - 27);
      g.fillStyle(0x3A2F26, 1);
      g.fillCircle(x - 11, y - 27, 2);
      g.fillCircle(x + 11, y - 27, 2);
      g.lineStyle(3, 0xC97064, 1);
      g.lineBetween(x - 8, y - 14, x + 8, y - 14);
    }

    finishBoss() {
      if (this.bossDefeated) return;
      this.bossDefeated = true;
      const defeatedBoss = this.boss;
      if (defeatedBoss?.nameLabel) defeatedBoss.nameLabel.destroy();
      if (defeatedBoss) defeatedBoss.active = false;
      this.bossAura?.destroy();
      this.bossVisual?.destroy();
      this.bossHpBg?.destroy();
      this.bossHpFill?.destroy();
      this.bossAura = null;
      this.bossVisual = null;
      this.bossHpBg = null;
      this.bossHpFill = null;
      this.boss = null;
      this.bossAttackTimer?.remove();
      this.stopRunTimers();
      this.clearCombatField();
      this.win();
    }

    stopRunTimers() {
      [
        this.enemyTimer,
        this.playerAttackTimer,
        this.enemyAttackTimer,
        this.heartTimer,
        this.arrowTimer,
        this.talismanTimer,
        this.pickupTimer,
        this.bossAttackTimer,
      ].forEach((timer) => timer?.remove());
    }

    gainXp(n) {
      this.xp += n;
      if (this.xp >= this.xpNeeded) {
        this.xp = 0;
        this.xpNeeded = Math.ceil(this.xpNeeded * 1.4);
        this.level += 1;
        this._paused = true;
        this.physics.pause();
        if (window.__game?.onUpgradePick) {
          window.__game.onUpgradePick((id) => {
            this.applyUpgrade(id);
            this._paused = false;
            this.physics.resume();
          });
        } else {
          this._paused = false;
          this.physics.resume();
        }
      }
      this.emitHud();
    }

    applyUpgrade(id) {
      if (id === 'shield')  this.upgrades.shield += 1;
      if (id === 'arrow')   {
        this.upgrades.arrow += 1;
        this.arrowTimer.delay = Math.max(2500, this.arrowTimer.delay * 0.6);
        this.playerAttackTimer.delay = Math.max(520, this.playerAttackTimer.delay * 0.65);
      }
      if (id === 'magnet')  this.upgrades.magnet += 1;
      if (id === 'ring')    { this.upgrades.ring += 1; this.maxHp = 5 + this.upgrades.ring; this.lives = this.maxHp; }
      if (id === 'speed')   this.upgrades.speed += 1;
      if (id === 'heal')    this.lives = Math.min(this.maxHp, this.lives + 2);
      this.emitHud();
    }

    emitHud() {
      if (window.__game?.onHud) {
        window.__game.onHud({
          stage: this.stageIdx + 1,
          hp: this.lives, maxHp: this.maxHp,
          packages: this.score, level: this.level,
          xp: this.xp, xpNeeded: this.xpNeeded,
          bossHP: this.boss?.bossHP, bossMaxHP: this.boss?.bossMaxHP,
        });
      }
    }

    flash(color, alpha) {
      const r = this.add.rectangle(W/2, H/2, W, H, color, alpha || 0.2).setDepth(40);
      this.tweens.add({ targets: r, alpha: 0, duration: 280, onComplete: () => r.destroy() });
    }

    win() {
      if (this.gameOver) return;
      this.gameOver = true;
      this._paused = true;
      this.stopRunTimers();
      try { window.dispatchEvent(new CustomEvent('xx-unlock')); } catch {}
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      const mm = Math.floor(elapsed / 60), ss = elapsed % 60;
      if (window.__game?.onWin) {
        window.__game.onWin({
          packages: this.score,
          time: `${mm}:${String(ss).padStart(2, '0')}`,
        });
      }
    }

    lose() {
      if (this.gameOver) return;
      this.gameOver = true;
      this._paused = true;
      this.stopRunTimers();
      if (window.__game?.onLose) {
        window.__game.onLose({ stage: this.stageIdx + 1, packages: this.score });
      }
    }

    update(time, delta) {
      if (this.gameOver || this._paused || !this.player) return;
      const dt = Math.min(0.04, (delta || 16) / 1000);
      const speedMul = 6 * (1 + this.upgrades.speed * 0.25);
      const dx = this.targetX - this.player.x;
      const dy = this.targetY - this.player.y;
      this.player.setVelocity(dx * speedMul, dy * speedMul);

      // magnet — pull nearby pickups
      if (this.upgrades.magnet > 0) {
        const r = 60 + this.upgrades.magnet * 30;
        this.packages.getChildren().forEach((p) => {
          if (!p.active) return;
          const d = Phaser.Math.Distance.Between(p.x, p.y, this.player.x, this.player.y);
          if (d < r) {
            const ang = Phaser.Math.Angle.Between(p.x, p.y, this.player.x, this.player.y);
            p.setVelocity(Math.cos(ang) * 200, Math.sin(ang) * 200);
          }
        });
      }

      // shield aura
      if (Date.now() < this.shieldUntil) {
        if (!this.player._shield) {
          this.player._shield = this.add.circle(this.player.x, this.player.y, 22, 0xFDF6EA, 0.22).setDepth(5);
        }
        this.player._shield.setPosition(this.player.x, this.player.y);
      } else if (this.player._shield) {
        this.player._shield.destroy();
        this.player._shield = null;
      }

      this.enemies.getChildren().forEach((e) => {
        if (e.nameLabel) e.nameLabel.setPosition(e.x, e.y - 28);
      });
      if (this.boss?.active) {
        this.boss.x += this.boss.vx * dt;
        this.boss.y += this.boss.vy * dt;
        if (this.boss.x < 58 || this.boss.x > W - 58) this.boss.vx *= -1;
        if (this.boss.y < 72 || this.boss.y > H - 150) this.boss.vy *= -1;
        this.boss.x = Phaser.Math.Clamp(this.boss.x, 58, W - 58);
        this.boss.y = Phaser.Math.Clamp(this.boss.y, 72, H - 150);
        if (Phaser.Math.Distance.Between(this.player.x, this.player.y, this.boss.x, this.boss.y) < 54) {
          this.onBossHitPlayer();
          const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.boss.x, this.boss.y);
          this.boss.vx = Math.cos(ang) * 145;
          this.boss.vy = Math.sin(ang) * 145;
        }
      }
      if (this.boss?.nameLabel) this.boss.nameLabel.setPosition(this.boss.x, this.boss.y - 48);
      if (this.bossAura && this.boss?.active) this.bossAura.setPosition(this.boss.x, this.boss.y);
      this.drawBossVisual();
      this.updateBossHpBar();

      if (this.boss?.active && !this.bossDefeated) {
        this.playerBullets.getChildren().forEach((b) => {
          if (!b.active || !this.boss?.active) return;
          const ang = Phaser.Math.Angle.Between(b.x, b.y, this.boss.x, this.boss.y);
          b.rotation = ang;
          b.setVelocity(Math.cos(ang) * 360, Math.sin(ang) * 360);
          if (Phaser.Math.Distance.Between(b.x, b.y, this.boss.x, this.boss.y) < 70) {
            b.destroy();
            this.damageBoss(1);
          }
        });
        this.arrows.getChildren().forEach((a) => {
          if (!a.active || !this.boss?.active) return;
          const ang = Phaser.Math.Angle.Between(a.x, a.y, this.boss.x, this.boss.y);
          a.setVelocity(Math.cos(ang) * 370, Math.sin(ang) * 370);
          a.rotation = ang;
          if (Phaser.Math.Distance.Between(a.x, a.y, this.boss.x, this.boss.y) < 64) {
            a.destroy();
            this.damageBoss(2);
          }
        });
      }
    }
  }

  let scene = null;

  window.bootMemoryQuest = function (mountId) {
    if (window.__phaserGame) return;
    const config = {
      type: Phaser.AUTO, parent: mountId, width: W, height: H,
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      physics: { default: 'arcade', arcade: { debug: false } },
      backgroundColor: '#1F1A14',
      scene: [MainScene],
    };
    window.__phaserGame = new Phaser.Game(config);
    if (window.__game) {
      window.__game.onRestart = () => {
        const s = window.__phaserGame.scene.getScene('main');
        s.scene.restart();
      };
    }
  };
})();
