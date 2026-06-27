(function () {
  let wasPlaying = false;

  function getVideo() {
    return document.querySelector('video');
  }

  // Pause when cursor leaves the YouTube page
  document.addEventListener('mouseleave', () => {
    const video = getVideo();
    if (video && !video.paused) {
      video.pause();
      wasPlaying = true;
      console.log('🎬 YouTube paused (cursor left)');
    }
  });

  // Resume when cursor comes back
  document.addEventListener('mouseenter', () => {
    const video = getVideo();
    if (video && wasPlaying) {
      video.play().catch((err) => {
        console.warn('Could not auto-resume:-', err.message);
      });
      wasPlaying = false;
      console.log('▶️ YouTube resumed (cursor returned)');
    }
  });
})();