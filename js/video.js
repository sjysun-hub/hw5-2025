
window.addEventListener("load", function () {
  console.log("Good job opening the window");

  const video      = document.querySelector("#player1");
  const playBtn    = document.querySelector("#play");
  const pauseBtn   = document.querySelector("#pause");
  const slowBtn    = document.querySelector("#slower");
  const fastBtn    = document.querySelector("#faster");
  const skipBtn    = document.querySelector("#skip");
  const muteBtn    = document.querySelector("#mute");
  const slider     = document.querySelector("#slider");
  const volumeText = document.querySelector("#volume");
  const vintageBtn = document.querySelector("#vintage");
  const origBtn    = document.querySelector("#orig");


  video.autoplay = false;
  video.loop = false;
  console.log("autoplay is set to", video.autoplay);
  console.log("loop is set to", video.loop);

  if (slider && slider.value !== "") {
    video.volume = Math.min(Math.max(Number(slider.value) / 100, 0), 1);
  }
  updateVolumeText();

  function updateVolumeText() {
    if (volumeText) volumeText.textContent = Math.round(video.volume * 100) + "%";
  }

  playBtn?.addEventListener("click", () => {
    video.play();
    updateVolumeText();
    console.log("Play video, volume:", video.volume.toFixed(2));
  });

  pauseBtn?.addEventListener("click", () => {
    video.pause();
    console.log("Pause video");
  });

  const SLOW_FACTOR = 0.9;
  slowBtn?.addEventListener("click", () => {
    video.playbackRate *= SLOW_FACTOR;
    console.log("New speed:", video.playbackRate.toFixed(5));
  });
  fastBtn?.addEventListener("click", () => {
    video.playbackRate /= SLOW_FACTOR;
    console.log("New speed:", video.playbackRate.toFixed(5));
  });

  skipBtn?.addEventListener("click", () => {
    const next = video.currentTime + 10;
    if (next >= video.duration) {
      video.currentTime = 0;
    } else {
      video.currentTime = next;
    }
    console.log("Current time:", video.currentTime.toFixed(2), "sec");
  });

  muteBtn?.addEventListener("click", () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? "Unmute" : "Mute";
    console.log("Muted:", video.muted);
  });

  slider?.addEventListener("input", (e) => {
    const v = Number(e.target.value);
    video.volume = Math.min(Math.max(v / 100, 0), 1);
    updateVolumeText();
    console.log("Volume set to:", video.volume.toFixed(2));
  });

  vintageBtn?.addEventListener("click", () => {
    video.classList.add("oldSchool");
    console.log("Applied oldSchool style");
  });
  origBtn?.addEventListener("click", () => {
    video.classList.remove("oldSchool");
    console.log("Removed oldSchool style");
  });
});
