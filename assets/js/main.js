(function () {
  "use strict";

  // Entrance animation: add .in the first time a piece scrolls into view.
  var items = document.querySelectorAll(".rise");
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          seen.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { seen.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Drone video: plays over the still photo while it is on screen, then holds
  // its last frame. The photo stays if the file is missing or cannot play.
  var frame = document.querySelector(".frame[data-video]");
  var src = frame && frame.getAttribute("data-video");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (src && !calm && "IntersectionObserver" in window) {
    var video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    video.preload = "auto";
    video.addEventListener("playing", function () { video.classList.add("on"); });
    frame.querySelector(".sky").after(video);

    new IntersectionObserver(function (entries) {
      var visible = entries[entries.length - 1].isIntersecting;
      if (visible && !video.src) { video.src = src; }
      if (visible && !video.ended) {
        var start = video.play();
        if (start) { start.catch(function () {}); }
      } else if (video.src) {
        video.pause();
      }
    }, { threshold: 0.15 }).observe(frame);
  }
})();
