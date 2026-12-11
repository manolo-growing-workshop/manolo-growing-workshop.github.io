// Recordings page: transcript toggles, click-to-seek, following the video in the transcript,
// and only one video playing at a time.
// Uses PeerTube's embed API (window.PeerTubePlayer, loaded before this script).
(function () {
  "use strict";

  // How long to leave the transcript alone after the reader scrolls it themselves.
  const MANUAL_SCROLL_PAUSE_MS = 5000;

  function toSeconds(stamp) {
    return stamp.trim().split(":").reduce((total, part) => total * 60 + Number(part), 0);
  }

  const lib = window.PeerTubePlayer;
  const PeerTubePlayer = lib && (lib.PeerTubePlayer || lib);

  // Starting any video (from its own controls or from a transcript) pauses the others.
  const players = [];
  function pauseOthers(active) {
    players.forEach((other) => {
      if (other !== active) other.ready.then(() => other.pause()).catch(() => {});
    });
  }

  document.querySelectorAll(".recording").forEach((section) => {
    const iframe = section.querySelector(".video iframe");
    let player = null;
    if (iframe && PeerTubePlayer) {
      player = new PeerTubePlayer(iframe);
      players.push(player);
      player.addEventListener("play", () => pauseOthers(player));
      player.addEventListener("playbackStatusChange", (state) => { if (state === "playing") pauseOthers(player); });
    }

    const toggle = section.querySelector(".transcript-toggle");
    const panel = toggle && document.getElementById(toggle.getAttribute("aria-controls"));
    if (!panel) return;
    const body = panel.querySelector(".transcript-body");
    let current = null;          // paragraph being played
    let lastManualScroll = 0;

    toggle.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
      if (!panel.hidden && current) scrollToParagraph(current, false);
    });

    // Each paragraph starts at its timestamp.
    const paragraphs = [];
    body.querySelectorAll("p").forEach((p) => {
      const stamp = p.querySelector("em");
      if (!stamp || !/^\d+(:\d+)+$/.test(stamp.textContent.trim())) return;
      p.dataset.t = toSeconds(stamp.textContent);
      paragraphs.push(p);
    });

    if (!player || !paragraphs.length) return;

    body.classList.add("seekable");
    paragraphs.forEach((p) => {
      const stamp = p.querySelector("em");
      stamp.setAttribute("role", "button");
      stamp.setAttribute("tabindex", "0");
      stamp.setAttribute("aria-label", "Play from " + stamp.textContent.trim());
      stamp.title = "Play from here";
      stamp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); seekTo(p); }
      });
      p.addEventListener("click", () => {
        // Selecting text to copy shouldn't jump the video.
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && p.contains(selection.anchorNode)) return;
        seekTo(p);
      });
    });

    function seekTo(p) {
      highlight(p);
      pauseOthers(player);
      player.ready
        .then(() => player.seek(Number(p.dataset.t)))
        .then(() => player.play())
        .catch(() => {});
    }

    ["wheel", "touchmove", "keydown", "mousedown"].forEach((type) =>
      body.addEventListener(type, () => { lastManualScroll = Date.now(); }, { passive: true })
    );

    function scrollToParagraph(p, smooth) {
      if (panel.hidden) return;
      const offset = p.getBoundingClientRect().top - body.getBoundingClientRect().top;
      body.scrollTo({ top: body.scrollTop + offset - body.clientHeight / 3, behavior: smooth ? "smooth" : "auto" });
    }

    function highlight(p) {
      if (p === current) return;
      if (current) current.classList.remove("current");
      current = p;
      if (!p) return;
      p.classList.add("current");
      if (Date.now() - lastManualScroll > MANUAL_SCROLL_PAUSE_MS) scrollToParagraph(p, true);
    }

    player.addEventListener("playbackStatusUpdate", (status) => {
      const position = status && status.position;
      if (typeof position !== "number") return;
      if (!current && position === 0) return;   // don't highlight anything until the video has been started
      let playing = null;
      for (const p of paragraphs) {
        if (Number(p.dataset.t) <= position) playing = p;
        else break;
      }
      highlight(playing);
    });
  });
})();
