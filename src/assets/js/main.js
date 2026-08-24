(function ($) {
  'use strict';

  // Banner thumbnails are decorative only. Block any old/delegated click
  // handler before it can replace the large banner background.
  document.addEventListener(
    'click',
    function (event) {
      const bannerThumbnail = event.target.closest(
        '.banner__small, .banner-two__posters a'
      );
      if (!bannerThumbnail) return;

      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true
  );

  // Keep a single Lenis instance available to every scroll control.
  let lenisInstance = null;

  //============================ Scroll To Top Js Start ========================
  var btn = $('.scroll-top');

  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 300) {
      btn.addClass('show');
    } else {
      btn.removeClass('show');
    }
  });

  btn.on('click', function (e) {
    e.preventDefault();

    if (lenisInstance) {
      lenisInstance.scrollTo(0, {
        duration: 1.35,
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  });
  //============================ Scroll To Top Js End ========================

  // ============================ Smooth Scroll Start ============================
  // $(document).ready(function () {
  //   initializeLenis();
  //   initializeDashboardDropdown();
  //   if (typeof initializeBannerGsapAnimation === 'function') {
  //     initializeBannerGsapAnimation();
  //   }
  //   // initializeAboutGsapAnimation();
  //   // initializeHowWorkGsapAnimation();
  // });

  // function initializeLenis() {
  //   if (
  //     typeof Lenis === 'undefined' ||
  //     lenisInstance ||
  //     window.matchMedia('(prefers-reduced-motion: reduce)').matches
  //   ) {
  //     return;
  //   }

  //   lenisInstance = new Lenis({
  //     duration: 1.35,
  //     easing: function (t) {
  //       return Math.min(1, 1.001 - Math.pow(2, -10 * t));
  //     },
  //     smoothWheel: true,
  //     syncTouch: false,
  //     wheelMultiplier: 0.75,
  //     touchMultiplier: 0.9,
  //     autoRaf: true,
  //     overscroll: true,
  //     prevent: function (node) {
  //       if (!(node instanceof Element)) return false;

  //       return Boolean(
  //         node.closest(
  //           '[data-lenis-prevent], .select2-results__options, .modal, .offcanvas__area, .product-sidebar, .dashboard-body, .dashboard-sidebar__body'
  //         )
  //       );
  //     },
  //   });

  //   // Keep scroll-dependent UI and animation libraries in sync with Lenis.
  //   lenisInstance.on('scroll', function () {
  //     if (typeof ScrollTrigger !== 'undefined') {
  //       ScrollTrigger.update();
  //     }
  //   });

  //   function getHeaderOffset() {
  //     const header = document.querySelector('.header__area');
  //     return header ? -header.getBoundingClientRect().height : 0;
  //   }

  //   $(document).on(
  //     'click.lenisAnchors',
  //     'a[href*="#"]:not([href="#"]):not([data-bs-toggle]):not([data-sidebar-toggle])',
  //     function (e) {
  //       const linkUrl = new URL(this.href, window.location.href);
  //       const currentUrl = new URL(window.location.href);

  //       if (
  //         linkUrl.origin !== currentUrl.origin ||
  //         linkUrl.pathname.replace(/\/$/, '') !== currentUrl.pathname.replace(/\/$/, '') ||
  //         !linkUrl.hash
  //       ) {
  //         return;
  //       }

  //       const targetId = decodeURIComponent(linkUrl.hash.slice(1));
  //       const target = document.getElementById(targetId);

  //       if (!target) return;

  //       e.preventDefault();

  //       $('.offcanvas__area, .overlay').removeClass('active');

  //       lenisInstance.scrollTo(target, {
  //         offset: getHeaderOffset(),
  //         duration: 1.35,
  //         onComplete: function () {
  //           if (window.location.hash !== linkUrl.hash) {
  //             window.history.pushState(null, '', linkUrl.hash);
  //           }
  //         },
  //       });
  //     }
  //   );

  //   if (window.location.hash) {
  //     window.requestAnimationFrame(function () {
  //       const targetId = decodeURIComponent(window.location.hash.slice(1));
  //       const target = document.getElementById(targetId);

  //       if (target) {
  //         lenisInstance.scrollTo(target, {
  //           offset: getHeaderOffset(),
  //           immediate: true,
  //         });
  //       }
  //     });
  //   }
  // }

  function initializeDashboardDropdown() {
    const profile = document.querySelector('.dashboard__profile');
    if (!profile) return;

    const avatar = profile.querySelector('.dashboard__avatar');
    const submenuParents = profile.querySelectorAll('.dashboard__dropdown-parent');

    function closeSubmenus(exceptWrap) {
      submenuParents.forEach(function (parent) {
        const wrap = parent.closest('.dashboard__dropdown-item-wrap');
        if (wrap !== exceptWrap) {
          wrap.classList.remove('is-submenu-open');
          parent.setAttribute('aria-expanded', 'false');
        }
      });
    }

    function closeDropdown() {
      profile.classList.remove('is-open');
      closeSubmenus();
    }

    if (avatar) {
      avatar.addEventListener('click', function (event) {
        event.stopPropagation();
        const isOpen = profile.classList.toggle('is-open');
        avatar.setAttribute('aria-expanded', String(isOpen));
      });
    }

    submenuParents.forEach(function (parent) {
      parent.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();

        const wrap = parent.closest('.dashboard__dropdown-item-wrap');
        if (!wrap) return;

        const willOpen = !wrap.classList.contains('is-submenu-open');
        closeSubmenus(wrap);
        wrap.classList.toggle('is-submenu-open', willOpen);
        parent.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.addEventListener('click', function (event) {
      if (!profile.contains(event.target)) {
        closeDropdown();
        if (avatar) avatar.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeDropdown();
        if (avatar) avatar.setAttribute('aria-expanded', 'false');
      }
    });
  }

  initializeDashboardDropdown();
  // ============================= Smooth Scroll End =============================

  // ========================= Banner Orbit Slider Start =========================
  // function initializeBannerGsapAnimation() {
  //   return;

  //   const orbit = document.querySelector('.banner__orbit');
  //   if (!orbit || typeof gsap === 'undefined') return;

  //   const cards = gsap.utils.toArray('.banner__small', orbit);
  //   if (!cards.length) return;

  //   const state = { progress: 0 };
  //   const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  //   const bannerBg = document.querySelector('.banner__bg');
  //   const bannerImages = bannerBg ? Array.from(bannerBg.querySelectorAll('img')) : [];
  //   const bannerContent = document.querySelector('.banner__content');
  //   const bannerTitle = document.querySelector('.banner__content__title');
  //   const bannerDescription = document.querySelector('.banner__content__desc');
  //   const bannerTrailer = document.querySelector('.banner__video');
  //   let activeCardIndex = -1;
  //   let orbitTween;
  //   let backgroundTween;
  //   let autoplayTimer;
  //   let activeBgIndex = 0;
  //   let dragStartY = 0;
  //   let dragStartProgress = 0;
  //   let isDragging = false;
  //   let hasDragged = false;

  //   function showBackground(imageSrc, imageAlt) {
  //     if (!bannerImages.length || !imageSrc) return;

  //     const currentImage = bannerImages[activeBgIndex];
  //     const nextBgIndex = (activeBgIndex + 1) % bannerImages.length;
  //     const nextImage = bannerImages[nextBgIndex];

  //     if (currentImage && currentImage.getAttribute('src') === imageSrc) {
  //       return;
  //     }

  //     if (backgroundTween) backgroundTween.kill();

  //     nextImage.src = imageSrc;
  //     nextImage.alt = imageAlt || '';
  //     nextImage.classList.add('is-active');

  //     if (currentImage && currentImage !== nextImage) {
  //       gsap.killTweensOf(currentImage);
  //       backgroundTween = gsap.timeline({
  //         defaults: { ease: 'power2.out' },
  //       });

  //       backgroundTween.to(currentImage, {
  //         opacity: 0,
  //         scale: 1.035,
  //         duration: 0.9,
  //       }, 0);

  //       backgroundTween.fromTo(
  //         nextImage,
  //         { opacity: 0, scale: 1.035 },
  //         {
  //           opacity: 1,
  //           scale: 1,
  //           duration: 1,
  //         },
  //         0
  //       );

  //       currentImage.classList.remove('is-active');
  //     } else {
  //       nextImage.style.opacity = '1';
  //       nextImage.style.transform = 'scale(1)';
  //     }

  //     activeBgIndex = nextBgIndex;
  //   }

  //   function showCardImage(card) {
  //     const image = card.querySelector('img');
  //     if (!image) return;

  //     function updateContent() {
  //       if (bannerTitle) bannerTitle.textContent = card.dataset.title || '';
  //       if (bannerDescription) bannerDescription.textContent = card.dataset.description || '';
  //       if (bannerTrailer && card.dataset.trailer) bannerTrailer.href = card.dataset.trailer;
  //     }

  //     if (bannerContent) {
  //       const contentItems = [bannerTitle, bannerDescription, bannerTrailer].filter(Boolean);
  //       gsap.killTweensOf(contentItems);
  //       gsap.to(contentItems, {
  //         opacity: 0,
  //         y: 10,
  //         duration: 0.22,
  //         stagger: 0.025,
  //         ease: 'power1.in',
  //         overwrite: true,
  //         onComplete: function () {
  //           updateContent();
  //           gsap.fromTo(
  //             contentItems,
  //             { opacity: 0, y: 18 },
  //             {
  //               opacity: 1,
  //               y: 0,
  //               duration: 0.7,
  //               stagger: 0.09,
  //               ease: 'power3.out',
  //               overwrite: true,
  //             }
  //           );
  //         },
  //       });
  //     } else {
  //       updateContent();
  //     }

  //     showBackground(image.src, image.alt);
  //   }

  //   function startAutoplay() {
  //     if (reducedMotion || cards.length < 2) return;
  //     stopAutoplay();
  //     autoplayTimer = window.setInterval(function () {
  //       const nextIndex = (activeCardIndex + 1) % cards.length;
  //       const nextCard = cards[nextIndex];
  //       if (!nextCard) return;
  //       showCardImage(nextCard);
  //     }, 6500);
  //   }

  //   function stopAutoplay() {
  //     if (autoplayTimer) {
  //       window.clearInterval(autoplayTimer);
  //       autoplayTimer = null;
  //     }
  //   }

  //   function renderCards() {
  //     const orbitHeight = orbit.clientHeight;
  //     const orbitWidth = orbit.clientWidth;
  //     let centerCardIndex = 0;
  //     let closestToCenter = 1;

  //     cards.forEach(function (card, index) {
  //       const progress = (state.progress + index / cards.length) % 1;
  //       const angle = progress * Math.PI;
  //       const x = orbitWidth - 70 - Math.sin(angle) * (orbitWidth - 95);
  //       const y = -card.offsetHeight / 2 + progress * orbitHeight;
  //       const focus = Math.sin(angle);
  //       const edgeFade = Math.min(1, progress * 10, (1 - progress) * 10);
  //       const distanceToCenter = Math.abs(progress - 0.5);

  //       if (distanceToCenter < closestToCenter) {
  //         closestToCenter = distanceToCenter;
  //         centerCardIndex = index;
  //       }

  //       gsap.set(card, {
  //         x: x,
  //         y: y,
  //         xPercent: -50,
  //         yPercent: 0,
  //         scale: 0.76 + focus * 0.39,
  //         opacity: (0.55 + focus * 0.45) * edgeFade,
  //         zIndex: Math.round(focus * 10),
  //         force3D: true,
  //       });
  //     });

  //     if (centerCardIndex !== activeCardIndex) {
  //       cards.forEach(function (card, index) {
  //         card.classList.toggle('is-active', index === centerCardIndex);
  //         card.setAttribute('aria-current', index === centerCardIndex ? 'true' : 'false');
  //       });
  //       activeCardIndex = centerCardIndex;
  //       showCardImage(cards[centerCardIndex]);
  //     }
  //   }

  //   renderCards();
  //   window.addEventListener('resize', renderCards);

  //   function startOrbitAnimation() {
  //     if (reducedMotion) return;
  //     if (orbitTween) orbitTween.kill();
  //     orbitTween = gsap.to(state, {
  //       progress: state.progress + 1,
  //       duration: 26,
  //       ease: 'none',
  //       repeat: -1,
  //       onUpdate: renderCards,
  //     });
  //   }

  //   startOrbitAnimation();
  //   startAutoplay();

  //   orbit.addEventListener('pointerdown', function (event) {
  //     stopAutoplay();
  //     if (orbitTween) orbitTween.pause();
  //     dragStartY = event.clientY;
  //     dragStartProgress = state.progress;
  //     isDragging = true;
  //     hasDragged = false;
  //   });

  //   orbit.addEventListener('pointermove', function (event) {
  //     if (!isDragging) return;
  //     const dragDistance = event.clientY - dragStartY;
  //     if (!hasDragged && Math.abs(dragDistance) > 4) {
  //       hasDragged = true;
  //       orbit.classList.add('is-dragging');
  //       orbit.setPointerCapture(event.pointerId);
  //     }
  //     if (!hasDragged) return;
  //     state.progress = dragStartProgress + dragDistance / orbit.clientHeight;
  //     renderCards();
  //   });

  //   function stopOrbitDrag(event) {
  //     if (!isDragging) return;
  //     isDragging = false;
  //     orbit.classList.remove('is-dragging');
  //     if (orbit.hasPointerCapture(event.pointerId)) orbit.releasePointerCapture(event.pointerId);
  //     startOrbitAnimation();
  //     startAutoplay();
  //   }

  //   orbit.addEventListener('pointerup', stopOrbitDrag);
  //   orbit.addEventListener('pointercancel', stopOrbitDrag);

  //   cards.forEach(function (card, index) {
  //     card.addEventListener('click', function (event) {
  //       if (hasDragged) {
  //         event.preventDefault();
  //         return;
  //       }

  //       if (orbitTween) orbitTween.kill();
  //       cards.forEach(function (item, itemIndex) {
  //         item.classList.toggle('is-active', itemIndex === index);
  //         item.setAttribute('aria-current', itemIndex === index ? 'true' : 'false');
  //       });
  //       activeCardIndex = index;
  //       showCardImage(card);
  //       startAutoplay();

  //       const centerProgress = 0.5 - index / cards.length;
  //       const nearestCenter = centerProgress + Math.round(state.progress - centerProgress);
  //       orbitTween = gsap.to(state, {
  //         progress: nearestCenter,
  //         duration: 0.75,
  //         ease: 'power3.inOut',
  //         onUpdate: renderCards,
  //         onComplete: startOrbitAnimation,
  //       });
  //     });
  //   });
  // }
  // ========================== Banner Orbit Slider End ==========================


  // ========================= Header Sticky Js Start ==============
  $(window).on('scroll', function () {
    if ($(window).scrollTop() >= 300) {
      $('.header__area').addClass('fixed-header');
    } else {
      $('.header__area').removeClass('fixed-header');
    }
  });
  // ========================= Header Sticky Js End===================


  //============================ Offcanvas Js Start ============================
  $(document).on('click', '.menu__open', function () {
    $('.offcanvas__area, .overlay').addClass('active');
  });

  $(document).on('click', '.menu__close, .overlay', function () {
    $('.offcanvas__area, .overlay').removeClass('active');
  });

  //============================ Offcanvas Js End ==============================


  // ========================== Add Attribute For Bg Image Js Start =====================
  $('.bg--img').css('background-image', function () {
    var bg = 'url(' + $(this).data('background-image') + ')';
    return bg;
  });
  // ========================== Add Attribute For Bg Image Js End =====================


  // ========================= Odometer Js Start ===================
  if ($('.odometer').length > 0) {
    $(window).on('scroll', function () {
      $('.odometer').each(function () {
        if ($(this).isInViewport()) {
          if (!$(this).data('odometer-started')) {
            $(this).data('odometer-started', true);
            this.innerHTML = $(this).data('odometer-final');
          }
        }
      });
    });
  }
  // isInViewport helper function
  $.fn.isInViewport = function () {
    let elementTop = $(this).offset().top;
    let elementBottom = elementTop + $(this).outerHeight();
    let viewportTop = $(window).scrollTop();
    let viewportBottom = viewportTop + $(window).height();
    return elementBottom > viewportTop && elementTop < viewportBottom;
  };
  // ========================= Odometer Js End ===================


  // ========================= Magnific Popup Js Start ===================
  if ($('.banner__video').length && $.fn.magnificPopup) {
    $('.banner__video').magnificPopup({
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 200,
      preloader: false,
      fixedContentPos: false,
    });
  }
  // ========================= Magnific Popup Js End ===================
  // // ========================= Magnific Popup Js Start ===================
  // $('.promo__video__play').magnificPopup({
  //   type: 'iframe',
  // });
  // // ========================= Magnific Popup Js End ===================


  // ========================= Testimonial Swiper Js Start =====================
  const swiperBanner = new Swiper('.banner__slider', {
    loop: true,
    speed: 1000,
    spaceBetween: 24,
    effect: 'fade',
    // autoplay: {
    //   delay: 2500,
    //   disableOnInteraction: false,
    // },
  });
  // ========================= Testimonial Swiper Js End =====================

  // ========================= New Item Swiper Start =========================
  if ($('.new-item__slider').length) {
    new Swiper('.new-item__slider', {
      slidesPerView: 1,
      spaceBetween: 14,
      speed: 700,
      grabCursor: false,

      navigation: {
        nextEl: '.new-item__next',
        prevEl: '.new-item__prev',
      },

      breakpoints: {
        424: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        576: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 24,
        },
        1500: {
          slidesPerView: 6,
          spaceBetween: 24,
        },
      },
    });
  }
  // ========================== New Item Swiper End ==========================

  // ======================== Season Episode Swiper Start ===================
  if ($('.season__slider').length) {
    new Swiper('.season__slider', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,
      breakpoints: {
        1600: { slidesPerView: 6, spaceBetween: 16 },
        1200: { slidesPerView: 5, spaceBetween: 16 },
        992: { slidesPerView: 4, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 16 },
        576: { slidesPerView: 2, spaceBetween: 15 },
        320: { slidesPerView: 2, spaceBetween: 12 },
      },
    });

  }
  // ========================= Season Episode Swiper End ====================
  // ======================== top-ten Episode Swiper Start ===================
  if ($('.ten-item__slider').length) {
    new Swiper('.ten-item__slider', {
      slidesPerView: 1,
      spaceBetween: 14,
      speed: 700,
      grabCursor: false,

      navigation: {
        nextEl: '.top-ten__prev',
        prevEl: '.top-ten__next',
      },

      breakpoints: {
        424: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        576: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 24,
        },
        1500: {
          slidesPerView: 6,
          spaceBetween: 24,
        },
      },
    });
  }
  // ========================= top 10 Episode Swiper End ====================
  // ======================== populer Episode Swiper Start ===================
  if ($('.popular-item__slider').length) {
    new Swiper('.popular-item__slider', {
      slidesPerView: 1,
      spaceBetween: 14,
      speed: 700,
      grabCursor: false,

      navigation: {
        nextEl: '.popular-item__prev',
        prevEl: '.popular-item__next',
      },

      breakpoints: {
        424: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        576: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 24,
        },
        1500: {
          slidesPerView: 6,
          spaceBetween: 24,
        },
      },
    });
  }

  // ========================= popular Episode Swiper End ====================
  // ========================= live Episode Swiper End ====================
  if ($('.live-tvSwiper').length) {
    new Swiper('.live-tvSwiper', {
      slidesPerView: 7,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.live-tv-item__next',
        prevEl: '.live-tv-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 7,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= live Episode Swiper End ====================
  // ========================= boot Episode Swiper End ====================
  if ($('.boot-item__slider').length) {
    new Swiper('.boot-item__slider', {
      slidesPerView: 7,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.boot-item__next',
        prevEl: '.boot-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 7,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= boot Episode Swiper End ====================
  // ========================= tv-shows Episode Swiper End ====================
  if ($('.tv-shows-item__slider').length) {
    new Swiper('.tv-shows-item__slider', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.tv-shows-item__next',
        prevEl: '.tv-shows-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 7,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= tv-shows Episode Swiper End ====================
  // ========================= kids Episode Swiper End ====================
  if ($('.kids-item__slider').length) {
    new Swiper('.kids-item__slider', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.kids-item__next',
        prevEl: '.kids-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 7,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= kids Episode Swiper End ====================
  // ========================= sports Episode Swiper End ====================
  if ($('.sports-item__slider').length) {
    new Swiper('.sports-item__slider', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.sports-item__next',
        prevEl: '.sports-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 6,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= sports Episode Swiper End ====================
  // ========================= dabbed-content Episode Swiper start ====================
  if ($('.dabbed-content-item__slider').length) {
    new Swiper('.dabbed-content-item__slider', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,

      navigation: {
        nextEl: '.dabbed-content-item__next',
        prevEl: '.dabbed-content-item__prev',
      },

      pagination: {
        el: '.live-tvSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 6,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 1,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= Sports Swiper Start ==========================
  document.querySelectorAll('.sportsSwiper').forEach(function (slider) {
    const section = slider.closest('.trending');

    new Swiper(slider, {
      slidesPerView: 1.35,
      spaceBetween: 12,
      speed: 700,
      grabCursor: true,
      watchOverflow: true,
      navigation: {
        nextEl: section ? section.querySelector('.sports-swiper__next') : null,
        prevEl: section ? section.querySelector('.sports-swiper__prev') : null,
      },
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true,
        dynamicBullets: true,
      },
      breakpoints: {
        424: { slidesPerView: 2, spaceBetween: 12 },
        576: { slidesPerView: 2.5, spaceBetween: 15 },
        768: { slidesPerView: 3, spaceBetween: 16 },
        992: { slidesPerView: 4, spaceBetween: 16 },
        1200: { slidesPerView: 5, spaceBetween: 16 },
        1600: { slidesPerView: 6, spaceBetween: 16 },
      }
    });
  });
  // ========================= sports Episode Swiper End ====================
  // ========================= sports Episode Swiper End ====================
  if ($('.recommendedSwiper').length) {
    new Swiper('.recommendedSwiper', {
      slidesPerView: 6,
      spaceBetween: 16,
      grabCursor: true,

      pagination: {
        el: '.recommendedSwiper .swiper-pagination',
        clickable: true,
      },

      breakpoints: {
        1600: {
          slidesPerView: 6,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 16,
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        320: {
          slidesPerView: 2,
          spaceBetween: 12,
        }
      }
    });
  }
  // ========================= sports Episode Swiper End ====================
  // ========================= Date Range Picker Start ====================
  const dateRangeInput = $('#date-range');

  if (dateRangeInput.length && typeof $.fn.daterangepicker === 'function') {
    dateRangeInput.daterangepicker({
      autoUpdateInput: false,
      opens: 'left',
      drops: 'auto',

      locale: {
        format: 'DD MMM, YYYY',
        separator: ' - ',
        applyLabel: 'Apply',
        cancelLabel: 'Clear'
      }
    });

    dateRangeInput.on('apply.daterangepicker', function (ev, picker) {
      $(this).val(
        picker.startDate.format('DD MMM, YYYY') +
        ' - ' +
        picker.endDate.format('DD MMM, YYYY')
      );
    });

    dateRangeInput.on('cancel.daterangepicker', function () {
      $(this).val('');
    });
  }
  // ========================= Date Range Picker End ====================

  // ==================== Tournament Details Hero Swiper Start ====================
  if ($('.tournamentDetailsSwiper').length) {
    new Swiper('.tournamentDetailsSwiper', {
      slidesPerView: 1,
      speed: 900,
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true,
      },
      autoplay: {
        delay: 6500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: '.tournaments-details__next',
        prevEl: '.tournaments-details__prev',
      },
      pagination: {
        el: '.tournaments-details__pagination',
        clickable: true,
      },
      keyboard: {
        enabled: true,
      },
    });

    $('.tournaments-details__toggle').on('click', function () {
      const toggle = $(this);
      const details = $('#' + toggle.attr('aria-controls'));
      const isOpen = toggle.attr('aria-expanded') === 'true';

      toggle.attr('aria-expanded', String(!isOpen));
      toggle.find('span').text(isOpen ? 'See more' : 'See less');
      details.toggleClass('is-open', !isOpen);
    });
  }
  // ===================== Tournament Details Hero Swiper End =====================

  // ========================= Tournament Swiper Start ======================
  if ($('.tournamentSwiper').length) {
    new Swiper('.tournamentSwiper', {
      slidesPerView: 1.15,
      spaceBetween: 16,
      speed: 650,
      grabCursor: true,
      breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 18 },
        992: { slidesPerView: 4, spaceBetween: 20 },
      },
    });
  }
  // ========================== Tournament Swiper End =======================

  // plyr start //

  // $(document).ready(function () {
  //   if ($('.video__player').length) {
  //     const player = new Plyr('.video__player', {
  //       controls: [
  //         'play-large',
  //         'play',
  //         'progress',
  //         'current-time',
  //         'duration',
  //         'mute',
  //         'volume',
  //         'settings',
  //         'fullscreen'
  //       ],

  //       settings: ['quality', 'speed'],

  //       speed: {
  //         selected: 1,
  //         options: [0.5, 0.75, 1, 1.25, 1.5, 2]
  //       },

  //       autoplay: true,
  //       muted: true,
  //       loop: {
  //         active: true
  //       },

  //       clickToPlay: true,
  //       hideControls: true,
  //       keyboard: {
  //         focused: true,
  //         global: true
  //       }
  //     });
  //   }
  // });

  document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('videoPlayer');

    if (video) {
      const player = new Plyr(video, {
        controls: [
          'play-large',
          'play',
          'progress',
          'current-time',
          'duration',
          'mute',
          'volume',
          'settings',
          'fullscreen'
        ],

        settings: [
          'speed',
          'quality'
        ],

        speed: {
          selected: 1,
          options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]
        },

        ratio: '16:9',

        autoplay: false,

        muted: false,

        loop: {
          active: false
        },

        fullscreen: {
          enabled: true,
          fallback: true,
          iosNative: true
        },

        keyboard: {
          focused: true,
          global: true
        },

        tooltips: {
          controls: true,
          seek: true
        }
      });

      // Player ready
      player.on('ready', function () {
        console.log('Plyr video is ready');
      });

      // Play event
      player.on('play', function () {
        console.log('Video started');
      });

      // Pause event
      player.on('pause', function () {
        console.log('Video paused');
      });

      // Ended event
      player.on('ended', function () {
        console.log('Video ended');
      });
    }
  });

  // plyr end //

  // ========================= New Item Hover Preview Start =================
  // if (false && $('.new-item__card').length) {
  //   const previewCopy = {
  //     'new1.png': { title: 'Adam Dulal', description: 'A heartfelt Bengali drama about ordinary lives, unexpected choices and the relationships that hold everything together.' },
  //     'new2.png': { title: 'Jackpot', description: 'A twist-filled comedy where one lucky break sends a group of unlikely dreamers into complete chaos.' },
  //     'new3.png': { title: 'Bachelor Point Season 5', description: 'The bachelors return with new friendships, bigger problems and the everyday comedy audiences love.' },
  //     'new4.png': { title: "It’s Back", description: 'A spectacular comeback story filled with courage, competition and one final chance to reclaim glory.' },
  //     'new5.png': { title: 'Bachelor Point', description: 'Friendship, football and hilarious misadventures collide in this energetic ensemble favorite.' },
  //     'new6.png': { title: 'Office Prem', description: 'An unexpected workplace romance grows through awkward moments, hidden feelings and everyday office life.' },
  //   };
  //   const preview = $(`
  //     <aside class="new-item-preview" aria-hidden="true">
  //       <div class="new-item-preview__media"><img src="" alt=""></div>
  //       <div class="new-item-preview__body">
  //         <div class="new-item-preview__toolbar">
  //           <a class="new-item-preview__play" href="#" aria-label="Play"><i class="las la-play"></i></a>
  //           <button type="button" aria-label="Add to list"><i class="las la-plus"></i></button>
  //           <button type="button" aria-label="Share"><i class="las la-share-alt"></i></button>
  //           <span class="new-item-preview__type">Film</span>
  //         </div>
  //         <h3 class="new-item-preview__title"></h3>
  //         <div class="new-item-preview__meta"><span class="year"></span><span class="quality"></span><span class="rating"></span></div>
  //         <p class="new-item-preview__description"></p>
  //       </div>
  //     </aside>
  //   `).appendTo('body');
  //   let previewTimer;
  //   let activeCard = null;

  //   const hidePreview = function () {
  //     window.clearTimeout(previewTimer);
  //     previewTimer = window.setTimeout(function () {
  //       preview.removeClass('is-visible').attr('aria-hidden', 'true');
  //       activeCard = null;
  //     }, 150);
  //   };

  //   const placePreview = function (card) {
  //     const rect = card[0].getBoundingClientRect();
  //     const previewWidth = Math.min(390, window.innerWidth - 24);
  //     const estimatedHeight = 355;
  //     const left = Math.max(12, Math.min(window.innerWidth - previewWidth - 12, rect.left + (rect.width - previewWidth) / 2));
  //     let top = rect.top - estimatedHeight - 14;
  //     let origin = 'center bottom';
  //     if (top < 12) {
  //       top = Math.min(window.innerHeight - estimatedHeight - 12, rect.bottom + 14);
  //       origin = 'center top';
  //     }
  //     preview.css({ left: left, top: Math.max(12, top), transformOrigin: origin });
  //   };

  //   $(document).on('mouseenter', '.new-item__card', function () {
  //     const card = $(this);
  //     const image = card.find('.new-item__card__image img');
  //     const src = image.attr('src') || '';
  //     const fileName = src.split('/').pop();
  //     const copy = previewCopy[fileName] || {};
  //     const fallbackTitle = (image.attr('alt') || 'Featured title').replace(/\s+poster$/i, '');
  //     const meta = card.find('.new-item__card__meta > span');

  //     window.clearTimeout(previewTimer);
  //     activeCard = card[0];
  //     preview.find('.new-item-preview__media img').attr({ src: src, alt: (copy.title || fallbackTitle) + ' preview' });
  //     preview.find('.new-item-preview__title').text(copy.title || fallbackTitle);
  //     preview.find('.new-item-preview__description').text(copy.description || 'Discover this featured title, now streaming on Tzone.');
  //     preview.find('.year').text(meta.eq(0).text());
  //     preview.find('.quality').text(card.find('.new-item__card__quality').text());
  //     preview.find('.rating').html('<i class="fas fa-star"></i> ' + card.find('.new-item__card__rating').text().trim());
  //     placePreview(card);

  //     previewTimer = window.setTimeout(function () {
  //       if (activeCard === card[0]) {
  //         preview.addClass('is-visible').attr('aria-hidden', 'false');
  //       }
  //     }, 100);
  //   });

  //   $(document).on('mouseleave', '.new-item__card', hidePreview);
  //   preview.on('mouseenter', function () { window.clearTimeout(previewTimer); });
  //   preview.on('mouseleave', hidePreview);
  //   $(window).on('scroll resize', function () {
  //     preview.removeClass('is-visible').attr('aria-hidden', 'true');
  //     activeCard = null;
  //   });
  //   preview.on('click', 'a, button', function (event) { event.preventDefault(); });
  // }
  // ========================== New Item Hover Preview End ==================

  // ========================= Category Swiper Start =========================
  if ($('.category__slider').length) {
    $('.category__slider .col-lg-2:gt(7)').remove();
    const categorySlides = $('.category__slider .col-lg-2').clone();
    $('.category__slider .swiper-wrapper').append(categorySlides);

    $('.category__slider .col-lg-2').addClass('swiper-slide');

    new Swiper('.category__slider', {
      slidesPerView: 1.4,
      spaceBetween: 16,
      speed: 700,
      grabCursor: true,
      loop: true,
      navigation: {
        nextEl: '.category__next',
        prevEl: '.category__prev',
      },
      pagination: {
        el: '.category__pagination',
        clickable: true,
      },
      breakpoints: {
        480: { slidesPerView: 2, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 16 },
        992: { slidesPerView: 4, spaceBetween: 16 },
        1200: { slidesPerView: 5, spaceBetween: 16 },
        1500: { slidesPerView: 8, spaceBetween: 16 },
      },
    });
  }
  // ========================== Category Swiper End ==========================

  // ========================= Banner Two Swiper Start ======================
  if ($('.banner-two__slider').length) {
    new Swiper('.banner-two__slider', {
      slidesPerView: 1,
      speed: 900,
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: {
        delay: 5500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.banner-two__next',
        prevEl: '.banner-two__prev',
      },
      pagination: {
        el: '.banner-two__pagination',
        clickable: true,
      },
    });
  }

  if ($('.banner-two__posters-slider').length) {
    new Swiper('.banner-two__posters-slider', {
      slidesPerView: 2.15,
      spaceBetween: 10,
      speed: 700,
      loop: true,
      grabCursor: true,
      watchOverflow: true,
      autoplay: {
        delay: 2600,
        disableOnInteraction: false,
      },
      breakpoints: {
        425: {
          slidesPerView: 2.4,
          spaceBetween: 12,
        },
        576: {
          slidesPerView: 3.2,
          spaceBetween: 12,
        },
        768: {
          slidesPerView: 3.6,
          spaceBetween: 14,
        },
        992: {
          slidesPerView: 4.2,
          spaceBetween: 16,
        },
        1200: {
          slidesPerView: 5.15,
          spaceBetween: 18,
        },
        1600: {
          slidesPerView: 5.75,
          spaceBetween: 18,
        },
      },
    });
  }
  // ========================== Banner Two Swiper End =======================

  // ========================= Banner Four Swiper Start ====================
  if ($('.banner-four__slider').length) {
    new Swiper('.banner-four__slider', {
      slidesPerView: 1,
      speed: 900,
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: {
        delay: 6000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.banner-four__next',
        prevEl: '.banner-four__prev',
      },
      pagination: {
        el: '.banner-four__pagination',
        clickable: true,
      },
    });
  }
  // ========================== Banner Four Swiper End =====================

  // ========================= Banner Two Search Start =====================
  $(document).on('click', '.banner-two__search-open', function () {
    const search = $(this).closest('.banner-two__search');
    search.addClass('is-open');
    window.setTimeout(function () {
      search.find('input').trigger('focus');
    }, 250);
  });

  $(document).on('click', '.banner-two__search-close', function () {
    const search = $(this).closest('.banner-two__search');
    search.removeClass('is-open').find('input').val('');
  });

  $(document).on('submit', '.banner-two__search-form', function (event) {
    event.preventDefault();
  });

  $(document).on('click', '.header__search-open', function () {
    const search = $(this).closest('.header__search');
    search.addClass('is-open');
    window.setTimeout(function () {
      search.find('input').trigger('focus');
    }, 250);
  });

  $(document).on('click', '.header-inline-search__open', function () {
    const search = $(this).closest('.header-inline-search');
    search.addClass('is-open');
    window.setTimeout(function () {
      search.find('input').trigger('focus');
    }, 250);
  });

  $(document).on('click', '.header-left__search', function () {
    $('.header-inline-search__open').trigger('click');
  });

  $(document).on('click', '.header-three__search-open', function () {
    const header = $(this).closest('.header-three');
    header.addClass('search-open is-search-open');
    window.setTimeout(function () {
      header.find('.header-three__search input').trigger('focus');
    }, 250);
  });

  $(document).on('click', '.header-three__search-close', function () {
    $(this).closest('.header-three').removeClass('search-open is-search-open').find('.header-three__search input').trigger('blur');
  });

  $(document).on('click', '.header-inline-search__close', function () {
    $(this).closest('.header-inline-search').removeClass('is-open').find('input').trigger('blur');
  });

  $(document).on('submit', '.header-inline-search__form', function (event) {
    event.preventDefault();
  });

  $(document).on('click', '.header__search-close', function () {
    $(this).closest('.header__search').removeClass('is-open').find('input').trigger('blur');
  });

  $(document).on('submit', '.header__search-form', function (event) {
    event.preventDefault();
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') {
      $('.header__search, .header-inline-search').removeClass('is-open').find('input').trigger('blur');
      $('.header-three').removeClass('search-open').find('.header-three__search input').trigger('blur');
      $('.header-three').removeClass('is-search-open').find('.header-three__search input').trigger('blur');
    }
  });

  $(document).on('click', function (event) {
    if (!$(event.target).closest('.header__search, .header-inline-search').length) {
      $('.header__search, .header-inline-search').removeClass('is-open').find('input').trigger('blur');
    }
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') {
      $('.banner-two__search').removeClass('is-open').find('input').trigger('blur');
    }
  });
  // ========================== Banner Two Search End =======================


  // ========================= Select2 Js Start =====================
  const accountCountry = $('.account__country.select2');

  if (accountCountry.length && $.fn.select2 && !accountCountry.hasClass('select2-hidden-accessible')) {
    accountCountry.select2({
      minimumResultsForSearch: Infinity,
      dropdownCssClass: 'account__country-dropdown',
      dropdownParent: $('.account'),
      templateSelection: function (country) {
        return country.id || accountCountry.val();
      }
    });

    accountCountry.trigger('change.select2');

    accountCountry.on('change', function () {
      $('.account__country-value').text($(this).val());
    });
  }

  if ($('.select2').length && $.fn.select2) {
    $('.select2').not('.select2-hidden-accessible').select2();
  }
  // ========================= Select2 Js End =====================


  // ========================= Show Hide Password Js Start ===================
  if ($('.password-show-hide').length) {
    $('.password-show-hide').each(function () {
      $(this).on('click', function () {
        let inputField = $(this).closest('.password__field').find('input');
        let openEye = $(this).find('.open-eye-icon');
        let closeEye = $(this).find('.close-eye-icon');

        if (inputField.attr('type') === "password") {
          inputField.attr('type', 'text');
          openEye.show();
          closeEye.hide();
        } else {
          inputField.attr('type', 'password');
          openEye.hide();
          closeEye.show();
        }
      });
    });
  }
  // ========================= Show Hide Password Js End ===================


  // ========================= Scroll Reveal Js Start ===================
  const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 1500,
    delay: 100,
    reset: false,
  })

  sr.reveal('.banner-two__content, .category, .new-item ,.free-item, .top-ten, .popular-item, .live-tv , .boot-item, .boot-item, .kids-item , .sports-item , .dabbed-content-item', {
    delay: 100,
    interval: 100,
    origin: 'bottom',
  })






  // ========================= Scroll Reveal Js End ===================
  // ========================= Reality-Show Js start ===================

  var swiper = new Swiper('.realitySwiper', {
    slidesPerView: 6,
    spaceBetween: 16,

    navigation: {
      nextEl: '.realitySwiper-next',
      prevEl: '.realitySwiper-prev',
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    breakpoints: {
      1600: {
        slidesPerView: 6,

      },

      1200: {
        slidesPerView: 5,

      },

      992: {
        slidesPerView: 4,

      },

      768: {
        slidesPerView: 3,

      },

      576: {
        slidesPerView: 2,
        spaceBetween: 15,
      },

      320: {
        slidesPerView: 2,
        spaceBetween: 12,
      }
    }
  });
  // ========================= Reality-Show Js End ===================
  // ========================= live Js start ===================
  var swiper = new Swiper('.liveSwiper', {
    slidesPerView: 5,
    spaceBetween: 20,

    navigation: {
      nextEl: '.realitySwiper-next',
      prevEl: '.realitySwiper-prev',
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    breakpoints: {


      1200: {
        slidesPerView: 5,

      },

      992: {
        slidesPerView: 4,

      },

      768: {
        slidesPerView: 3,

      },

      576: {
        slidesPerView: 2,
        spaceBetween: 15,
      },

      320: {
        slidesPerView: 2,
        spaceBetween: 12,
      }
    }
  });
  // ========================= live Js End ===================
  // ========================= free-item__slider start ===================
  if ($('.free-item__slider').length) {
    new Swiper('.free-item__slider', {
      slidesPerView: 1,
      spaceBetween: 14,
      speed: 700,
      grabCursor: false,

      navigation: {
        nextEl: '.free-item__next',
        prevEl: '.free-item__prev',
      },

      breakpoints: {
        424: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        576: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        768: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 24,
        },
        1500: {
          slidesPerView: 6,
          spaceBetween: 24,
        },
      },
    });
  }
  // ========================= free-item Js End ===================


  // ========================== Table Data Label Js Start =====================
  Array.from(document.querySelectorAll('table')).forEach(table => {
    let heading = table.querySelectorAll('thead tr th');
    Array.from(table.querySelectorAll('tbody tr')).forEach((row) => {
      let columArray = Array.from(row.querySelectorAll('td'));
      if (columArray.length <= 1) return;
      columArray.forEach((colum, i) => {
        colum.setAttribute('data-label', heading[i].innerText)
      });
    });
  });
  // ========================== Table Data Label Js End =====================


  // ========================== Label Required Js Start =====================
  $.each($('input, select, textarea'), function (i, element) {
    if (element.hasAttribute('required')) {
      $(element).closest('.form-group').find('label').first().addClass('required');
    }
  });
  // ========================== Label Required Js End =====================


  // ========================= Live Chat Emoji Js Start ===================
  const liveCommentInput = $('.live-chat__form-input');

  if (liveCommentInput.length && $.fn.emojioneArea) {
    liveCommentInput.emojioneArea({
      pickerPosition: 'top',
      filtersPosition: 'top',
      searchPosition: 'top',
      hidePickerOnBlur: true,
      saveEmojisAs: 'unicode',
      shortnames: true,
      recentEmojis: true,
      events: {
        change: function () {
          liveCommentInput.val(this.getText());
        }
      }
    });

    const liveEmojiPicker = liveCommentInput[0].emojioneArea;

    $('.live-chat__form-emoji').on('click', function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (liveEmojiPicker.picker.hasClass('hidden')) {
        liveEmojiPicker.showPicker();
        liveEmojiPicker.setFocus();
      } else {
        liveEmojiPicker.hidePicker();
      }
    });

    $('.live-chat__form').on('submit', function () {
      liveCommentInput.val(liveEmojiPicker.getText());
    });
  }
  // ========================= Live Chat Emoji Js End =====================


  // ========================= Popup Modal Js Start =====================
  const cards = document.querySelectorAll('.popup__card');
  const modal = document.querySelector('.card__modal');

  let activeCard = null;
  let hideTimer = null;

  if (!modal) {
    activeCard = null;
  } else {
    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        clearTimeout(hideTimer);

        if (activeCard !== card) {
          activeCard = card;

          const rect = card.getBoundingClientRect();
          const modalWidth = modal.offsetWidth;
          const modalHeight = modal.offsetHeight;
          const gap = 15;

          let centerX = rect.left + (rect.width / 2);
          let centerY = rect.top + (rect.height / 2);

          // Left / Right boundary
          const minX = modalWidth / 2 + gap;
          const maxX = window.innerWidth - modalWidth / 2 - gap;

          centerX = Math.max(
            minX,
            Math.min(centerX, maxX)
          );

          // Top / Bottom boundary
          const minY = modalHeight / 2 + gap;
          const maxY = window.innerHeight - modalHeight / 2 - gap;

          centerY = Math.max(
            minY,
            Math.min(centerY, maxY)
          );

          modal.style.left = `${centerX}px`;
          modal.style.top = `${centerY}px`;
        }

        modal.classList.add('is-active');
      });

      card.addEventListener('mouseleave', () => {
        hideTimer = setTimeout(() => {
          if (!modal.matches(':hover')) {
            modal.classList.remove('is-active');
            activeCard = null;
          }
        }, 100);
      });
    });

    modal.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);
      modal.classList.add('is-active');
    });

    modal.addEventListener('mouseleave', () => {
      modal.classList.remove('is-active');
      activeCard = null;
    });

    // Page scroll করলে modal hide হবে
    window.addEventListener('scroll', () => {
      clearTimeout(hideTimer);
      modal.classList.remove('is-active');
      activeCard = null;
    }, true);
  }
  // ========================= Popup Modal Js End =====================


  // ========================= Preloader Js Start =====================
  $(window).on("load", function () {
    $(".preloader").fadeOut();
  })
  // ========================= Preloader Js End =====================

})(jQuery);
