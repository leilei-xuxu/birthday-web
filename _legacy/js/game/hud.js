// hud.js — DOM chrome bridge.
// Phaser scenes call window.__game.* to drive the HUD,
// boss splash, stage transitions, level-up picker, end screens, unlock.
(function () {
  const $ = (id) => document.getElementById(id);

  const overlay = $("game-overlay");
  const hudHp = $("hud-hp"), hpPips = $("hp-pips");
  const hudStage = $("hud-stage"), hudStageNum = $("hud-stage-num"), hudLevel = $("hud-level");
  const hudBoss = $("hud-boss"), bossName = $("hud-boss-name"), bossFill = $("hud-boss-fill");
  const hudXp = $("hud-xp"), xpFill = $("xp-fill"), xpText = $("xp-text");
  const dropToastWrap = $("drop-toast-wrap");

  const bossCard = $("boss-card");
  const bossCardLabel = $("boss-card-label"),
        bossCardName = $("boss-card-name"),
        bossCardStage = $("boss-card-stage"),
        bossCardFlavor = $("boss-card-flavor");

  const stageCurl = $("stage-curl"),
        stageCurlCh = $("stage-curl-ch"),
        stageCurlNm = $("stage-curl-nm"),
        stageCurlSub = $("stage-curl-sub");

  const upgradeOverlay = $("upgrade-overlay"),
        upgradeCards = $("upgrade-cards");

  const endScreen = $("end-screen");
  const unlockCurtain = $("unlock-curtain");

  function setHp(cur, max) {
    hpPips.innerHTML = "";
    for (let i = 0; i < max; i++) {
      const pip = document.createElement("span");
      pip.className = "hp-pip" + (i < cur ? "" : " empty");
      hpPips.appendChild(pip);
    }
    hudHp.hidden = false;
  }

  function setStage(stage, level) {
    hudStageNum.textContent = "CH " + stage;
    hudLevel.textContent = "LV " + level;
    hudStage.hidden = false;
  }

  function setXp(xp, needed) {
    xpFill.style.width = Math.min(100, (xp / needed) * 100) + "%";
    xpText.textContent = xp + " / " + needed;
    hudXp.hidden = false;
  }

  function setBossHp(name, cur, max) {
    if (cur == null || max == null) {
      hudBoss.classList.remove("show");
      return;
    }
    bossName.textContent = name;
    bossFill.style.width = Math.max(0, (cur / max) * 100) + "%";
    hudBoss.classList.add("show");
  }

  function showBossCard(b) {
    bossCardLabel.textContent = b.label;
    bossCardName.textContent = b.name;
    bossCardStage.textContent = b.stage;
    bossCardFlavor.textContent = b.flavor;
    bossCard.classList.add("show");
    setTimeout(() => bossCard.classList.remove("show"), b.holdMs || 2400);
  }

  function showStageBanner(s) {
    stageCurlCh.textContent = s.ch;
    stageCurlNm.textContent = s.nm;
    stageCurlSub.textContent = s.sub;
    stageCurl.hidden = false;
    stageCurl.classList.remove("leaving");
    // restart animation
    stageCurl.style.animation = "none";
    void stageCurl.offsetWidth;
    stageCurl.style.animation = "";
    setTimeout(() => {
      stageCurl.classList.add("leaving");
      setTimeout(() => { stageCurl.hidden = true; stageCurl.classList.remove("leaving"); }, 700);
    }, 1500);
  }

  function showUpgrades(items, onPick) {
    upgradeCards.innerHTML = "";
    items.forEach((u) => {
      const card = document.createElement("button");
      card.className = "upgrade-card";
      card.innerHTML =
        '<div class="ic">' + u.ic + '</div>' +
        '<div class="nm">' + u.nm + '</div>' +
        '<div class="ds">' + u.ds + '</div>';
      card.addEventListener("click", () => {
        upgradeOverlay.hidden = true;
        upgradeCards.innerHTML = "";
        onPick(u.id);
      });
      upgradeCards.appendChild(card);
    });
    upgradeOverlay.hidden = false;
  }

  function pushToast(msg) {
    const t = document.createElement("div");
    t.className = "drop-toast";
    t.textContent = msg;
    dropToastWrap.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }

  function showWin(stats, onRestart) {
    endScreen.className = "end-screen win";
    endScreen.innerHTML =
      '<div class="label">victory</div>' +
      '<div class="title">回家的路<br>已经亮了</div>' +
      '<div class="script">蕾蕾的信 · 已解锁</div>' +
      '<div class="stats">' + stats.packages + ' 包裹 · ' + stats.time + '</div>' +
      '<button class="end-btn" id="go-letter">去看蕾蕾的信 →</button>' +
      '<button class="end-btn-ghost" id="restart">[ 再玩一次 ]</button>';
    endScreen.hidden = false;
    document.getElementById("go-letter").addEventListener("click", () => {
      try { localStorage.setItem("xx_letter_unlocked", "1"); } catch (e) {}
      window.location.href = "index.html#letters";
    });
    document.getElementById("restart").addEventListener("click", onRestart);

    // curtain reveal slides in over the win moment
    setTimeout(() => {
      unlockCurtain.hidden = false;
    }, 250);
  }

  function showLose(stats, onRestart) {
    endScreen.className = "end-screen lose";
    endScreen.innerHTML =
      '<div class="label">defeat</div>' +
      '<div class="title">记忆守护者<br>倒下了…</div>' +
      '<div class="script">蕾蕾说：再来一次</div>' +
      '<div class="stats">到达 第 ' + stats.stage + ' 章 · ' + stats.packages + ' 包裹</div>' +
      '<button class="end-btn" id="restart">重新开始 →</button>';
    endScreen.hidden = false;
    document.getElementById("restart").addEventListener("click", onRestart);
  }

  function reset() {
    endScreen.hidden = true;
    unlockCurtain.hidden = true;
    bossCard.classList.remove("show");
    hudBoss.classList.remove("show");
    upgradeOverlay.hidden = true;
    stageCurl.hidden = true;
  }

  function showHud() {
    overlay.removeAttribute("aria-hidden");
  }
  function hideHud() {
    overlay.setAttribute("aria-hidden", "true");
    hudHp.hidden = true;
    hudStage.hidden = true;
    hudXp.hidden = true;
    hudBoss.classList.remove("show");
  }

  window.__game = {
    showHud, hideHud, reset,
    setHp, setStage, setXp, setBossHp,
    showBossCard, showStageBanner, showUpgrades, pushToast,
    showWin, showLose,
  };
})();
