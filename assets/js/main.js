/* ============================================
   ZENOVA NUTRITION - Main JavaScript
   Loader, Navbar, Scroll Effects, Search, AOS
   ============================================ */

(function () {
  'use strict';

  /* ----- PRELOADER ----- */
  window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(function () {
        preloader.classList.add('hidden');
      }, 800);
    }
  });

  /* ----- NAVBAR SCROLL EFFECT ----- */
  const header = document.getElementById('mainHeader');
  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    // Add/remove shadow class
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll to top button visibility
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
      if (currentScroll > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ----- SCROLL TO TOP ----- */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----- SEARCH OVERLAY ----- */
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', function () {
      searchOverlay.classList.add('active');
      setTimeout(function () {
        if (searchInput) searchInput.focus();
      }, 300);
    });

    function closeSearch() {
      searchOverlay.classList.remove('active');
      if (searchInput) searchInput.value = '';
    }

    if (searchClose) {
      searchClose.addEventListener('click', closeSearch);
    }

    searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        closeSearch();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          const term = searchInput.value.trim();
          if (term) {
            window.location.href = 'views/products.html?search=' + encodeURIComponent(term);
          }
        }
      });
    }
  }

  /* ----- CART FLOATING BUTTON ----- */
  const cartFloatBtn = document.getElementById('cartFloatBtn');
  if (cartFloatBtn) {
    cartFloatBtn.addEventListener('click', function () {
      window.location.href = 'views/cart.html';
    });
  }

  /* ----- CONTACT FORM ----- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
      btn.disabled = true;

      setTimeout(function () {
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Mensaje enviado';
        btn.style.background = '#1e5a27';

        setTimeout(function () {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 2500);
      }, 1500);
    });
  }

  /* ----- NEWSLETTER ----- */
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value.trim()) {
        const btn = form.querySelector('button');
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#1e5a27';
        input.value = '';

        setTimeout(function () {
          btn.innerHTML = original;
          btn.style.background = '';
        }, 2000);
      }
    });
  });

  /* ----- SMOOTH SCROLL FOR ANCHOR LINKS ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ----- NAVBAR CLOSE ON CLICK (Mobile) ----- */
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.getElementById('navbarMain');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) {
          toggler.click();
        }
      }
    });
  });

  /* ----- WISHLIST HEART TOGGLE ----- */
  document.addEventListener('click', function (e) {
    const wishlistBtn = e.target.closest('.product-wishlist');
    if (wishlistBtn) {
      const icon = wishlistBtn.querySelector('i');
      if (icon) {
        if (icon.classList.contains('far')) {
          icon.classList.remove('far');
          icon.classList.add('fas');
          icon.style.color = '#FF3131';
        } else {
          icon.classList.remove('fas');
          icon.classList.add('far');
          icon.style.color = '';
        }
      }
    }
  });

  /* ----- AOS INIT ----- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      offset: 50
    });
  }

  /* ----- PAGE-SPECIFIC INIT ----- */
  // Products page - render all products
  if (document.getElementById('allProductsContainer')) {
    const urlParams = new URLSearchParams(window.location.search);
    const catFilter = urlParams.get('category');
    const searchTerm = urlParams.get('search');

    renderAllProducts(catFilter, searchTerm || '');

    // Set category filter dropdown
    const catSelect = document.getElementById('categoryFilter');
    if (catSelect && catFilter) {
      catSelect.value = catFilter;
    }

    // Set search input
    const searchProductsInput = document.getElementById('searchProducts');
    if (searchProductsInput && searchTerm) {
      searchProductsInput.value = searchTerm;
    }
  }

  // Product detail page
  if (document.getElementById('productDetailContainer')) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (productId) {
      renderProductDetail(productId);
    }
  }

  // Cart page
  if (document.getElementById('cartContainer')) {
    renderCart();
  }

  // Categories page
  if (document.getElementById('allCategoriesContainer')) {
    renderCategories();
  }

  // Blog page - filter
  const blogFilterButtons = document.querySelectorAll('.blog-filter-btn');
  blogFilterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      blogFilterButtons.forEach(function (b) {
        b.classList.remove('active', 'btn-zenova-primary');
        b.classList.add('btn-zenova-outline');
      });
      this.classList.remove('btn-zenova-outline');
      this.classList.add('btn-zenova-primary');

      const filter = this.getAttribute('data-filter');
      const cards = document.querySelectorAll('.blog-card-wrapper');
      cards.forEach(function (card) {
        if (!filter || filter === 'all') {
          card.style.display = '';
        } else {
          const cat = card.getAttribute('data-category');
          card.style.display = cat === filter ? '' : 'none';
        }
      });
    });
  });

})();
