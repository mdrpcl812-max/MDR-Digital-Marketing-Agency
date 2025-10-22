// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  // Add mobile navigation toggle functionality if needed in the future
  
  // Add active class to current page in navigation
  const currentLocation = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentLocation.includes(linkPath) && linkPath !== 'index.html') {
      link.classList.add('active');
    } else if (currentLocation.endsWith('/') || currentLocation.endsWith('index.html')) {
      if (linkPath === 'index.html') {
        link.classList.add('active');
      }
    }
  });
  
  // Initialize animations
  initAnimations();
  
  // Header scroll effect
  initHeaderScroll();
  
  // Form submission handling
  const contactForms = document.querySelectorAll('form');
  
  contactForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // In a real project, you would send the form data to a server here
      // For this demo, we'll just show a success message
      const formElements = form.elements;
      let isValid = true;
      
      // Basic form validation
      for (let i = 0; i < formElements.length; i++) {
        if (formElements[i].hasAttribute('required') && !formElements[i].value) {
          isValid = false;
          formElements[i].classList.add('error');
          // Add shake animation
          formElements[i].classList.add('shake');
          setTimeout(() => {
            formElements[i].classList.remove('shake');
          }, 500);
        } else {
          formElements[i].classList.remove('error');
        }
      }
      
      if (isValid) {
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
        
        // Insert success message after the form
        form.parentNode.insertBefore(successMessage, form.nextSibling);
        
        // Add fade-in animation
        successMessage.style.opacity = '0';
        setTimeout(() => {
          successMessage.style.opacity = '1';
        }, 10);
        
        // Reset form
        form.reset();
        
        // Remove success message after 5 seconds with fade-out
        setTimeout(() => {
          successMessage.style.opacity = '0';
          setTimeout(() => {
            successMessage.remove();
          }, 500);
        }, 5000);
      }
    });
  });
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });
});

// Header scroll effect
function initHeaderScroll() {
  const header = document.querySelector('header');
  const scrollThreshold = 50;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Initialize animations
function initAnimations() {
  // Animate elements when they come into view
  const animatedElements = document.querySelectorAll('.about-content, .service-item, .portfolio-item, .contact-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  animatedElements.forEach(element => {
    element.classList.add('pre-animate');
    observer.observe(element);
  });
  
  // Add hover effects to service items
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.classList.add('hover');
    });
    item.addEventListener('mouseleave', () => {
      item.classList.remove('hover');
    });
  });
}

// Add CSS class for error styling
const style = document.createElement('style');
style.textContent = `
  .error {
    border: 1px solid #ff3860 !important;
  }
  
  .success-message {
    background-color: #23d160;
    color: white;
    padding: 15px;
    border-radius: 4px;
    margin-top: 20px;
    text-align: center;
    transition: opacity 0.5s ease;
  }
  
  .pre-animate {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .animate {
    opacity: 1;
    transform: translateY(0);
  }
  
  .shake {
    animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
  }
  
  @keyframes shake {
    10%, 90% { transform: translateX(-2px); }
    20%, 80% { transform: translateX(3px); }
    30%, 50%, 70% { transform: translateX(-5px); }
    40%, 60% { transform: translateX(5px); }
  }
  
  header.scrolled {
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    background-color: rgba(255,255,255,0.95);
    transition: all 0.3s ease;
  }
`;
document.head.appendChild(style);