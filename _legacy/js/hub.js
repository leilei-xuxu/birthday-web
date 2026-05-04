(function () {
  const sections = {
    timeline: document.getElementById("section-timeline"),
    son: document.getElementById("section-son"),
    letters: document.getElementById("section-letters"),
  };
  const nav = document.querySelector(".hub-nav");
  const header = document.querySelector(".hub-header");
  const footer = document.querySelector(".hub-footer");

  document.querySelectorAll("[data-section]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openSection(el.dataset.section);
    });
  });

  document.querySelectorAll("[data-section-back]").forEach((btn) => {
    btn.addEventListener("click", closeSection);
  });

  function openSection(id) {
    Object.values(sections).forEach((s) => s && (s.hidden = true));
    if (nav) nav.hidden = true;
    if (header) header.hidden = true;
    if (footer) footer.hidden = true;
    const target = sections[id];
    if (target) {
      target.hidden = false;
      window.scrollTo(0, 0);
    }
  }

  function closeSection() {
    Object.values(sections).forEach((s) => s && (s.hidden = true));
    if (nav) nav.hidden = false;
    if (header) header.hidden = false;
    if (footer) footer.hidden = false;
    window.scrollTo(0, 0);
  }

  // ---- unlock reveal: when the game wins, it sets xx_letter_unlocked.
  // On hub load, swap the locked card into a soft "unlocked" letter and,
  // if we landed via #letters, briefly play the unlock-curtain reveal.
  function applyUnlockState() {
    let unlocked = false;
    try { unlocked = localStorage.getItem("xx_letter_unlocked") === "1"; } catch (e) {}
    if (!unlocked) return;
    const locked = document.getElementById("letter-locked");
    if (!locked) return;
    locked.classList.add("is-unlocked");
    locked.innerHTML =
      '<p class="letter-greeting">序哥，</p>' +
      '<p>谢谢你打败了时间龙。<br>这封信，从 2026 年的春天，递给你。</p>' +
      '<p>谢谢你把"听蕾蕾保平安"当成人生信条。</p>' +
      '<p>我爱你，今年、明年、以后的每一年。</p>' +
      '<p class="letter-sign">— 蕾蕾<br>2026.05.05</p>';
  }

  applyUnlockState();

  // if user arrives at hub via #letters straight from the game victory,
  // open the section and scroll to it.
  if (window.location.hash === "#letters") {
    openSection("letters");
  }
})();
