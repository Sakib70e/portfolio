document.addEventListener("DOMContentLoaded", () => {
  // =============== TIMELINE JS ===============
  const wrapper = document.querySelector(".timeline-wrapper");
  const progressLine = document.querySelector(".timeline-line-progress");
  const cards = document.querySelectorAll(".timeline-content");
  const markers = document.querySelectorAll(".timeline-market");

  function updateProgress() {
    const wrapperRect = wrapper.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const startOffset = windowHeight * 0.7;
    const scrollableDistance = wrapperRect.height - startOffset;
    const rawProgress = (windowHeight - wrapperRect.top - startOffset) / scrollableDistance;
    const progress = Math.min(1, Math.max(0, rawProgress));
    progressLine.style.transform = `scaleY(${progress})`;
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.3 }
  );

  cards.forEach((card) => observer.observe(card));
  markers.forEach((marker) => observer.observe(marker));


  // =============== CAROUSEL JS ===============
  let nextDom = document.getElementById('next');
  let prevDom = document.getElementById('prev');
  let carouselDom = document.querySelector('.carousel');
  
  // ⚠️ Only run carousel if it exists (prevents errors on pages without it)
  if (carouselDom) {
    let SliderDom = carouselDom.querySelector('.list');
    let thumbnailBorderDom = document.querySelector('.carousel .thumbnail');
    let timeDom = document.querySelector('.carousel .time');
    
    if (thumbnailBorderDom) {
      let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
      if (thumbnailItemsDom.length > 0) {
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
      }
    }

    let timeRunning = 3000;
    let timeAutoNext = 7000;
    let runTimeOut;
    let runNextAuto;

    if (nextDom) {
      nextDom.onclick = () => showSlider('next');
    }
    if (prevDom) {
      prevDom.onclick = () => showSlider('prev');
    }

    function showSlider(type) {
      let SliderItemsDom = SliderDom.querySelectorAll('.item');
      let thumbnailItemsDom = thumbnailBorderDom.querySelectorAll('.item');
      
      if (type === 'next') {
        SliderDom.appendChild(SliderItemsDom[0]);
        if (thumbnailBorderDom && thumbnailItemsDom.length > 0) {
          thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        }
        carouselDom.classList.add('next');
      } else {
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        if (thumbnailBorderDom && thumbnailItemsDom.length > 0) {
          thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        }
        carouselDom.classList.add('prev');
      }

      clearTimeout(runTimeOut);
      runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
      }, timeRunning);

      clearTimeout(runNextAuto);
      runNextAuto = setTimeout(() => {
        if (nextDom) nextDom.click();
      }, timeAutoNext);
    }

    // Start auto-rotation only if elements exist
    if (nextDom) {
      runNextAuto = setTimeout(() => nextDom.click(), timeAutoNext);
    }
  }


  // =============== HAMBURGER MENU JS ===============
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
});
