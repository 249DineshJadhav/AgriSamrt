const cropsData = {
  wheat: { yield: 50, seed: 16, irrigate: 800, soil: ['loam', 'clay', 'silt'], months: 'Nov-Apr' },
  rice: { yield: 60, seed: 30, irrigate: 1200, soil: ['loam','silt'], months: 'Jun-Oct' },
  corn: { yield: 45, seed: 22, irrigate: 700, soil: ['loam','sandy'], months: 'Mar-Jul' },
  potato: { yield: 25, seed: 10, irrigate: 550, soil: ['loam','silt','sandy'], months: 'Feb-Jun' },
  tomato: { yield: 20, seed: 10, irrigate: 900, soil: ['loam','silt'], months: 'All year' }
};

const crop = document.getElementById('crop');
const area = document.getElementById('area');
const soil = document.getElementById('soil');
const estimateBtn = document.getElementById('estimateBtn');
const resetBtn = document.getElementById('resetBtn');
const planResult = document.getElementById('planResult');
const costResult = document.getElementById('costResult');
const tips = document.getElementById('tips');

function round(n) { return Math.round(n * 100) / 100; }

function formatCurrency(value) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value); }

function calculatePlan() {
  const cropVal = crop.value;
  const areaVal = parseFloat(area.value);
  const soilVal = soil.value;

  if (!areaVal || areaVal <= 0) {
    alert('Please enter a valid area in acres.');
    return;
  }

  const data = cropsData[cropVal];

  const suitability = data.soil.includes(soilVal) ? 'ideal' : 'moderate';
  const factor = suitability === 'ideal' ? 1 : 0.82;

  const expectedYield = round(data.yield * areaVal * factor);
  const seedCost = round(data.seed * areaVal * 300); // seed rate INR/acre taken rough
  const waterCost = round(data.irrigate * areaVal * 1.8);
  const fertilizerCost = round(areaVal * 1300);
  const totalCost = seedCost + waterCost + fertilizerCost;

  planResult.innerHTML = `
    <p><strong>Crop:</strong> ${cropVal.charAt(0).toUpperCase() + cropVal.slice(1)}</p>
    <p><strong>Area:</strong> ${areaVal} acres</p>
    <p><strong>Expected yield:</strong> ${expectedYield} quintals</p>
    <p><strong>Best sowing period:</strong> ${data.months}</p>
    <p><strong>Soil fitness:</strong> ${suitability}</p>
  `;

  costResult.innerHTML = `
    <p><strong>Total budget estimate:</strong> ${formatCurrency(totalCost)}</p>
    <p><strong>Breakdown:</strong> Seeds ${formatCurrency(seedCost)}, Water ${formatCurrency(waterCost)}, Fertilizer ${formatCurrency(fertilizerCost)}</p>
  `;

  const keyTips = [];
  if (suitability === 'moderate') keyTips.push(`Soil is not ideal for ${cropVal}; add organic matter and do pH check.`);
  if (data.care) keyTips.push(data.care);
  keyTips.push('Rotate crops yearly to maintain soil health.');
  keyTips.push('Use drip irrigation where possible to conserve water.');

  tips.innerHTML = keyTips.map(i => `<li>${i}</li>`).join('');
}

function resetForm() {
  crop.value = 'wheat';
  area.value = '1';
  soil.value = 'loam';
  planResult.textContent = 'Select values and click Calculate.';
  costResult.textContent = '—';
  tips.innerHTML = '<li>Calculated suggestions appear here.</li>';
}

// Counter animation for stats
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const increment = target / 100;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current);
      }
    }, 30);
  });
}

// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

estimateBtn.addEventListener('click', calculatePlan);
resetBtn.addEventListener('click', resetForm);

// Initialize animations
window.addEventListener('load', () => {
  animateCounters();
});

// Slideshow functionality
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

// Preload images to prevent white flash
function preloadImages() {
  const imageUrls = Array.from(slides).map(slide => {
    const style = slide.getAttribute('style');
    const urlMatch = style.match(/url\('([^']+)'\)/);
    return urlMatch ? urlMatch[1] : null;
  }).filter(url => url);

  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
}

function showSlide(index) {
  currentSlideIndex = index;
  
  slides.forEach((slide, i) => {
    if (i === currentSlideIndex) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });
  
  dots.forEach((dot, i) => {
    if (i === currentSlideIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function changeSlide(direction) {
  currentSlideIndex += direction;
  showSlide(currentSlideIndex);
}

function currentSlide(index) {
  currentSlideIndex = index - 1;
  showSlide(currentSlideIndex);
}

// Auto-play slideshow
function autoPlay() {
  currentSlideIndex++;
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  }
  showSlide(currentSlideIndex);
}

// Initialize slideshow
if (slides.length > 0) {
  preloadImages(); // Preload images
  
  // Show slideshow immediately
  showSlide(currentSlideIndex);
  
  setInterval(autoPlay, 3000); // Change slide every 3 seconds
}

// Scroll-triggered animations
function animateOnScroll() {
  const elements = document.querySelectorAll('.card, .stat-item, .feature-item, .tip-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });
}

// Navbar scroll effect
function handleNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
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

// Initialize on load
window.addEventListener('load', () => {
  animateOnScroll();
  animateCounters();
});

// Scroll events
window.addEventListener('scroll', handleNavbarScroll);
