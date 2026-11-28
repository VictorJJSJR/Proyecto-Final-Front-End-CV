"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsPanel = document.getElementById("settingsPanel");
  const darkModeToggle = document.getElementById("darkModeToggle");
  const musicToggle = document.getElementById("musicToggle");
  const musicPopup = document.getElementById("musicPopup");
  const audio = document.getElementById("ambientAudio");
  const pauseButton = document.getElementById("musicPause");
  const stopButton = document.getElementById("musicStop");
  const closeButton = document.getElementById("musicClose");

  if (!settingsToggle || !settingsPanel || !darkModeToggle || !musicToggle || !musicPopup || !audio) return;

  function setPauseControl(paused) {
    if (!pauseButton) return;
    pauseButton.textContent = paused ? "▶" : "⏸";
    pauseButton.title = paused ? "Reanudar" : "Pausar";
    pauseButton.setAttribute("aria-label", paused ? "Reanudar música" : "Pausar música");
  }

  function stopMusic(hidePopup) {
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch (error) {
      // El navegador puede no permitir buscar antes de cargar los metadatos.
    }
    musicToggle.checked = false;
    setPauseControl(false);
    if (pauseButton) pauseButton.disabled = true;
    if (hidePopup) musicPopup.hidden = true;
  }

  function startMusic() {
    musicPopup.hidden = false;
    if (pauseButton) pauseButton.disabled = false;
    audio.play().catch(function () {
      stopMusic(true);
      musicToggle.focus();
    });
  }

  settingsToggle.addEventListener("click", function () {
    const opening = settingsPanel.hidden;
    settingsPanel.hidden = !opening;
    settingsToggle.setAttribute("aria-expanded", String(opening));
  });

  document.addEventListener("click", function (event) {
    if (!settingsPanel.hidden && !event.target.closest(".site-settings")) {
      settingsPanel.hidden = true;
      settingsToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !settingsPanel.hidden) {
      settingsPanel.hidden = true;
      settingsToggle.setAttribute("aria-expanded", "false");
      settingsToggle.focus();
    }
  });

  darkModeToggle.addEventListener("change", function () {
    document.documentElement.classList.toggle("theme-dark", darkModeToggle.checked);
  });

  musicToggle.addEventListener("change", function () {
    settingsPanel.hidden = true;
    settingsToggle.setAttribute("aria-expanded", "false");
    if (musicToggle.checked) startMusic();
    else stopMusic(true);
  });

  pauseButton?.addEventListener("click", function () {
    if (!musicToggle.checked) return;
    if (audio.paused) startMusic();
    else audio.pause();
  });

  audio.addEventListener("play", function () { setPauseControl(false); });
  audio.addEventListener("pause", function () {
    if (musicToggle.checked && audio.currentTime > 0) setPauseControl(true);
  });

  stopButton?.addEventListener("click", function () {
    stopMusic(false);
  });

  closeButton?.addEventListener("click", function () {
    stopMusic(true);
  });

  stopMusic(true);
});
