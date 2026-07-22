/**
 * Smartphone X - Frame Loader Module
 * Preloads the 240 high-resolution sequence frames in parallel with live progress updates.
 */

window.FrameLoader = (function () {
  const TOTAL_FRAMES = 240;
  const frames = [];
  let loadedCount = 0;

  function getFramePath(index) {
    // Pads number with zeros: 1 -> 001, 12 -> 012, 100 -> 100
    const frameNum = String(index).padStart(3, '0');
    return `./imagens/ezgif-frame-${frameNum}.jpg`;
  }

  function preloadFrames(onProgress, onComplete) {
    loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
        if (onProgress) onProgress(percent, loadedCount, TOTAL_FRAMES);

        if (loadedCount === TOTAL_FRAMES) {
          if (onComplete) onComplete(frames);
        }
      };

      img.onerror = () => {
        console.warn(`Frame failed to load: ${getFramePath(i)}, retrying...`);
        // Fallback retry
        setTimeout(() => {
          img.src = getFramePath(i);
        }, 500);
      };

      frames[i - 1] = img;
    }
  }

  return {
    TOTAL_FRAMES,
    preloadFrames,
    getFrames: () => frames
  };
})();
