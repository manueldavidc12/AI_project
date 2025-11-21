import './styles/base.css';
import './styles/switcher.css';
import { modernDesign } from './designs/modern.js';
import { boldDesign } from './designs/bold.js';
import { content } from './content/en.js';
import { content as contentEs } from './content/es.js';

// Design variants
const designs = {
  modern: modernDesign,
  bold: boldDesign
};

// Content by language
const contentByLang = {
  en: content,
  es: contentEs
};

class LandingPageApp {
  constructor() {
    this.currentDesign = this.getStoredValue('design', 'modern');
    this.currentLanguage = this.getStoredValue('language', 'en');
    this.init();
  }

  getStoredValue(key, defaultValue) {
    const stored = localStorage.getItem(`landing_${key}`);
    return stored || defaultValue;
  }

  setStoredValue(key, value) {
    localStorage.setItem(`landing_${key}`, value);
  }

  init() {
    this.setupVersionSwitcher();
    this.render();
    this.setupSmoothScroll();
  }

  setupVersionSwitcher() {
    const designSelect = document.getElementById('design-select');
    const languageSelect = document.getElementById('language-select');
    const resetBtn = document.getElementById('reset-btn');
    const toggle = document.querySelector('.switcher-toggle');
    const panel = document.querySelector('.switcher-panel');

    // Set initial values
    designSelect.value = this.currentDesign;
    languageSelect.value = this.currentLanguage;

    // Toggle panel
    toggle.addEventListener('click', () => {
      panel.classList.toggle('open');
    });

    // Design change
    designSelect.addEventListener('change', (e) => {
      this.currentDesign = e.target.value;
      this.setStoredValue('design', this.currentDesign);
      this.render();
    });

    // Language change
    languageSelect.addEventListener('change', (e) => {
      this.currentLanguage = e.target.value;
      this.setStoredValue('language', this.currentLanguage);
      this.render();
    });

    // Reset
    resetBtn.addEventListener('click', () => {
      this.currentDesign = 'modern';
      this.currentLanguage = 'en';
      this.setStoredValue('design', this.currentDesign);
      this.setStoredValue('language', this.currentLanguage);
      designSelect.value = this.currentDesign;
      languageSelect.value = this.currentLanguage;
      this.render();
    });

    // Hide switcher in production
    if (import.meta.env.PROD) {
      document.getElementById('version-switcher').style.display = 'none';
    }
  }

  render() {
    const app = document.getElementById('app');
    const currentContent = contentByLang[this.currentLanguage];
    const currentDesignFn = designs[this.currentDesign];

    // Clear and render
    app.innerHTML = currentDesignFn(currentContent);

    // Apply design-specific class
    document.body.className = `design-${this.currentDesign} lang-${this.currentLanguage}`;

    // Setup interactions
    this.setupInteractions();
  }

  setupInteractions() {
    // CTA button tracking (you can add analytics here)
    document.querySelectorAll('[data-cta]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ctaType = e.currentTarget.dataset.cta;
        console.log('CTA clicked:', ctaType);
        // Add your tracking/analytics here
      });
    });

    // Animate elements on scroll
    this.setupScrollAnimations();
  }

  setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  setupSmoothScroll() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }
}

// Initialize app
new LandingPageApp();
