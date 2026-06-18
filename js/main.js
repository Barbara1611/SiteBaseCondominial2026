document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // NAVBAR SCROLL EFFECT
  // ==========================================================================
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check on init in case page was reloaded scrolled down

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // ==========================================================================
  // ACTIVE NAVIGATION LINK HIGHLIGHTING
  // ==========================================================================
  const currentPath = window.location.pathname;
  let matched = false;

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Match exact page filename or root path
    if (currentPath.endsWith(href) || (href === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))) {
      link.classList.add('active');
      matched = true;
    } else {
      link.classList.remove('active');
    }
  });

  // Default to Home if nothing matched
  if (!matched && navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }

  // ==========================================================================
  // SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Once revealed, we can unobserve
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // FORM CONTACT VALIDATION
  // ==========================================================================
  const contactForms = document.querySelectorAll('.js-contact-form');
  
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const message = form.querySelector('[name="message"]').value.trim();
      const successMsg = form.querySelector('.form-success-message');
      
      // Simple validation
      if (!name || !email || !phone || !message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }
      
      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Por favor, insira um e-mail válido.');
        return;
      }
      
      // Simulate sending data (premium feedback visual)
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.textContent = 'Enviado com sucesso!';
        if (successMsg) {
          successMsg.style.display = 'block';
          successMsg.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
        }
        form.reset();
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          if (successMsg) {
            // Wait 5 seconds and fade out success message
            setTimeout(() => {
              successMsg.style.display = 'none';
            }, 5000);
          }
        }, 2000);
      }, 1500);
    });
  });

  // ==========================================================================
  // DYNAMIC WHATSAPP LINK PREPARATION
  // ==========================================================================
  // Set default message parameters for all whatsapp buttons
  const whatsappButtons = document.querySelectorAll('.js-whatsapp-link');
  const defaultNumber = '5548999268838'; // Contact number
  const defaultText = encodeURIComponent('Olá, gostaria de solicitar um orçamento e conhecer os serviços de gestão da Base Condominial.');
  
  whatsappButtons.forEach(btn => {
    btn.setAttribute('href', `https://wa.me/${defaultNumber}?text=${defaultText}`);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  // ==========================================================================
  // BLOG CATEGORY FILTERS
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (filterBtns.length > 0 && blogCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Toggle card visibility
        blogCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
            card.classList.add('reveal-active');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
