'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    emailjs: any;
  }
}

// Age calculation logic
export function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();

  if (today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
}

export default function ClientScripts() {
  useEffect(() => {
    // DOM Elements
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const skillItems = document.querySelectorAll('.skill-item');
    const projectCards = document.querySelectorAll('.project-card');
    const contactForm = document.querySelector('#contact-form');

    // Mobile Navigation Toggle
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
      });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId!);
        
        if (targetSection) {
          const offsetTop = (targetSection as HTMLElement).offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Throttle function for performance
    function throttle(func: Function, limit: number = 100) {
      let inThrottle: boolean;
      return function(this: any, ...args: any[]) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      }
    }

    // Enhanced scroll effects with blue theme
    const handleScroll = throttle(() => {
      // Enhanced navbar scroll effect
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
    });

    window.addEventListener('scroll', handleScroll);

    // Active section detection for navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navigationLinks = document.querySelectorAll('.nav-link');

    const navObserverOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          
          // Remove active class from all nav links
          navigationLinks.forEach(link => {
            link.classList.remove('active');
          });
          
          // Add active class to corresponding nav link
          const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }, navObserverOptions);

    // Observe all sections
    sections.forEach(section => {
      navObserver.observe(section);
    });

    // Set initial active state for home section
    const homeLink = document.querySelector('.nav-link[href="#home"]');
    if (homeLink) {
      homeLink.classList.add('active');
    }

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.opacity = '1';
          (entry.target as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.info-card, .skill-category, .project-card, .contact-item');
    animateElements.forEach(el => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(30px)';
      (el as HTMLElement).style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });

    // Enhanced creative skill items with multiple animation layers
    skillItems.forEach((item, index) => {
      // Add stagger delay for entrance animations
      (item as HTMLElement).style.animationDelay = `${index * 0.1}s`;
      
      item.addEventListener('mouseenter', () => {
        // Add continuous glow animation
        (item as HTMLElement).style.animation = 'skillGlow 2s ease-in-out infinite, skillBounce 1s ease-in-out infinite';
        
        // Create multiple particle effects
        createSkillParticles(item as HTMLElement);
        
        // Add shimmer effect to text
        const span = item.querySelector('span');
        if (span) {
          span.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.8) 0%, rgba(59,130,246,1) 50%, rgba(255,255,255,0.8) 100%)';
          span.style.backgroundSize = '200% 100%';
          span.style.webkitBackgroundClip = 'text';
          span.style.webkitTextFillColor = 'transparent';
          span.style.backgroundClip = 'text';
          span.style.animation = 'skillShimmer 1.5s ease-in-out infinite';
        }
        
        // Create floating icons around the skill
        createFloatingIcons(item as HTMLElement);
      });
      
      item.addEventListener('mouseleave', () => {
        // Reset animations
        (item as HTMLElement).style.animation = '';
        
        // Reset text shimmer
        const span = item.querySelector('span');
        if (span) {
          span.style.background = '';
          span.style.webkitBackgroundClip = '';
          span.style.webkitTextFillColor = '';
          span.style.backgroundClip = '';
          span.style.animation = '';
        }
        
        // Clean up floating elements
        const floatingElements = item.querySelectorAll('.floating-particle, .floating-icon');
        floatingElements.forEach(el => el.remove());
      });
      
      // Add touch support for mobile
      item.addEventListener('touchstart', (e) => {
        e.preventDefault();
        item.dispatchEvent(new Event('mouseenter'));
      });
      
      item.addEventListener('touchend', (e) => {
        e.preventDefault();
        setTimeout(() => {
          item.dispatchEvent(new Event('mouseleave'));
        }, 2000); // Auto-hide after 2 seconds on mobile
      });
    });

    // Project cards creative hover animation
    projectCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.classList.add('project-hover-active');
      });
      
      card.addEventListener('mouseleave', () => {
        card.classList.remove('project-hover-active');
      });
    });

    // Typing animation for hero title
    function typeWriter(element: HTMLElement, text: string, speed: number = 100) {
      let i = 0;
      element.innerHTML = '';
      
      function type() {
        if (i < text.length) {
          element.innerHTML += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      }
      type();
    }

    // Initialize typing animation
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const originalText = heroTitle.textContent || '';
      setTimeout(() => {
        typeWriter(heroTitle as HTMLElement, originalText, 80);
      }, 1000);
    }

    // Parallax effect for floating shapes
    const handleShapesScroll = () => {
      const scrolled = window.pageYOffset;
      const shapes = document.querySelectorAll('.shape');
      
      shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        (shape as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleShapesScroll);

    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(this: HTMLElement, e: Event) {
        const mouseEvent = e as MouseEvent;
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = mouseEvent.clientX - rect.left - size / 2;
        const y = mouseEvent.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });

    // Scroll progress indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.style.position = 'fixed';
    scrollProgress.style.top = '0';
    scrollProgress.style.left = '0';
    scrollProgress.style.width = '0%';
    scrollProgress.style.height = '3px';
    scrollProgress.style.background = 'linear-gradient(90deg, #3b82f6, #60a5fa, #93c5fd)';
    scrollProgress.style.zIndex = '9999';
    scrollProgress.style.transition = 'width 0.3s ease';
    document.body.appendChild(scrollProgress);

    const handleProgressScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = scrollPercent + '%';
    };

    window.addEventListener('scroll', handleProgressScroll);

    // Enhanced particle effects for skills
    function createSkillParticles(element: HTMLElement) {
      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${59 + Math.random() * 40}, ${130 + Math.random() * 40}, 246, ${0.6 + Math.random() * 0.4})`;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10';
        
        const angle = (i / 12) * Math.PI * 2;
        const distance = 30 + Math.random() * 20;
        const x = Math.cos(angle) * distance;
        
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.transform = 'translate(-50%, -50%)';
        
        particle.style.animation = `particleOrbit 2s linear infinite`;
        particle.style.animationDelay = `${i * 0.1}s`;
        
        // Add custom properties for orbit animation
        particle.style.setProperty('--orbit-x', x + 'px');
        
        element.appendChild(particle);
      }
    }

    // Create floating icons around skills
    function createFloatingIcons(element: HTMLElement) {
      const icons = ['✨', '⚡', '🔥', '💎', '⭐'];
      
      for (let i = 0; i < 3; i++) {
        const floatingIcon = document.createElement('div');
        floatingIcon.className = 'floating-icon';
        floatingIcon.textContent = icons[Math.floor(Math.random() * icons.length)];
        floatingIcon.style.position = 'absolute';
        floatingIcon.style.fontSize = '12px';
        floatingIcon.style.pointerEvents = 'none';
        floatingIcon.style.zIndex = '15';
        floatingIcon.style.opacity = '0.8';
        
        const side = Math.floor(Math.random() * 4);
        let x, y;
        
        switch(side) {
          case 0:
            x = Math.random() * 100;
            y = -20;
            break;
          case 1:
            x = 120;
            y = Math.random() * 100;
            break;
          case 2:
            x = Math.random() * 100;
            y = 120;
            break;
          case 3:
            x = -20;
            y = Math.random() * 100;
            break;
          default:
            x = 0;
            y = 0;
        }
        
        floatingIcon.style.left = x + '%';
        floatingIcon.style.top = y + '%';
        floatingIcon.style.animation = `floatAround 3s ease-in-out infinite`;
        floatingIcon.style.animationDelay = `${i * 0.5}s`;
        
        element.appendChild(floatingIcon);
      }
    }

    // Loading Screen Functionality
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const progressFill = document.querySelector('.progress-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress > 100) progress = 100;
      
      if (progressFill) (progressFill as HTMLElement).style.width = progress + '%';
      if (progressPercentage) progressPercentage.textContent = Math.round(progress) + '%';
      
      if (progress >= 100) {
        clearInterval(progressInterval);
        
        setTimeout(() => {
          loadingScreen?.classList.add('fade-out');
          mainContent?.classList.add('show');
          
          setTimeout(() => {
            if (loadingScreen) (loadingScreen as HTMLElement).style.display = 'none';
          }, 800);
        }, 500);
      }
    }, 100);

    // EmailJS Integration
    const initEmailJS = () => {
      if (typeof window !== 'undefined' && window.emailjs) {
        window.emailjs.init("YfOnfVLwnwcTZ10N1");
        
        const form = document.getElementById('contact-form');
        if (form) {
          form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            window.emailjs.sendForm('service_5q2gd1i', 'template_s8og90d', form, 'YfOnfVLwnwcTZ10N1')
              .then(function() {
                alert('Message sent successfully!');
              }, function(error: any) {
                alert('Failed to send message: ' + JSON.stringify(error));
              });
            
            (form as HTMLFormElement).reset();
          });
        }
      }
    };

    // Initialize EmailJS when script loads
    setTimeout(initEmailJS, 1000);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleShapesScroll);
      window.removeEventListener('scroll', handleProgressScroll);
      navObserver.disconnect();
      observer.disconnect();
      scrollProgress.remove();
    };
  }, []);

  return null;
}
