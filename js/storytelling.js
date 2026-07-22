/**
 * Smartphone X - Storytelling Module
 * Controls side-flanked text card overlays, active link indicators in navbar, and section triggers based on scroll progress.
 */

window.Storytelling = (function () {
  let storyCards = [];
  let navLinks = [];

  function init() {
    storyCards = Array.from(document.querySelectorAll('.story-card'));
    navLinks = Array.from(document.querySelectorAll('.nav-link'));
  }

  function updateProgress(progress) {
    if (!storyCards || storyCards.length === 0) return;

    // Timeline percentages across the 240 frames disassembly sequence:
    // Stage 0 (HERO): 0.00 - 0.15 (Frames 1 - 36)
    // Stage 1 (ENGENHARIA): 0.15 - 0.40 (Frames 36 - 96: Disassembling internal layers)
    // Stage 2 (PERFORMANCE): 0.40 - 0.65 (Frames 96 - 156: Peak exploded view & Quantum chip)
    // Stage 3 (CAMERA): 0.65 - 0.85 (Frames 156 - 204: Camera module floating)
    // Stage 4 (FINAL + CTA): 0.85 - 1.00 (Frames 204 - 240: Reassembling back together)

    let activeIndex = -1;

    if (progress >= 0 && progress < 0.15) {
      activeIndex = 0;
    } else if (progress >= 0.15 && progress < 0.40) {
      activeIndex = 1;
    } else if (progress >= 0.40 && progress < 0.65) {
      activeIndex = 2;
    } else if (progress >= 0.65 && progress < 0.85) {
      activeIndex = 3;
    } else if (progress >= 0.85) {
      activeIndex = 4;
    }

    storyCards.forEach((card, idx) => {
      if (idx === activeIndex) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // Sync navbar active link
    if (navLinks.length > 0) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (activeIndex >= 0 && activeIndex < navLinks.length) {
        navLinks[activeIndex].classList.add('active');
      }
    }
  }

  return {
    init,
    updateProgress
  };
})();
