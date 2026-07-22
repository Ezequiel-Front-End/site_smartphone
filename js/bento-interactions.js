/**
 * Smartphone X - Bento Interactions & Color Customizer Module
 * Handles display brightness demo, interactive chip counters, and 3D color switcher.
 */

window.BentoInteractions = (function () {
  const colorData = {
    obsidian: {
      title: "Titanium Obsidian",
      desc: "Acabamento em titânio fosco profundo com reflexos grafite ultra elegantes.",
      haloColor: "radial-gradient(circle, rgba(40, 40, 50, 0.4) 0%, transparent 70%)"
    },
    cosmos: {
      title: "Deep Cosmos Blue",
      desc: "Azul profundo com pigmentos de titânio acetinado e brilho azul marinho.",
      haloColor: "radial-gradient(circle, rgba(0, 80, 255, 0.45) 0%, transparent 70%)"
    },
    silver: {
      title: "Starlight Silver",
      desc: "Prata de alta pureza esculpida com precisão cirúrgica e acabamento espelhado.",
      haloColor: "radial-gradient(circle, rgba(220, 230, 255, 0.3) 0%, transparent 70%)"
    },
    teal: {
      title: "Cyber Teal",
      desc: "Tom ciano futurista anodizado em camada dupla para máxima durabilidade.",
      haloColor: "radial-gradient(circle, rgba(0, 214, 255, 0.45) 0%, transparent 70%)"
    }
  };

  function init() {
    initBrightnessSlider();
    initColorCustomizer();
  }

  function initBrightnessSlider() {
    const slider = document.getElementById('brightnessSlider');
    const valText = document.getElementById('brightnessValue');
    const displayCard = document.getElementById('bentoDisplayCard');

    if (!slider || !valText) return;

    slider.addEventListener('input', (e) => {
      const val = e.target.value;
      valText.textContent = `${val} nits`;

      if (displayCard) {
        const opacity = 0.5 + (val / 3000) * 0.5;
        displayCard.style.boxShadow = `0 0 ${val / 50}px rgba(0, 214, 255, ${opacity * 0.4})`;
      }
    });
  }

  function initColorCustomizer() {
    const dotBtns = document.querySelectorAll('.color-dot-btn');
    const titleEl = document.getElementById('selectedColorTitle');
    const descEl = document.getElementById('selectedColorDesc');
    const haloEl = document.getElementById('studioLightHalo');

    if (!dotBtns.length) return;

    dotBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        dotBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const colorKey = btn.getAttribute('data-color');
        const data = colorData[colorKey];

        if (data) {
          if (titleEl) titleEl.textContent = data.title;
          if (descEl) descEl.textContent = data.desc;
          if (haloEl) haloEl.style.background = data.haloColor;
        }
      });
    });
  }

  return {
    init
  };
})();
