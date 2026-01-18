// ==================== CONSULTANT SCRIPT ==================== 

// Smooth Scroll Behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Form Submission
const consultantForm = document.getElementById('consultant-form');
if (consultantForm) {
  consultantForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const specialty = formData.get('specialty');
    const message = formData.get('message');
    
    // بناء رسالة WhatsApp
    const whatsappMessage = `
*استشارة قانونية جديدة*

الاسم: ${name}
البريد الإلكتروني: ${email}
الهاتف: ${phone}
مجال التخصص: ${specialty}
الرسالة: ${message}
    `.trim();
    
    // رقم الواتساب (مصري: 01015362440 → 201015362440)
    const whatsappPhone = '201015362440';
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodedMessage}`;
    
    // فتح WhatsApp
    window.open(whatsappUrl, '_blank');
    
    showNotification('تم توجيهك إلى WhatsApp! يرجى إرسال الرسالة.', 'success');
    this.reset();
  });
}

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  const styles = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? 'rgba(0, 255, 65, 0.2)' : 'rgba(0, 217, 255, 0.2)'};
    border: 2px solid ${type === 'success' ? '#00ff41' : '#00d9ff'};
    color: ${type === 'success' ? '#00ff41' : '#00d9ff'};
    border-radius: 8px;
    font-weight: 600;
    z-index: 10000;
    animation: slideInUp 0.3s ease;
    backdrop-filter: blur(10px);
  `;
  
  notification.style.cssText = styles;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutDown 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add CSS Animation Styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideOutDown {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(30px);
    }
  }
`;
document.head.appendChild(style);

// Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.about-card, .service-card, .expertise-item, .stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Mouse Movement Effect on Hero Badge
const lawyerBadge = document.querySelector('.lawyer-badge');
if (lawyerBadge) {
  document.addEventListener('mousemove', (e) => {
    const rect = lawyerBadge.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const distance = Math.sqrt(x * x + y * y);
    const radius = rect.width / 2;
    
    if (distance < radius * 2) {
      const angle = Math.atan2(y, x);
      const rotation = angle * (180 / Math.PI);
      lawyerBadge.style.filter = `drop-shadow(${Math.cos(angle) * 20}px ${Math.sin(angle) * 20}px 30px rgba(0, 217, 255, 0.5))`;
    }
  });
}

// Form Input Focus Effect
const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
formInputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.style.transform = 'translateY(-2px)';
  });
  
  input.addEventListener('blur', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Neon Text Animation
const neonText = document.querySelector('.neon-text');
if (neonText) {
  const text = neonText.textContent;
  neonText.innerHTML = text.split('').map((char, i) => 
    `<span style="animation: letterGlow 0.6s ease ${i * 0.05}s;">${char}</span>`
  ).join('');
}

// Add letterGlow animation
const glowStyle = document.createElement('style');
glowStyle.textContent = `
  @keyframes letterGlow {
    from {
      opacity: 0;
      text-shadow: none;
    }
    to {
      opacity: 1;
      text-shadow: 0 0 10px rgba(0, 217, 255, 0.8), 0 0 20px rgba(0, 217, 255, 0.4);
    }
  }
`;
document.head.appendChild(glowStyle);

// Lazy Load Images
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

lazyLoadImages();

// Service Cards Hover Effect
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.filter = 'drop-shadow(0 0 30px rgba(0, 217, 255, 0.5))';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.filter = 'none';
  });
});

// Parallax Effect on Hero Section
const heroLawyer = document.querySelector('.hero-lawyer');
if (heroLawyer) {
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const hero = document.querySelector('.neon-bg');
    if (hero) {
      hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
  });
}

// Typing Effect for Hero Title
const heroTitle = document.querySelector('.neon-title');
if (heroTitle && !heroTitle.classList.contains('typed')) {
  const originalText = heroTitle.textContent;
  heroTitle.textContent = '';
  heroTitle.classList.add('typed');
  
  let index = 0;
  const typing = setInterval(() => {
    if (index < originalText.length) {
      heroTitle.textContent += originalText[index];
      index++;
    } else {
      clearInterval(typing);
    }
  }, 50);
}

// Counter Animation for Stats
function animateCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = stat.textContent.match(/\d+/)[0];
    const suffix = stat.textContent.replace(/\d+/, '');
    let current = 0;
    
    const increment = Math.ceil(target / 50);
    
    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      stat.textContent = current + suffix;
    }, 30);
  });
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats-lawyer');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        animateCounters();
        entry.target.classList.add('animated');
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  
  statsObserver.observe(statsSection);
}

// Mobile Menu Toggle (if added later)
function setupMobileMenu() {
  const navMenu = document.querySelector('.lawyer-nav__menu');
  const navToggle = document.querySelector('.nav-toggle');
  
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }
}

setupMobileMenu();

// Add WhatsApp Contact Link
function setupWhatsAppContact() {
  const whatsappBtn = document.querySelector('[data-whatsapp]');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function() {
      const phone = this.dataset.whatsapp;
      const message = encodeURIComponent('السلام عليكم، أود التواصل بشأن الاستشارات القانونية');
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    });
  }
}

setupWhatsAppContact();

console.log('Consultant Page Loaded Successfully ✓');
