(function () {
  const config = {
    type: Phaser.AUTO,
    parent: "game-container",
    width: 360,
    height: 640,
    backgroundColor: "#15110C",
    pixelArt: true,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: "arcade",
      arcade: { gravity: { y: 0 }, debug: false },
    },
    input: { activePointers: 3 },
    scene: [BootScene, MenuScene, PlayScene],
  };

  const game = new Phaser.Game(config);

  game.events.once("ready", () => {
    const loader = document.getElementById("game-loading");
    if (loader) loader.classList.add("hide");
  });
})();
