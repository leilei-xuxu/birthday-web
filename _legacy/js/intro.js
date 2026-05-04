(function () {
  const KEY = "xuxu_intro_played_v2";
  const params = new URLSearchParams(window.location.search);
  const force = params.has("intro");
  const intro = document.getElementById("intro");
  const hub = document.getElementById("hub");
  const skipBtn = document.getElementById("intro-skip");

  if (!intro || !hub) return;

  const alreadyPlayed = localStorage.getItem(KEY) === "1";

  if (alreadyPlayed && !force) {
    intro.hidden = true;
    intro.style.display = "none";
    hub.hidden = false;
    return;
  }

  intro.removeAttribute("aria-hidden");

  const lines = Array.from(intro.querySelectorAll(".intro-line"));
  const layers = Array.from(intro.querySelectorAll(".intro-layer"));
  const photos = Array.from(intro.querySelectorAll(".intro-photo"));

  // hold time per step (ms) — exhale, not waiting
  const HOLD = [1300, 2000, 1300, 2200, 1300, 2400, 1300, 3200, 3000];
  const timers = [];
  let elapsed = 700;

  lines.forEach((line, i) => {
    const step = Number(line.dataset.step);

    const t = setTimeout(() => {
      line.classList.add("show");
      // swap which layered photo is visible behind this line
      layers.forEach((layer) => {
        layer.classList.toggle("show", Number(layer.dataset.step) === step);
      });
      photos.forEach((photo) => {
        photo.classList.toggle("show", Number(photo.dataset.step) === step);
      });
    }, elapsed);

    timers.push(t);
    elapsed += HOLD[i] || 1500;
  });

  const completionTimer = setTimeout(finish, elapsed + 900);
  timers.push(completionTimer);

  function finish() {
    timers.forEach(clearTimeout);
    intro.classList.add("hide");
    setTimeout(() => {
      intro.hidden = true;
      intro.style.display = "none";
      hub.hidden = false;
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
    }, 1000);
  }

  skipBtn?.addEventListener("click", finish);
})();
