const welcomeScreen = document.getElementById('welcomeScreen');
const startButton = document.getElementById('startButton');
const music = document.getElementById('backgroundMusic');
const videos = [...document.querySelectorAll('.memory-video')];

const NORMAL_VOLUME = 0.30; // Música normal: ajusta entre 0.0 y 1.0.
const VIDEO_VOLUME = 0.055; // Música bajita mientras se reproduce un video.
let fadeInterval;

function fadeTo(targetVolume, duration = 700) {
  clearInterval(fadeInterval);
  const initialVolume = music.volume;
  const steps = 25;
  let currentStep = 0;
  fadeInterval = setInterval(() => {
    currentStep += 1;
    music.volume = Math.max(0, Math.min(1,
      initialVolume + (targetVolume - initialVolume) * (currentStep / steps)
    ));
    if (currentStep >= steps) clearInterval(fadeInterval);
  }, duration / steps);
}

startButton.addEventListener('click', async () => {
  // El toque del usuario permite iniciar el audio en la mayoría de navegadores móviles.
  music.volume = 0;
  try {
    await music.play();
    fadeTo(NORMAL_VOLUME, 1400);
  } catch (error) {
    console.warn('No se pudo iniciar el audio. Revisa multimedia/cancion.mp3', error);
  }
  welcomeScreen.classList.add('hide');
  setTimeout(() => welcomeScreen.remove(), 750);
});

videos.forEach((video) => {
  video.addEventListener('play', () => fadeTo(VIDEO_VOLUME, 500));
  const restoreMusic = () => {
    const anotherVideoIsPlaying = videos.some(item => item !== video && !item.paused && !item.ended);
    if (!anotherVideoIsPlaying) fadeTo(NORMAL_VOLUME, 1000);
  };
  video.addEventListener('pause', restoreMusic);
  video.addEventListener('ended', restoreMusic);
});
