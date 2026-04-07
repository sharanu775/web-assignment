
(function initStickyHeader() {
  const header    = document.getElementById('stickyHeader');
  const hero      = document.getElementById('hero');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const burgerHero = document.getElementById('burgerHero');

  if (!header || !hero) return;

  /* -- IntersectionObserver approach ------------------------- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // hero left the viewport → show sticky header
        if (!entry.isIntersecting) {
          header.classList.add('is-visible');
        } else {
          header.classList.remove('is-visible');
          // also close mobile nav when we scroll back up
          closeMobileNav();
        }
      },
      { threshold: 0.05 } // trigger when 5 % of hero is still visible
    );
    observer.observe(hero);
  } else {
   
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const heroBottom = hero.getBoundingClientRect().bottom;
      if (heroBottom <= 0) {
        header.classList.add('is-visible');
      } else {
        header.classList.remove('is-visible');
        closeMobileNav();
      }
      lastY = window.scrollY;
    }, { passive: true });
  }

 
  function openMobileNav() {
    mobileNav.classList.add('is-open');
    burgerBtn.classList.add('is-open');
    burgerBtn.setAttribute('aria-expanded', 'true');
  }
  function closeMobileNav() {
    mobileNav.classList.remove('is-open');
    burgerBtn.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      isOpen ? closeMobileNav() : openMobileNav();
    });
    // Close on nav link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeMobileNav);
    });
  }

 
  if (burgerHero) {
    burgerHero.addEventListener('click', () => {
      // Scroll slightly so sticky header appears, then open it
      window.scrollBy({ top: 10, behavior: 'smooth' });
      setTimeout(openMobileNav, 350);
    });
  }
})();



(function initCarousel() {
  const track     = document.getElementById('carouselTrack');
  const dotsWrap  = document.getElementById('carouselDots');
  const prevBtn   = document.getElementById('prevBtn');
  const nextBtn   = document.getElementById('nextBtn');

  if (!track) return;

  const slides      = Array.from(track.querySelectorAll('.carousel__slide'));
  const totalSlides = slides.length;

  
  function getSlidesVisible() {
    const w = window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  let current    = 0;          // active slide index (left-most visible)
  let gap        = 24;         // matches CSS gap: 1.5rem = 24px
  let isDragging = false;
  let dragStartX = 0;
  let dragDeltaX = 0;

 
  function buildDots() {
    dotsWrap.innerHTML = '';
    const visible = getSlidesVisible();
    const dotCount = totalSlides - visible + 1; // number of "pages"

    for (let i = 0; i < dotCount; i++) {
      const btn = document.createElement('button');
      btn.className = 'carousel__dot' + (i === current ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
    }
  }

  
  function updateDots() {
    dotsWrap.querySelectorAll('.carousel__dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
    });
  }

  
  function applyTranslate(extra) {
    const slideEl   = slides[0];
    const slideW    = slideEl.getBoundingClientRect().width;
    const offset    = current * (slideW + gap) - (extra || 0);
    track.style.transform = `translateX(-${offset}px)`;
    track.style.transition = extra !== undefined ? 'none' : 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)';
  }

  
  function goTo(index) {
    const visible = getSlidesVisible();
    const maxIndex = totalSlides - visible;
    current = Math.max(0, Math.min(index, maxIndex));
    applyTranslate();
    updateDots();
    updateButtons();
  }

 
  function updateButtons() {
    const visible  = getSlidesVisible();
    const maxIndex = totalSlides - visible;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIndex;
  }

 
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

 
  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragDeltaX = 0;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    dragDeltaX = dragStartX - e.clientX;
    applyTranslate(-(dragDeltaX));
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('is-dragging');
    const threshold = 60;
    if (dragDeltaX > threshold) goTo(current + 1);
    else if (dragDeltaX < -threshold) goTo(current - 1);
    else goTo(current); // snap back
  });

 
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (delta > 50) goTo(current + 1);
    else if (delta < -50) goTo(current - 1);
  }, { passive: true });

  
  track.addEventListener('click', (e) => {
    if (Math.abs(dragDeltaX) > 5) e.stopPropagation();
  });

  
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Re-clamp current if needed
      const visible = getSlidesVisible();
      const maxIndex = totalSlides - visible;
      if (current > maxIndex) current = maxIndex;
      buildDots();
      applyTranslate();
      updateButtons();
    }, 150);
  });

  buildDots();
  applyTranslate();
  updateButtons();
})();



(function initCarouselZoom() {
  const slides = document.querySelectorAll('.carousel__img-wrap');

  slides.forEach((wrap) => {
    const preview  = wrap.querySelector('.zoom-preview');
    const previewImg = preview ? preview.querySelector('img') : null;
    if (!preview || !previewImg) return;

    /* ── Track mousemove for positioning ─────────────────────── */
    wrap.addEventListener('mousemove', (e) => {
      const pw = preview.offsetWidth  || 340;
      const ph = preview.offsetHeight || 260;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

     
      let left = e.clientX + 20;
      let top  = e.clientY - ph / 2;

      
      if (left + pw > vw - 16) left = e.clientX - pw - 20;
      if (top < 16)            top  = 16;
      if (top + ph > vh - 16)  top  = vh - ph - 16;

      preview.style.left = left + 'px';
      preview.style.top  = top  + 'px';

      
      const rect   = wrap.getBoundingClientRect();
      const pctX   = (e.clientX - rect.left)  / rect.width;   // 0-1
      const pctY   = (e.clientY - rect.top)   / rect.height;  // 0-1

      
      const panX = (pctX - 0.5) * -5;  // -2.5% to +2.5%
      const panY = (pctY - 0.5) * -5;
      previewImg.style.transform = `translate(${panX}%, ${panY}%) scale(1.05)`;
    });

    
    wrap.addEventListener('mouseleave', () => {
      previewImg.style.transform = 'translate(0, 0) scale(1.05)';
    });
  });
})();
