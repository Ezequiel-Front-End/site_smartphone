/**
 * Smartphone X - Core Application Orchestration
 * Initializes modules, manages navbar states, audio synthesizers, and modal dialogs.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Element References
  const preloader = document.getElementById('preloader');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const preloaderFill = document.getElementById('preloaderFill');
  const navbar = document.getElementById('navbar');
  
  const canvas = document.getElementById('heroCanvas');
  const scrollContainer = document.getElementById('heroScrollContainer');
  const ambientLight = document.getElementById('canvasAmbientLight');

  // Modals
  const specsModal = document.getElementById('specsModal');
  const buyModal = document.getElementById('buyModal');

  // Buttons
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  let isSoundOn = false;
  let audioCtx = null;

  // Initialize Preloader & Frame Loading
  FrameLoader.preloadFrames(
    (percent) => {
      if (preloaderPercent) preloaderPercent.textContent = `${percent}%`;
      if (preloaderFill) preloaderFill.style.width = `${percent}%`;
    },
    (loadedFrames) => {
      // Hide preloader seamlessly
      if (preloader) preloader.classList.add('hidden');

      // Initialize Storytelling Overlays
      Storytelling.init();

      // Initialize Canvas Scroller Engine
      CanvasScroller.init(loadedFrames, canvas, scrollContainer, ambientLight);

      // Initialize Bento & Color Customizer Interactions
      BentoInteractions.init();

      // Setup Navbar Scroll Listener
      setupNavbar();

      // Setup Modals & Event Listeners
      setupModals();

      // Setup Audio Toggle
      setupAudio();
    }
  );

  function setupNavbar() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  function setupModals() {
    // Open Specs Modal
    document.querySelectorAll('[data-open-specs]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (specsModal) specsModal.classList.add('active');
      });
    });

    // Open Buy Modal
    document.querySelectorAll('[data-open-buy]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (buyModal) buyModal.classList.add('active');
      });
    });

    // Close Modals
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (specsModal) specsModal.classList.remove('active');
        if (buyModal) buyModal.classList.remove('active');
      });
    });

    // Storage card selector inside Buy modal
    const storageCards = document.querySelectorAll('.storage-card');
    const totalPriceVal = document.getElementById('totalPriceVal');

    storageCards.forEach(card => {
      card.addEventListener('click', () => {
        storageCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const price = card.getAttribute('data-price');
        if (totalPriceVal && price) {
          totalPriceVal.textContent = `R$ ${price}`;
        }
      });
    });
  }

  function setupAudio() {
    if (!soundToggleBtn) return;

    soundToggleBtn.addEventListener('click', () => {
      isSoundOn = !isSoundOn;
      if (isSoundOn) {
        soundToggleBtn.style.color = 'var(--accent-cyan)';
        soundToggleBtn.style.borderColor = 'var(--accent-cyan)';
        playAmbientSynth();
      } else {
        soundToggleBtn.style.color = 'var(--text-secondary)';
        soundToggleBtn.style.borderColor = 'var(--border-subtle)';
        if (audioCtx) audioCtx.close();
      }
    });
  }

  function playAmbientSynth() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, audioCtx.currentTime); // Soft low sci-fi drone
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
    } catch (err) {
      console.log('Audio init prevented or unsupported');
    }
  }
});
