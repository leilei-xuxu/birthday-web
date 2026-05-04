// BootScene — generates all geometric placeholder textures.
// Real pixel art (per pixel-art-direction.md) drops in here later.
class BootScene extends Phaser.Scene {
  constructor() { super({ key: "BootScene" }); }

  create() {
    // ---- player: 序哥 ----
    this.tex("player", 28, 28, (g) => {
      g.fillStyle(0xF5E9DC, 1); g.fillRoundedRect(6, 14, 16, 14, 3); // shirt
      g.fillStyle(0xFFE6CF, 1); g.fillCircle(14, 9, 6);              // face
      g.fillStyle(0x3A2F26, 1); g.fillRoundedRect(8, 3, 12, 5, 2);   // hair
      g.fillStyle(0xC97064, 1); g.fillRect(7, 14, 14, 3);            // sash
    });

    // ---- ally: 蕾蕾 ----
    this.tex("ally-leilei", 24, 28, (g) => {
      g.fillStyle(0xE8A6A1, 1); g.fillRoundedRect(5, 14, 14, 14, 3); // cardigan
      g.fillStyle(0xFFE6CF, 1); g.fillCircle(12, 9, 6);              // face
      g.fillStyle(0xC97064, 1); g.fillRoundedRect(6, 3, 12, 6, 3);   // hair
    });

    // ---- ally: 阿迪 (with bow) ----
    this.tex("ally-adi", 22, 24, (g) => {
      g.fillStyle(0xE0B36A, 1); g.fillRoundedRect(5, 11, 12, 11, 2); // robe
      g.fillStyle(0xFFE6CF, 1); g.fillCircle(11, 6, 5);              // face
      g.fillStyle(0x3A2F26, 1); g.fillRect(6, 2, 10, 3);             // headband
      g.lineStyle(2, 0x8B5A2B, 1); g.strokeCircle(18, 13, 5);        // bow
    });

    // ---- arrow ----
    this.tex("arrow", 18, 6, (g) => {
      g.fillStyle(0xE0B36A, 1); g.fillRect(0, 2, 14, 2);
      g.fillStyle(0xC97064, 1); g.fillTriangle(14, 0, 18, 3, 14, 6);
    });

    // ---- enemies ----
    this.tex("enemy-mic", 26, 30, (g) => {
      g.fillStyle(0x7A4A99, 1); g.fillRoundedRect(4, 12, 18, 16, 3);
      g.fillStyle(0x4D2E66, 1); g.fillCircle(13, 8, 6);
      g.fillStyle(0xE0B36A, 1); g.fillRect(20, 14, 2, 7); g.fillCircle(21, 13, 2.5);
    });
    this.tex("enemy-ball", 28, 30, (g) => {
      g.fillStyle(0xC93A3A, 1); g.fillRoundedRect(4, 12, 18, 16, 3);
      g.fillStyle(0x6B4B3A, 1); g.fillCircle(13, 8, 6);
      g.fillStyle(0xE0833A, 1); g.fillCircle(22, 22, 4);
    });
    this.tex("enemy-shadow", 26, 28, (g) => {
      g.fillStyle(0x2A2018, 1); g.fillRoundedRect(3, 8, 20, 20, 5);
      g.fillStyle(0xC97064, 1); g.fillCircle(10, 14, 1.5); g.fillCircle(16, 14, 1.5);
    });

    // ---- pickups ----
    this.tex("pkg-gold", 14, 14, (g) => {
      g.fillStyle(0xE0B36A, 1); g.fillRoundedRect(0, 0, 14, 14, 3);
      g.fillStyle(0xC97064, 1); g.fillRect(6, 0, 2, 14); g.fillRect(0, 6, 14, 2);
    });
    this.tex("pkg-rose", 14, 14, (g) => {
      g.fillStyle(0xE8A6A1, 1); g.fillRoundedRect(0, 0, 14, 14, 3);
      g.fillStyle(0xFDF6EA, 1); g.fillRect(6, 0, 2, 14); g.fillRect(0, 6, 14, 2);
    });
    this.tex("heart", 14, 14, (g) => {
      g.fillStyle(0xE8A6A1, 1);
      g.fillCircle(4, 5, 3.5); g.fillCircle(10, 5, 3.5);
      g.fillTriangle(0.5, 6.5, 13.5, 6.5, 7, 13);
    });
    this.tex("talisman", 22, 22, (g) => {
      g.fillStyle(0xC97064, 1); g.fillRoundedRect(2, 2, 18, 18, 3);
      g.fillStyle(0xFDF6EA, 1); g.fillRoundedRect(4, 4, 14, 14, 2);
      g.fillStyle(0xC97064, 1);
      // simplified "听" glyph shape
      g.fillRect(7, 7, 8, 1); g.fillRect(7, 9, 1, 6); g.fillRect(14, 9, 1, 6); g.fillRect(8, 14, 6, 1);
    });
    this.tex("sparkle", 4, 4, (g) => {
      g.fillStyle(0xFFE6CF, 1); g.fillCircle(2, 2, 2);
    });

    // ---- bosses ----
    this.tex("boss-king", 60, 60, (g) => {
      g.fillStyle(0x4A2E66, 1); g.fillRoundedRect(2, 10, 56, 48, 8);   // jersey
      g.fillStyle(0xE0B36A, 1); g.fillCircle(48, 14, 9);                // basketball
      g.fillStyle(0x000, 0.55); g.fillRoundedRect(14, 4, 32, 14, 6);    // hooded shadow
      g.fillStyle(0xE0B36A, 1); g.fillRect(26, 28, 8, 14);              // "23"
    });
    this.tex("boss-crooner", 60, 60, (g) => {
      g.fillStyle(0x222222, 1); g.fillRoundedRect(2, 18, 56, 40, 6);    // jacket
      g.fillStyle(0xD9C8A8, 1); g.fillCircle(50, 22, 5);                // mic head
      g.fillStyle(0x222222, 1); g.fillRect(48, 24, 4, 16);              // mic stem
      g.fillStyle(0x000, 0.7); g.fillRoundedRect(8, 2, 44, 22, 8);      // wide-brim hat shadow
      g.fillStyle(0x111, 1); g.fillRoundedRect(18, 14, 24, 6, 3);       // sunglasses
    });
    this.tex("boss-self", 60, 60, (g) => {
      g.fillStyle(0xF5E9DC, 0.55); g.fillRoundedRect(8, 22, 44, 36, 6); // ghosted shirt
      g.fillStyle(0xFFE6CF, 0.55); g.fillCircle(30, 14, 10);             // ghosted face
      g.fillStyle(0x3A2F26, 0.55); g.fillRoundedRect(20, 4, 22, 8, 3);   // ghosted hair
      g.fillStyle(0xC97064, 0.55); g.fillRect(10, 22, 40, 4);            // ghosted sash
      g.fillStyle(0x6B4B3A, 0.7); g.fillRoundedRect(46, 36, 8, 12, 2);   // takeaway cup
    });
    this.tex("boss-proj", 14, 14, (g) => {
      g.fillStyle(0xC97064, 1); g.fillCircle(7, 7, 6);
      g.fillStyle(0xFDF6EA, 1); g.fillCircle(7, 7, 2);
    });

    const loader = document.getElementById("game-loading");
    if (loader) loader.classList.add("hide");

    this.scene.start("MenuScene");
  }

  tex(key, w, h, draw) {
    const g = this.add.graphics();
    draw(g);
    g.generateTexture(key, w, h);
    g.destroy();
  }
}
