import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const loader = document.querySelector('.hero-loader');
  const slides = [...document.querySelectorAll('.visual__slide')];
  const dots = [...document.querySelectorAll('.visual__dot')];
  const progress = document.querySelector('.visual__progress-bar');
  const number = document.querySelector('.visual__number');
  const captionTitle = document.querySelector('.visual__caption-copy strong');
  const captionText = document.querySelector('.visual__caption-copy span');
  const frame = document.querySelector('.visual__frame');
  const visual = document.querySelector('.visual');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const captions = [
    ['Sinds 1929 onderweg', 'Ervaring die meegroeide met elke generatie verwarmingstechniek.'],
    ['Van werkplaats tot woning', 'Lokale vakmensen, duidelijke afspraken en degelijk uitgevoerde installaties.'],
    ['Herkenbare service', 'Eén verwarmingspartner voor advies, plaatsing, onderhoud en herstellingen.'],
    ['Verankerd in Borsbeek', 'Een familiebedrijf dat traditie combineert met hedendaagse techniek.']
  ];

  let activeIndex = 0;
  let isAnimating = false;
  let autoplayCall = null;
  const autoplayDelay = 5.8;

  const setActiveControls = (index) => {
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle('is-active', active);
      dot.toggleAttribute('aria-current', active);
    });
  };

  const updateCaption = (index) => {
    const [title, text] = captions[index];
    number.textContent = String(index + 1).padStart(2, '0');
    captionTitle.textContent = title;
    captionText.textContent = text;
  };

  const restartAutoplay = () => {
    autoplayCall?.kill();
    gsap.killTweensOf(progress);

    if (reduceMotion || document.hidden) {
      gsap.set(progress, { scaleY: 1 });
      return;
    }

    gsap.fromTo(
      progress,
      { scaleY: 0, transformOrigin: 'top center' },
      { scaleY: 1, duration: autoplayDelay, ease: 'none' }
    );

    autoplayCall = gsap.delayedCall(autoplayDelay, () => {
      goToSlide((activeIndex + 1) % slides.length, 1);
    });
  };

  const goToSlide = (nextIndex, direction = 1) => {
    if (isAnimating || nextIndex === activeIndex) {
      restartAutoplay();
      return;
    }

    const current = slides[activeIndex];
    const next = slides[nextIndex];
    const currentImage = current.querySelector('img');
    const nextImage = next.querySelector('img');
    const captionElements = [number, captionTitle, captionText];

    isAnimating = true;
    setActiveControls(nextIndex);

    if (reduceMotion) {
      current.classList.remove('is-active');
      next.classList.add('is-active');
      activeIndex = nextIndex;
      updateCaption(nextIndex);
      isAnimating = false;
      restartAutoplay();
      return;
    }

    const clipStart = direction >= 0
      ? 'polygon(100% 0,100% 0,100% 100%,100% 100%)'
      : 'polygon(0 0,0 0,0 100%,0 100%)';

    gsap.set(next, { autoAlpha: 1, zIndex: 3, clipPath: clipStart });
    gsap.set(nextImage, { scale: 1.16, xPercent: direction >= 0 ? 6 : -6 });
    gsap.set(current, { zIndex: 2 });

    const timeline = gsap.timeline({
      defaults: { ease: 'power4.inOut' },
      onComplete: () => {
        current.classList.remove('is-active');
        next.classList.add('is-active');
        gsap.set(current, { clearProps: 'all' });
        gsap.set(currentImage, { clearProps: 'transform' });
        gsap.set(next, { clearProps: 'all' });
        gsap.set(nextImage, { clearProps: 'transform' });
        activeIndex = nextIndex;
        isAnimating = false;
        restartAutoplay();
      }
    });

    timeline
      .to(captionElements, {
        y: -14,
        opacity: 0,
        duration: .24,
        stagger: .025,
        ease: 'power2.in',
        onComplete: () => updateCaption(nextIndex)
      }, 0)
      .to(currentImage, {
        scale: 1.15,
        xPercent: direction >= 0 ? -4 : 4,
        duration: 1.15
      }, 0)
      .to(next, {
        clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%)',
        duration: 1.15
      }, 0)
      .to(nextImage, {
        scale: 1.08,
        xPercent: 0,
        duration: 1.35
      }, 0)
      .fromTo(captionElements,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: .48, stagger: .045, ease: 'power3.out' },
        .72
      );
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index, index > activeIndex ? 1 : -1));
  });

  const setupMagneticButtons = () => {
    if (reduceMotion || coarsePointer) return;

    document.querySelectorAll('.magnetic').forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * .18;
        const y = (event.clientY - rect.top - rect.height / 2) * .22;
        gsap.to(element, { '--x': `${x}px`, '--y': `${y}px`, duration: .35, ease: 'power3.out' });
      });

      element.addEventListener('pointerleave', () => {
        gsap.to(element, { '--x': '0px', '--y': '0px', duration: .65, ease: 'elastic.out(1,.35)' });
      });
    });
  };

  const setupPointerParallax = () => {
    if (reduceMotion || coarsePointer) return;

    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;

      gsap.to(visual, {
        rotateY: x * 3.4,
        rotateX: y * -2.4,
        x: x * 10,
        y: y * 7,
        duration: 1.3,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      gsap.to('.hero__year', { x: x * 24, y: y * 8, duration: 1.6, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.hero__heat', { x: x * -18, y: y * -10, duration: 1.6, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.hero__copy', { x: x * -5, y: y * -3, duration: 1.3, ease: 'power2.out', overwrite: 'auto' });
    });

    hero.addEventListener('pointerleave', () => {
      gsap.to([visual, '.hero__year', '.hero__heat', '.hero__copy'], {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 1.2,
        ease: 'power3.out'
      });
    });
  };

  const setupScrollMotion = () => {
    if (reduceMotion) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.1
      }
    })
      .to('.hero__copy', { yPercent: -11, opacity: .35, ease: 'none' }, 0)
      .to(visual, { yPercent: 9, scale: .92, rotateZ: 1.5, ease: 'none' }, 0)
      .to('.hero__year', { xPercent: 5, opacity: .4, ease: 'none' }, 0)
      .to('.hero__heat', { yPercent: -14, opacity: .2, ease: 'none' }, 0);
  };

  const playIntro = () => {
    if (reduceMotion) {
      document.body.classList.remove('is-loading');
      restartAutoplay();
      return;
    }

    gsap.set('.loader__year span', { yPercent: 115 });
    gsap.set([
      '.brand', '.navlinks', '.nav-cta', '.eyebrow',
      '.hero__lead', '.hero__actions', '.hero__proof', '.hero__footer'
    ], { opacity: 0 });
    gsap.set('.brand', { y: -16 });
    gsap.set(['.navlinks', '.nav-cta'], { y: -12 });
    gsap.set('.eyebrow', { x: -20 });
    gsap.set(['.hero__lead', '.hero__actions', '.hero__proof'], { y: 24 });
    gsap.set('.hero__title-line > span', { yPercent: 115, rotate: 1.5 });
    gsap.set('.visual__back-card--one', { x: -70, y: -20, rotate: -15, opacity: 0 });
    gsap.set('.visual__back-card--two', { x: 70, y: 35, rotate: 15, opacity: 0 });
    gsap.set(frame, { x: 80, y: 30, rotate: 5, scale: .9, opacity: 0 });
    gsap.set('.seal', { scale: 0, rotate: 80, opacity: 0 });
    gsap.set('.visual__rail', { y: 18, opacity: 0 });
    gsap.set('.visual__progress', { scaleY: 0, transformOrigin: 'bottom' });
    gsap.set('.hero__year', { opacity: 0, x: 80 });
    gsap.set('.hero__heat path', { strokeDasharray: 1000, strokeDashoffset: 1000 });

    const timeline = gsap.timeline({
      defaults: { ease: 'power4.out' },
      onComplete: () => {
        document.body.classList.remove('is-loading');
        loader.remove();
        restartAutoplay();
      }
    });

    timeline
      .to('.loader__year span', { yPercent: 0, duration: .78, stagger: .075 }, 0)
      .to('.loader__line span', { scaleX: 1, duration: .9, ease: 'power2.inOut' }, .25)
      .to('.loader__inner', { y: -24, opacity: 0, duration: .48, ease: 'power2.in' }, 1.12)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: .92, ease: 'power4.inOut' }, 1.2)
      .to('.brand', { opacity: 1, y: 0, duration: .7 }, 1.42)
      .to(['.navlinks', '.nav-cta'], { opacity: 1, y: 0, duration: .6, stagger: .06 }, 1.5)
      .to('.eyebrow', { opacity: 1, x: 0, duration: .58 }, 1.56)
      .to('.hero__title-line > span', { yPercent: 0, rotate: 0, duration: .92, stagger: .09 }, 1.62)
      .to('.hero__lead', { opacity: 1, y: 0, duration: .68 }, 1.98)
      .to('.hero__actions', { opacity: 1, y: 0, duration: .62 }, 2.08)
      .to('.hero__proof', { opacity: 1, y: 0, duration: .62 }, 2.17)
      .to('.hero__year', { opacity: 1, x: 0, duration: 1.1 }, 1.68)
      .to('.hero__heat path', { strokeDashoffset: 0, duration: 1.5, stagger: .12, ease: 'power2.out' }, 1.7)
      .to('.visual__back-card--one', { x: 0, y: 0, rotate: -8, opacity: 1, duration: 1.05 }, 1.72)
      .to('.visual__back-card--two', { x: 0, y: 0, rotate: 8, opacity: 1, duration: 1.05 }, 1.8)
      .to(frame, { x: 0, y: 0, rotate: -2.6, scale: 1, opacity: 1, duration: 1.08 }, 1.82)
      .to('.seal', { scale: 1, rotate: 7, opacity: 1, duration: .9, ease: 'back.out(1.7)' }, 2.13)
      .to('.visual__rail', { y: 0, opacity: 1, duration: .55 }, 2.26)
      .to('.visual__progress', { scaleY: 1, duration: .55 }, 2.3)
      .to('.hero__footer', { opacity: 1, duration: .6 }, 2.25);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      autoplayCall?.pause();
      gsap.pauseTweensOf(progress);
    } else {
      restartAutoplay();
    }
  });

  setupMagneticButtons();
  setupPointerParallax();
  setupScrollMotion();

  if (document.readyState === 'complete') {
    playIntro();
  } else {
    window.addEventListener('load', playIntro, { once: true });
  }
})();
