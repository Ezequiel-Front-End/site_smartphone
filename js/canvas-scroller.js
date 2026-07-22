/**
 * Smartphone X - Canvas Scroller Engine
 * Ultra-crisp high-DPI HTML5 Canvas renderer for the 240-frame product disassembly animation.
 * Guarantees zero obstruction, exact color matching (#050505), and frame-by-frame responsiveness.
 */

window.CanvasScroller = (function () {
  let canvas, ctx;
  let frames = [];
  let totalFrames = 240;
  
  let targetFrameIndex = 0;
  let currentFrameIndex = 0;
  let animFrameReq = null;

  let containerElement;
  let frameCounterElement;

  function init(loadedFrames, canvasEl, containerEl, ambientEl) {
    frames = loadedFrames;
    totalFrames = frames.length;
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    containerElement = containerEl;
    frameCounterElement = document.getElementById('frameTelemetryBadge');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Start continuous render loop
    renderLoop();
    onScroll(); // Sync initial position
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    renderCurrentFrame();
  }

  function onScroll() {
    if (!containerElement) return;

    const rect = containerElement.getBoundingClientRect();
    const totalScrollableHeight = rect.height - window.innerHeight;

    if (totalScrollableHeight <= 0) return;

    // Calculate scroll progress between 0.0 and 1.0 inside the sticky section
    let progress = -rect.top / totalScrollableHeight;
    progress = Math.max(0, Math.min(1, progress));

    // Map progress to frame index [0 .. 239]
    targetFrameIndex = progress * (totalFrames - 1);

    // Update storytelling overlay text stages
    if (window.Storytelling) {
      window.Storytelling.updateProgress(progress);
    }
  }

  function renderLoop() {
    const diff = targetFrameIndex - currentFrameIndex;
    
    // Smooth lerp (0.35 factor for responsive yet fluid frame tracking)
    if (Math.abs(diff) > 0.001) {
      currentFrameIndex += diff * 0.35;
      renderCurrentFrame();
    }

    animFrameReq = requestAnimationFrame(renderLoop);
  }

  function renderCurrentFrame() {
    if (!frames || frames.length === 0 || !ctx || !canvas) return;

    const frameIdx = Math.round(Math.max(0, Math.min(totalFrames - 1, currentFrameIndex)));
    const img = frames[frameIdx];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = canvas.width;
    const h = canvas.height;

    // Reset transformation matrix to identity for clean buffer rendering
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Fill background with exact deep black #050505
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, w, h);

    // Aspect ratio contain scaling
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;

    let drawW, drawH, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawH = h * 0.92; // 92% viewport height for prominent phone visibility
      drawW = drawH * imgRatio;
    } else {
      drawW = w * 0.92;
      drawH = drawW / imgRatio;
    }

    drawX = (w - drawW) / 2;
    drawY = (h - drawH) / 2;

    // Draw frame centered
    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // Update telemetry badge
    if (frameCounterElement) {
      const displayNum = String(frameIdx + 1).padStart(3, '0');
      const percentDisassembly = Math.round((frameIdx / (totalFrames - 1)) * 100);
      frameCounterElement.textContent = `FRAME ${displayNum}/${totalFrames} • DESMONTAGEM ${percentDisassembly}%`;
    }
  }

  return {
    init,
    getCurrentProgress: () => {
      if (!containerElement) return 0;
      const rect = containerElement.getBoundingClientRect();
      const totalScrollableHeight = rect.height - window.innerHeight;
      if (totalScrollableHeight <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / totalScrollableHeight));
    },
    getCurrentFrameIndex: () => Math.round(currentFrameIndex)
  };
})();
