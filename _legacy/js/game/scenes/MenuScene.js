// MenuScene — pre-game splash. Title, three boss preview chips, start button.
class MenuScene extends Phaser.Scene {
  constructor() { super({ key: "MenuScene" }); }

  create() {
    const { width, height } = this.scale;

    // hide HUD until play scene boots
    if (window.__game) window.__game.hideHud();

    this.cameras.main.setBackgroundColor("#15110C");

    // soft sunset arc
    const arc = this.add.graphics();
    arc.fillStyle(0xC97064, 0.18);
    arc.fillCircle(width / 2, -120, 280);
    arc.fillStyle(0xE0B36A, 0.10);
    arc.fillCircle(width / 2, -60, 200);

    // hairline divider
    const line = this.add.graphics();
    line.lineStyle(1, 0xC97064, 0.35);
    line.lineBetween(width * 0.32, height * 0.17, width * 0.68, height * 0.17);

    this.add.text(width / 2, height * 0.12, "presented by · 蕾蕾 + 阿迪", {
      fontFamily: "ui-monospace, monospace",
      fontSize: "10px",
      color: "#E8A6A1",
      letterSpacing: "0.18em",
    }).setOrigin(0.5).setLetterSpacing(2);

    // title — three large characters
    this.add.text(width / 2, height * 0.27, "听  蕾  蕾", {
      fontFamily: "ZCOOL KuaiLe, Ma Shan Zheng, serif",
      fontSize: "44px",
      color: "#E0B36A",
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.36, "保  平  安", {
      fontFamily: "ZCOOL KuaiLe, Ma Shan Zheng, serif",
      fontSize: "36px",
      color: "#E8A6A1",
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.43, "a miami adventure", {
      fontFamily: "Caveat, cursive",
      fontSize: "16px",
      color: "#C97064",
    }).setOrigin(0.5);

    // 3-boss preview chips
    const bosses = [
      { ch: "1", name: "球场之王 · 23", sub: "south beach" },
      { ch: "2", name: "方少爷 · The Crooner", sub: "shanghai bund" },
      { ch: "3", name: "从前的自己", sub: "before us" },
    ];
    bosses.forEach((b, i) => {
      const y = height * 0.52 + i * 28;
      const bg = this.add.rectangle(width / 2, y, 240, 22, 0x2A2018, 0.55).setStrokeStyle(1, 0xC97064, 0.3);
      bg.setOrigin(0.5);
      this.add.text(width / 2 - 110, y, "CH " + b.ch, {
        fontFamily: "ui-monospace, monospace",
        fontSize: "10px",
        color: "#E8A6A1",
        letterSpacing: "0.16em",
      }).setOrigin(0, 0.5);
      this.add.text(width / 2 - 70, y, b.name, {
        fontFamily: "Ma Shan Zheng, serif",
        fontSize: "13px",
        color: "#FDF6EA",
      }).setOrigin(0, 0.5);
      this.add.text(width / 2 + 110, y, b.sub, {
        fontFamily: "Caveat, cursive",
        fontSize: "12px",
        color: "#A8C0A0",
      }).setOrigin(1, 0.5);
    });

    // start button
    const btnY = height * 0.78;
    const btnBg = this.add.rectangle(width / 2, btnY, 220, 56, 0xC97064, 1)
      .setStrokeStyle(2, 0xE8A6A1);
    const btnText = this.add.text(width / 2, btnY, "▶  开 始", {
      fontFamily: "ZCOOL KuaiLe, serif",
      fontSize: "22px",
      color: "#FDF6EA",
    }).setOrigin(0.5);

    const hit = this.add.zone(width / 2, btnY, 240, 80).setOrigin(0.5).setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => {
      this.tweens.add({
        targets: [btnBg, btnText],
        scale: 0.94,
        duration: 90,
        yoyo: true,
        onComplete: () => this.scene.start("PlayScene"),
      });
    });

    // tips + footer seal
    this.add.text(width / 2, height * 0.87, "拖动屏幕移动 · 自动攻击 · 升级时挑 buff", {
      fontFamily: "Noto Sans SC, sans-serif",
      fontSize: "11px",
      color: "#998472",
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.94, "听  蕾  蕾  保  平  安", {
      fontFamily: "Ma Shan Zheng, serif",
      fontSize: "13px",
      color: "#C97064",
      letterSpacing: 0.2,
    }).setOrigin(0.5);
  }
}
