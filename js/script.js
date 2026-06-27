document.addEventListener('DOMContentLoaded', () => {

  // Page Loader
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 1000);
  }

  // Sticky Navbar
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  // Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 100;
      
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('active');
      }
    }
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load

  // Animated Counters
  const counters = document.querySelectorAll('.counter');
  let hasAnimatedCounters = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const speed = 200; // lower is faster
      const inc = target / speed;
      
      const updateCount = () => {
        const count = +counter.innerText;
        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  const checkCounters = () => {
    if (counters.length === 0) return;
    const statsSection = document.querySelector('.stats-section');
    if (statsSection && !hasAnimatedCounters) {
      const sectionTop = statsSection.getBoundingClientRect().top;
      if (sectionTop < window.innerHeight - 100) {
        animateCounters();
        hasAnimatedCounters = true;
      }
    }
  };
  window.addEventListener('scroll', checkCounters);
  checkCounters();

  // Testimonials Carousel
  const dots = document.querySelectorAll('.testimonial-dot');
  const items = document.querySelectorAll('.testimonial-item');
  let currentTestimonial = 0;
  let testimonialInterval;

  const showTestimonial = (index) => {
    items.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    items[index].classList.add('active');
    dots[index].classList.add('active');
  };

  if (dots.length > 0) {
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        resetInterval();
      });
    });

    const nextTestimonial = () => {
      currentTestimonial = (currentTestimonial + 1) % items.length;
      showTestimonial(currentTestimonial);
    };

    const resetInterval = () => {
      clearInterval(testimonialInterval);
      testimonialInterval = setInterval(nextTestimonial, 5000);
    };

    resetInterval();
  }

  // Floating Video Close Logic
  const closeFloatingVideo = document.querySelector('.close-floating-video');
  const floatingVideoContainer = document.querySelector('.floating-video-container');
  if (closeFloatingVideo && floatingVideoContainer) {
    closeFloatingVideo.addEventListener('click', () => {
      floatingVideoContainer.style.display = 'none';
    });
  }
});
