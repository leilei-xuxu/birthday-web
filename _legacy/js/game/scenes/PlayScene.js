// PlayScene — 3-stage roguelike. Auto-attack closest enemy.
// Drag-to-move (works as virtual joystick on mobile + mouse on desktop).
// Boss intros / stage transitions / level-up / win-lose go through window.__game.
class PlayScene extends Phaser.Scene {
  constructor() { super({ key: "PlayScene" }); }

  init() {
    this.W = this.scale.width;
    this.H = this.scale.height;

    this.stageIdx = 0;
    this.score = 0;
    this.lives = 5;
    this.maxHp = 5;
    this.level = 1;
    this.xp = 0;
    this.xpNeeded = 6;
    this.gameOver = false;
    this.shieldUntil = 0;
    this._invuln = false;
    this._paused = false;
    this.startTime = Date.now();
    this.upgrades = { shield: 0, arrow: 0, magnet: 0, ring: 0, speed: 0 };
    this.boss = null;
  }

  create() {
    if (window.__game) {
      window.__game.reset();
      window.__game.showHud();
    }

    // drag-to-move target
    this.targetX = this.W / 2;
    this.targetY = this.H * 0.65;

    this.input.on("pointermove", (p) => {
      if (this.gameOver || this._paused) return;
      if (!p.isDown) return;
      this.targetX = Phaser.Math.Clamp(p.x, 18, this.W - 18);
      this.targetY = Phaser.Math.Clamp(p.y, 60, this.H - 30);
    });
    this.input.on("pointerdown", (p) => {
      if (this.gameOver || this._paused) return;
      this.targetX = Phaser.Math.Clamp(p.x, 18, this.W - 18);
      this.targetY = Phaser.Math.Clamp(p.y, 60, this.H - 30);
    });

    this.startStage();
  }

  // --------------------------------------------------------------
  // Stage setup
  // --------------------------------------------------------------
  startStage() {
    const W = this.W, H = this.H;
    const cfg = STAGES[this.stageIdx];

    this.children.removeAll();
    if (this.physics?.world) this.physics.world.colliders.destroy();
    this.cameras.main.setBackgroundColor(cfg.bg);

    // banner via DOM
    if (window.__game) window.__game.showStageBanner(cfg.banner);

    // sparkles
    for (let i = 0; i < 24; i++) {
      const s = this.add.image(
        Phaser.Math.Between(0, W),
        Phaser.Math.Between(0, H),
        "sparkle"
      ).setAlpha(0.2 + Math.random() * 0.3);
      this.tweens.add({
        targets: s, alpha: 0.04, duration: 800 + Math.random() * 1200,
        yoyo: true, repeat: -1,
      });
    }
    // fog
    const fog = this.add.rectangle(W / 2, H / 2, W, H, cfg.fog, 0.12);
    this.tweens.add({ targets: fog, alpha: 0.2, duration: 2000, yoyo: true, repeat: -1 });

    // arena bound (hairline, just a visual anchor)
    const arena = this.add.rectangle(W / 2, H / 2 + 16, W - 8, H - 80, 0x000000, 0)
      .setStrokeStyle(1, cfg.fog, 0.18);

    // ---- player ----
    this.player = this.physics.add.sprite(W / 2, H * 0.7, "player");
    this.player.setCollideWorldBounds(true);
    this.targetX = this.player.x;
    this.targetY = this.player.y;
    if (this.upgrades.ring > 0) this.lives = this.maxHp;

    this.physics.world.setBounds(8, 60, W - 16, H - 90);

    // ---- groups ----
    this.packages = this.physics.add.group();
    this.enemies = this.physics.add.group();
    this.heartDrops = this.physics.add.group();
    this.talismans = this.physics.add.group();
    this.arrows = this.physics.add.group();
    this.bossProjectiles = this.physics.add.group();
    this.allies = this.physics.add.group();

    // ---- allies ----
    const leilei = this.allies.create(40, 100, "ally-leilei");
    leilei.allyKind = "leilei";
    leilei.setVelocity(Phaser.Math.Between(-30, 30), Phaser.Math.Between(20, 40));
    leilei.setCollideWorldBounds(true);
    leilei.setBounce(1, 1);

    const adi = this.allies.create(W - 40, 100, "ally-adi");
    adi.allyKind = "adi";
    adi.setVelocity(Phaser.Math.Between(-30, 30), Phaser.Math.Between(20, 40));
    adi.setCollideWorldBounds(true);
    adi.setBounce(1, 1);

    // ---- timers ----
    this.heartTimer = this.time.addEvent({
      delay: 5500, loop: true, callback: () => {
        if (this._paused || this.gameOver) return;
        this.allies.getChildren().forEach((a) => {
          if (a.allyKind === "leilei") {
            const h = this.heartDrops.create(a.x, a.y, "heart");
            this.tweens.add({ targets: h, y: h.y + 60, duration: 4500, ease: "Sine.easeOut" });
            this.time.delayedCall(7000, () => h && h.active && h.destroy());
          }
        });
        if (window.__game) window.__game.pushToast("蕾蕾 · 心 ❤");
      },
    });

    this.arrowTimer = this.time.addEvent({
      delay: Math.max(2200, 6500 / (1 + this.upgrades.arrow * 0.6)),
      loop: true,
      callback: () => {
        if (this._paused || this.gameOver) return;
        const adi = this.allies.getChildren().find((a) => a.allyKind === "adi");
        if (!adi) return;
        const targets = [...this.enemies.getChildren()];
        if (this.boss) targets.push(this.boss);
        if (!targets.length) return;
        let best = targets[0], bestD = 1e9;
        for (const t of targets) {
          const d = Phaser.Math.Distance.Between(adi.x, adi.y, t.x, t.y);
          if (d < bestD) { bestD = d; best = t; }
        }
        const ang = Phaser.Math.Angle.Between(adi.x, adi.y, best.x, best.y);
        const ar = this.arrows.create(adi.x, adi.y, "arrow");
        ar.setVelocity(Math.cos(ang) * 280, Math.sin(ang) * 280);
        ar.rotation = ang;
        this.time.delayedCall(2200, () => ar && ar.active && ar.destroy());
        if (window.__game) window.__game.pushToast("阿迪 · 后羿の箭 🏹");
      },
    });

    this.talismanTimer = this.time.addEvent({
      delay: 18000, loop: true, callback: () => {
        if (this._paused || this.gameOver) return;
        if (this.talismans.countActive() > 0) return;
        const tx = Phaser.Math.Between(40, W - 40);
        const ty = Phaser.Math.Between(120, H - 160);
        const t = this.talismans.create(tx, ty, "talisman");
        this.tweens.add({ targets: t, angle: 360, duration: 3000, repeat: -1 });
        this.tweens.add({ targets: t, scale: 1.15, duration: 700, yoyo: true, repeat: -1 });
      },
    });
    // first one fast
    this.time.delayedCall(7000, () => {
      if (!this.gameOver && this.talismans.countActive() === 0) {
        const t = this.talismans.create(W / 2, H / 2, "talisman");
        this.tweens.add({ targets: t, angle: 360, duration: 3000, repeat: -1 });
      }
    });

    this.pickupTimer = this.time.addEvent({
      delay: cfg.pickupRate, loop: true, callback: () => {
        if (this._paused || this.gameOver) return;
        if (this.packages.countActive() > 12) return;
        const tex = Math.random() < 0.5 ? "pkg-gold" : "pkg-rose";
        const p = this.packages.create(
          Phaser.Math.Between(30, W - 30),
          Phaser.Math.Between(80, H - 100),
          tex
        );
        this.tweens.add({ targets: p, y: p.y - 5, duration: 900, yoyo: true, repeat: -1 });
      },
    });

    this.enemyTimer = this.time.addEvent({
      delay: cfg.spawnEvery, loop: true, callback: () => {
        if (this._paused || this.gameOver) return;
        if (this.enemies.countActive() > 5 + this.stageIdx * 2) return;
        const which = "enemy-" + Phaser.Utils.Array.GetRandom(cfg.enemyTypes);
        const side = Math.floor(Math.random() * 4);
        const x = side === 0 ? -10 : side === 1 ? W + 10 : Phaser.Math.Between(0, W);
        const y = side === 2 ? -10 : side === 3 ? H + 10 : Phaser.Math.Between(0, H);
        const e = this.enemies.create(x, y, which);
        const ang = Phaser.Math.Angle.Between(x, y, this.player.x, this.player.y);
        const sp = cfg.enemySpeed + Math.random() * 20;
        e.setVelocity(Math.cos(ang) * sp, Math.sin(ang) * sp);
        e.setCollideWorldBounds(false);
      },
    });

    // ---- boss arrival ----
    this.bossArrivalTimer = this.time.delayedCall(cfg.duration * 1000, () => {
      if (!this.gameOver) this.spawnBoss();
    });

    // ---- collisions ----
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
      if (window.__game) window.__game.pushToast("+1 ❤ 蕾蕾的拥抱");
    });
    this.physics.add.overlap(this.player, this.talismans, (pl, t) => {
      t.destroy();
      const dur = 4500 * (1 + this.upgrades.shield * 0.5);
      this.shieldUntil = Date.now() + dur;
      this.flash(0xFDF6EA, 0.4);
      if (window.__game) {
        window.__game.pushToast("听蕾蕾保平安 · " + (dur / 1000).toFixed(1) + "s");
      }
    });
    this.physics.add.overlap(this.arrows, this.enemies, (a, e) => {
      a.destroy();
      e.destroy();
      this.score += 1;
      this.gainXp(1);
    });
    this.physics.add.overlap(this.player, this.enemies, (pl, e) => this.onPlayerHit(pl, e));
    this.physics.add.overlap(this.player, this.bossProjectiles, (pl, b) => this.onPlayerProjectile(pl, b));

    this.emitHud();
  }

  // --------------------------------------------------------------
  // Boss spawn / attacks
  // --------------------------------------------------------------
  spawnBoss() {
    const cfg = STAGES[this.stageIdx];
    const b = BOSSES[cfg.bossKey];
    this._paused = true;
    if (window.__game) window.__game.showBossCard(b.intro);
    this.enemyTimer.paused = true;

    // clear lingering enemies for the intro pause
    this.enemies.getChildren().forEach((e) => e.setVelocity(0, 0));

    this.time.delayedCall(2400, () => {
      if (this.gameOver) return;
      this._paused = false;
      this.enemyTimer.paused = false;

      this.boss = this.physics.add.sprite(this.W / 2, 110, "boss-" + cfg.bossKey);
      this.boss.bossHP = b.hp;
      this.boss.bossMaxHP = b.hp;
      this.boss.bossKind = cfg.bossKey;
      this.boss.setCollideWorldBounds(true);
      this.boss.setBounce(1, 1);
      this.boss.setVelocity(Phaser.Math.Between(-90, 90), 60);

      this.bossAttackTimer = this.time.addEvent({
        delay: b.pattern === "sound-wave" ? 1400 : 1800,
        loop: true,
        callback: () => this.bossAttack(b),
      });

      this.physics.add.overlap(this.player, this.boss, () => this.onBossHitPlayer());
      this.physics.add.overlap(this.arrows, this.boss, (a) => {
        a.destroy();
        this.damageBoss(0.5);
      });
      this.emitHud();
    });
  }

  bossAttack(b) {
    if (!this.boss || !this.boss.active || this.gameOver || this._paused) return;
    const pattern = b.pattern;
    if (pattern === "bounce-ball") {
      // 3-shot spread aimed at player
      for (let i = -1; i <= 1; i++) {
        const ang = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y) + i * 0.2;
        const p = this.bossProjectiles.create(this.boss.x, this.boss.y + 20, "boss-proj");
        p.setVelocity(Math.cos(ang) * 180, Math.sin(ang) * 180);
        this.time.delayedCall(4000, () => p && p.active && p.destroy());
      }
    } else if (pattern === "sound-wave") {
      // ring of 8 — bullet hell
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const p = this.bossProjectiles.create(this.boss.x, this.boss.y, "boss-proj");
        p.setVelocity(Math.cos(ang) * 150, Math.sin(ang) * 150);
        this.time.delayedCall(4000, () => p && p.active && p.destroy());
      }
    } else if (pattern === "clone-spawn") {
      // spawn 2 shadow clones + one direct shot
      for (let k = 0; k < 2; k++) {
        const e = this.enemies.create(this.boss.x, this.boss.y + 30, "enemy-shadow");
        const ang = Math.random() * Math.PI * 2;
        e.setVelocity(Math.cos(ang) * 110, Math.sin(ang) * 110);
        e.setCollideWorldBounds(false);
      }
      const ang = Phaser.Math.Angle.Between(this.boss.x, this.boss.y, this.player.x, this.player.y);
      const p = this.bossProjectiles.create(this.boss.x, this.boss.y, "boss-proj");
      p.setVelocity(Math.cos(ang) * 200, Math.sin(ang) * 200);
      this.time.delayedCall(4000, () => p && p.active && p.destroy());
    }
  }

  onPlayerHit(pl, e) {
    if (this._invuln) return;
    if (Date.now() < this.shieldUntil) {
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
  }

  onPlayerProjectile(pl, b) {
    if (this._invuln) return;
    if (Date.now() < this.shieldUntil) { b.destroy(); return; }
    b.destroy();
    this._invuln = true;
    this.lives -= 1;
    this.flash(0xC97064, 0.3);
    this.time.delayedCall(700, () => { this._invuln = false; });
    this.emitHud();
    if (this.lives <= 0) this.lose();
  }

  onBossHitPlayer() {
    if (this._invuln || !this.boss) return;
    if (Date.now() < this.shieldUntil) {
      this.damageBoss(2);
      const ang = Phaser.Math.Angle.Between(this.player.x, this.player.y, this.boss.x, this.boss.y);
      this.boss.setVelocity(Math.cos(ang) * 240, Math.sin(ang) * 240);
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
    if (!this.boss || !this.boss.active) return;
    this.boss.bossHP -= amt;
    this.tweens.add({ targets: this.boss, alpha: 0.4, duration: 100, yoyo: true });
    this.emitHud();
    if (this.boss.bossHP <= 0) {
      this.boss.destroy(); this.boss = null;
      this.bossAttackTimer?.remove();
      this.bossProjectiles.getChildren().forEach((p) => p.destroy());

      if (this.stageIdx >= STAGES.length - 1) {
        this.win();
      } else {
        this.stageIdx += 1;
        this.lives = Math.min(this.maxHp, this.lives + 2);
        this.time.delayedCall(900, () => this.startStage());
      }
    }
  }

  // --------------------------------------------------------------
  // XP / level / upgrades
  // --------------------------------------------------------------
  gainXp(n) {
    this.xp += n;
    if (this.xp >= this.xpNeeded) {
      this.xp = 0;
      this.xpNeeded = Math.ceil(this.xpNeeded * 1.4);
      this.level += 1;
      this._paused = true;
      this.physics.pause();
      const items = pickThree(UPGRADES);
      if (window.__game) {
        window.__game.showUpgrades(items, (id) => {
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
    if (id === "shield") this.upgrades.shield += 1;
    if (id === "arrow")  {
      this.upgrades.arrow += 1;
      this.arrowTimer.delay = Math.max(2200, this.arrowTimer.delay * 0.6);
    }
    if (id === "magnet") this.upgrades.magnet += 1;
    if (id === "ring")   {
      this.upgrades.ring += 1;
      this.maxHp = 5 + this.upgrades.ring;
      this.lives = this.maxHp;
    }
    if (id === "speed")  this.upgrades.speed += 1;
    if (id === "heal")   this.lives = Math.min(this.maxHp, this.lives + 2);
    this.emitHud();
  }

  // --------------------------------------------------------------
  // HUD bridge
  // --------------------------------------------------------------
  emitHud() {
    if (!window.__game) return;
    window.__game.setHp(this.lives, this.maxHp);
    window.__game.setStage(this.stageIdx + 1, this.level);
    window.__game.setXp(this.xp, this.xpNeeded);
    if (this.boss && this.boss.active) {
      window.__game.setBossHp(BOSSES[STAGES[this.stageIdx].bossKey].intro.name,
        this.boss.bossHP, this.boss.bossMaxHP);
    } else {
      window.__game.setBossHp(null);
    }
  }

  flash(color, alpha) {
    const r = this.add.rectangle(this.W / 2, this.H / 2, this.W, this.H, color, alpha || 0.2).setDepth(40);
    this.tweens.add({ targets: r, alpha: 0, duration: 280, onComplete: () => r.destroy() });
  }

  // --------------------------------------------------------------
  // End states
  // --------------------------------------------------------------
  win() {
    if (this.gameOver) return;
    this.gameOver = true;
    try { localStorage.setItem("xx_letter_unlocked", "1"); } catch (e) {}
    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
    const mm = Math.floor(elapsed / 60), ss = elapsed % 60;
    const time = mm + ":" + String(ss).padStart(2, "0");
    if (window.__game) {
      window.__game.showWin({ packages: this.score, time }, () => this.scene.restart());
    }
  }

  lose() {
    if (this.gameOver) return;
    this.gameOver = true;
    if (window.__game) {
      window.__game.showLose({ stage: this.stageIdx + 1, packages: this.score },
        () => this.scene.restart());
    }
  }

  // --------------------------------------------------------------
  // Update loop
  // --------------------------------------------------------------
  update() {
    if (this.gameOver || this._paused || !this.player) return;

    const speedMul = 6 * (1 + this.upgrades.speed * 0.25);
    const dx = this.targetX - this.player.x;
    const dy = this.targetY - this.player.y;
    this.player.setVelocity(dx * speedMul, dy * speedMul);

    // chase: enemies steer toward player
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      const ang = Phaser.Math.Angle.Between(e.x, e.y, this.player.x, this.player.y);
      const sp = STAGES[this.stageIdx].enemySpeed * 0.85;
      // light steering — blend current velocity with target
      const tvx = Math.cos(ang) * sp, tvy = Math.sin(ang) * sp;
      e.setVelocity(e.body.velocity.x * 0.85 + tvx * 0.15,
                    e.body.velocity.y * 0.85 + tvy * 0.15);
      // wrap if it drifted far
      if (e.x < -40 || e.x > this.W + 40 || e.y < -40 || e.y > this.H + 40) {
        e.x = Phaser.Math.Clamp(e.x, 0, this.W);
        e.y = Phaser.Math.Clamp(e.y, 0, this.H);
      }
    });

    // magnet — pull pickups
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
  }
}

// ----------------------------------------------------------------
// Stage + boss tables
// ----------------------------------------------------------------
const STAGES = [
  {
    bg: 0x6B3A2A, fog: 0xE89A7A,
    duration: 25, // seconds before boss arrives
    enemyTypes: ["ball", "mic"],
    enemySpeed: 70, spawnEvery: 1500,
    pickupRate: 1500,
    bossKey: "king",
    banner: { ch: "Stage 1", nm: "迈阿密 · 校园与海", sub: "umiami · south beach · 2014" },
  },
  {
    bg: 0x2A2D5A, fog: 0x7A4A99,
    duration: 30,
    enemyTypes: ["mic", "ball", "shadow"],
    enemySpeed: 90, spawnEvery: 1300,
    pickupRate: 1400,
    bossKey: "crooner",
    banner: { ch: "Stage 2", nm: "上海 · 外滩之夜", sub: "shanghai bund · 2019" },
  },
  {
    bg: 0x2B2520, fog: 0x4A3A2E,
    duration: 36,
    enemyTypes: ["shadow", "ball", "mic"],
    enemySpeed: 100, spawnEvery: 1100,
    pickupRate: 1300,
    bossKey: "oldself",
    banner: { ch: "Stage 3", nm: "从前 · 单身的你", sub: "before us · the old apartment" },
  },
];

const BOSSES = {
  king: {
    hp: 16, pattern: "bounce-ball",
    intro: {
      label: "BOSS · 第一章",
      name: "球场之王 · 23",
      stage: "south beach · 篮球之夜",
      flavor: "他是球场之王，但他没遇到你。",
      holdMs: 2400,
    },
  },
  crooner: {
    hp: 22, pattern: "sound-wave",
    intro: {
      label: "BOSS · 第二章",
      name: "方少爷 · The Crooner",
      stage: "外滩 · 霓虹之夜",
      flavor: "他唱过无数情歌，但只有一个序哥，唱给蕾蕾听。",
      holdMs: 2400,
    },
  },
  oldself: {
    hp: 28, pattern: "clone-spawn",
    intro: {
      label: "BOSS · 第三章",
      name: "从前的自己",
      stage: "单身的旧公寓 · 深夜",
      flavor: "打败那个还没遇见我的你 — 然后，回家。",
      holdMs: 2600,
    },
  },
};

const UPGRADES = [
  { id: "shield", ic: "护", nm: "听蕾蕾的话", ds: "护身时间 +50%" },
  { id: "arrow",  ic: "箭", nm: "后羿的箭",   ds: "阿迪召唤频率 ×2" },
  { id: "magnet", ic: "心", nm: "十二年默契", ds: "拾取范围扩大" },
  { id: "ring",   ic: "戒", nm: "婚戒护体",   ds: "新章节满血开局" },
  { id: "speed",  ic: "速", nm: "六年默契",   ds: "移动速度 +25%" },
  { id: "heal",   ic: "❤", nm: "蕾蕾的拥抱", ds: "回 2 颗心" },
];

function pickThree(arr) {
  const copy = [...arr];
  const out = [];
  while (out.length < 3 && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}
