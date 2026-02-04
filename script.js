// ============================================
// PREMIUM FITNESS COURSE LANDING PAGE
// Interactive JavaScript
// ============================================

// Initialize page loader immediately
initPageLoader();

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initHeaderScroll();
  initMobileMenu();
  initAccordions();
  initFAQ();
  initScrollReveal();
  initSmoothScroll();
  initHeroImage();
  initCountdown();
  initBeforeAfterSliders();
  initStickyCTA();
  initLiveViewers();
  initBmiCalculator();
  initCalorieCalculator();
  initProgressSimulator();
  initExitIntent();
});

// ============================================
// BMI CALCULATOR
// ============================================
function initBmiCalculator() {
  const calculateBtn = document.getElementById('calculateBmi');
  const heightInputsDiv = document.getElementById('heightInputs');
  const heightLabel = document.getElementById('heightLabel');
  const weightLabel = document.getElementById('weightLabel');
  const weightInput = document.getElementById('weight');
  const bmiScore = document.getElementById('bmiScore');
  const bmiCategory = document.getElementById('bmiCategory');
  const meterPointer = document.getElementById('meterPointer');
  const recommendation = document.getElementById('bmiRecommendation');
  const unitBtns = document.querySelectorAll('.unit-btn');

  if (!calculateBtn) return;

  let currentUnit = 'metric';

  // Unit toggle functionality
  unitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      unitBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentUnit = btn.dataset.unit;

      if (currentUnit === 'metric') {
        heightLabel.textContent = 'Height (cm)';
        weightLabel.textContent = 'Weight (kg)';
        heightInputsDiv.innerHTML = '<input type="number" id="height" placeholder="e.g., 170" min="100" max="250">';
        weightInput.placeholder = 'e.g., 70';
        weightInput.min = '30';
        weightInput.max = '300';
      } else {
        heightLabel.textContent = 'Height (ft & in)';
        weightLabel.textContent = 'Weight (lbs)';
        heightInputsDiv.innerHTML = `
          <input type="number" id="heightFt" placeholder="ft" min="3" max="8" style="flex: 1;">
          <input type="number" id="heightIn" placeholder="in" min="0" max="11" style="flex: 1;">
        `;
        weightInput.placeholder = 'e.g., 154';
        weightInput.min = '66';
        weightInput.max = '660';
      }

      // Clear previous result
      bmiScore.textContent = '--';
      bmiCategory.textContent = 'Enter your details';
      meterPointer.style.left = '0%';
    });
  });

  calculateBtn.addEventListener('click', () => {
    let heightCm, weightKg;

    if (currentUnit === 'metric') {
      const heightInput = document.getElementById('height');
      heightCm = parseFloat(heightInput?.value);
      weightKg = parseFloat(weightInput.value);

      if (!heightCm || !weightKg || heightCm < 100 || weightKg < 30) {
        bmiScore.textContent = '??';
        bmiCategory.textContent = 'Please enter valid values';
        return;
      }
    } else {
      const heightFt = parseFloat(document.getElementById('heightFt')?.value) || 0;
      const heightIn = parseFloat(document.getElementById('heightIn')?.value) || 0;
      const weightLbs = parseFloat(weightInput.value);

      if (heightFt < 3 || !weightLbs || weightLbs < 66) {
        bmiScore.textContent = '??';
        bmiCategory.textContent = 'Please enter valid values';
        return;
      }

      // Convert to metric
      heightCm = (heightFt * 30.48) + (heightIn * 2.54);
      weightKg = weightLbs * 0.453592;
    }

    // Calculate BMI: weight(kg) / height(m)^2
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const bmiRounded = bmi.toFixed(1);

    // Animate the score
    bmiScore.textContent = bmiRounded;

    // Determine category and position
    let category, position, categoryClass, recommendationText;

    if (bmi < 18.5) {
      category = 'Underweight';
      position = (bmi / 18.5) * 25;
      categoryClass = 'underweight';
      recommendationText = '💪 You need to build muscle mass! The DIY Programme includes high-calorie meal plans and muscle-building workout routines perfect for you.';
    } else if (bmi < 25) {
      category = 'Normal Weight';
      position = 25 + ((bmi - 18.5) / 6.5) * 25;
      categoryClass = 'normal';
      recommendationText = '✅ Great job! You\'re at a healthy weight. The DIY Programme can help you optimize your physique and build lean muscle.';
    } else if (bmi < 30) {
      category = 'Overweight';
      position = 50 + ((bmi - 25) / 5) * 25;
      categoryClass = 'overweight';
      recommendationText = '🔥 The DIY Programme is PERFECT for you! Our proven fat loss strategies will help you shed those extra kilos while preserving muscle.';
    } else {
      category = 'Obese';
      position = Math.min(75 + ((bmi - 30) / 10) * 25, 100);
      categoryClass = 'obese';
      recommendationText = '🎯 It\'s time for a transformation! The DIY Programme has helped 2,500+ people like you lose weight with sustainable, enjoyable methods.';
    }

    bmiCategory.textContent = category;
    meterPointer.style.left = `${position}%`;

    // Update recommendation
    recommendation.className = `bmi-recommendation ${categoryClass}`;
    recommendation.innerHTML = `<p>${recommendationText}</p><a href="#pricing" class="btn btn-primary" style="margin-top: 16px; display: inline-flex;">Start My Transformation</a>`;
  });

  // Allow Enter key to calculate
  document.querySelector('.bmi-inputs').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      calculateBtn.click();
    }
  });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.getElementById('header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check initial state
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');
  const closeBtn = document.getElementById('closeMenu');
  const menuLinks = menu.querySelectorAll('a');

  const openMenu = () => {
    menu.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    menu.classList.remove('active');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      closeMenu();
    }
  });
}

// ============================================
// CURRICULUM ACCORDIONS
// ============================================
function initAccordions() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all accordions
      accordionItems.forEach(acc => acc.classList.remove('active'));

      // Toggle current accordion
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Open first accordion by default
  if (accordionItems.length > 0) {
    accordionItems[0].classList.add('active');
  }
}

// ============================================
// FAQ ACCORDIONS
// ============================================
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all FAQs
      faqItems.forEach(faq => faq.classList.remove('active'));

      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  revealOnScroll(); // Check initial state
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// HERO IMAGE PLACEHOLDER
// ============================================
function initHeroImage() {
  const heroImage = document.getElementById('heroImage');

  // Create a gradient placeholder if image fails to load
  heroImage.onerror = () => {
    heroImage.style.display = 'none';

    const wrapper = heroImage.parentElement;
    wrapper.style.background = 'linear-gradient(135deg, #1a1a25 0%, #0a0a0f 100%)';
    wrapper.style.aspectRatio = '4/5';
    wrapper.style.display = 'flex';
    wrapper.style.alignItems = 'center';
    wrapper.style.justifyContent = 'center';

    const placeholder = document.createElement('div');
    placeholder.innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <div style="font-size: 80px; margin-bottom: 20px;">💪</div>
        <div style="font-size: 24px; font-weight: 700; background: linear-gradient(135deg, #ff6b35, #f72585); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Your Transformation Awaits</div>
      </div>
    `;
    wrapper.appendChild(placeholder);
  };

  // Trigger error handler if no src
  if (!heroImage.src || heroImage.src.endsWith('hero-image.jpg')) {
    heroImage.dispatchEvent(new Event('error'));
  }
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();

    ripple.style.cssText = `
      position: absolute;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleEffect 0.6s ease-out;
      pointer-events: none;
    `;

    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleEffect {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  const updateCounter = () => {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start).toLocaleString();
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toLocaleString();
    }
  };

  updateCounter();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const text = stat.textContent;
        const num = parseInt(text.replace(/[^0-9]/g, ''));
        if (num && !stat.classList.contains('animated')) {
          stat.classList.add('animated');
          // Keep original format (with + or %)
          const suffix = text.replace(/[0-9,]/g, '');
          animateCounter(stat, num, 3000); // Slower animation - 3 seconds
          setTimeout(() => {
            stat.textContent = num.toLocaleString() + suffix;
          }, 3100);
        }
      });
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stats-bar, .hero-stats').forEach(section => {
  statsObserver.observe(section);
});

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const scrolled = window.scrollY;

  if (scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
  }
}, { passive: true });

// ============================================
// FLOATING CARDS MOUSE FOLLOW
// ============================================
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.floating-card');
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  cards.forEach((card, index) => {
    const factor = index === 0 ? 1 : -1;
    card.style.transform = `translateY(${Math.sin(Date.now() / 1000) * 15}px) translate(${x * factor}px, ${y * factor}px)`;
  });
});

console.log('🚀 DIY Programme Landing Page Loaded Successfully!');

// ============================================
// COUNTDOWN TIMER
// ============================================
function initCountdown() {
  // Set countdown to 24 hours from now (resets on page load)
  let totalSeconds = 24 * 60 * 60; // 24 hours

  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!hoursEl || !minutesEl || !secondsEl) return;

  const updateCountdown = () => {
    if (totalSeconds <= 0) {
      totalSeconds = 24 * 60 * 60; // Reset
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');

    totalSeconds--;
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ============================================
// BEFORE/AFTER SLIDER
// ============================================
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll('.ba-slider');

  sliders.forEach(slider => {
    const beforeImg = slider.querySelector('.ba-before');
    const handle = slider.querySelector('.ba-handle');

    if (!beforeImg || !handle) return;

    let isDragging = false;

    const updateSlider = (x) => {
      const rect = slider.getBoundingClientRect();
      let percentage = ((x - rect.left) / rect.width) * 100;
      percentage = Math.max(0, Math.min(100, percentage));

      beforeImg.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
      handle.style.left = `${percentage}%`;
    };

    // Mouse events
    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        updateSlider(e.clientX);
      }
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch events
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      updateSlider(e.touches[0].clientX);
    });

    document.addEventListener('touchmove', (e) => {
      if (isDragging) {
        updateSlider(e.touches[0].clientX);
      }
    });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });
  });
}

// ============================================
// STICKY CTA BAR
// ============================================
function initStickyCTA() {
  const stickyCta = document.getElementById('stickyCta');
  const pricingSection = document.getElementById('pricing');

  if (!stickyCta || !pricingSection) return;

  const handleScroll = () => {
    const pricingRect = pricingSection.getBoundingClientRect();
    const scrollY = window.scrollY;

    // Show sticky CTA after scrolling past 500px but before pricing section
    if (scrollY > 500 && pricingRect.top > window.innerHeight) {
      stickyCta.classList.add('visible');
    } else {
      stickyCta.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// ============================================
// LIVE VIEWERS COUNTER
// ============================================
function initLiveViewers() {
  const viewerCount = document.getElementById('viewerCount');

  if (!viewerCount) return;

  // Random fluctuation between 30-80 viewers
  const updateViewers = () => {
    const base = 45;
    const variation = Math.floor(Math.random() * 35) - 15; // -15 to +20
    const count = Math.max(25, base + variation);
    viewerCount.textContent = count;
  };

  // Update every 3-8 seconds randomly
  const scheduleUpdate = () => {
    const delay = 3000 + Math.random() * 5000;
    setTimeout(() => {
      updateViewers();
      scheduleUpdate();
    }, delay);
  };

  scheduleUpdate();
}

// ============================================
// NOTIFICATION TOAST (Bonus Social Proof)
// ============================================
function showSocialProofToast() {
  const names = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Anjali', 'Rohan', 'Megha'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad', 'Kolkata'];
  const times = ['2 minutes', '5 minutes', '8 minutes', '12 minutes', '15 minutes'];

  const name = names[Math.floor(Math.random() * names.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const time = times[Math.floor(Math.random() * times.length)];

  // Create toast if doesn't exist
  let toast = document.getElementById('socialToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'socialToast';
    toast.style.cssText = `
      position: fixed;
      bottom: 100px;
      left: 24px;
      background: rgba(18, 18, 26, 0.95);
      border: 1px solid rgba(247, 37, 133, 0.3);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      z-index: 998;
      backdrop-filter: blur(10px);
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      transform: translateX(-120%);
      transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      max-width: 320px;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div style="font-size: 1.5rem;">🎉</div>
    <div>
      <div style="font-weight: 600; font-size: 0.9rem; color: #fff;">${name} from ${city}</div>
      <div style="font-size: 0.8rem; color: rgba(255,255,255,0.6);">Enrolled ${time} ago</div>
    </div>
  `;

  // Show toast
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
  }, 100);

  // Hide after 4 seconds
  setTimeout(() => {
    toast.style.transform = 'translateX(-120%)';
  }, 4000);
}

// Show social proof toasts periodically
setTimeout(() => {
  showSocialProofToast();
  setInterval(showSocialProofToast, 30000); // Every 30 seconds
}, 10000); // First one after 10 seconds

// ============================================
// CALORIE CALCULATOR
// ============================================
function initCalorieCalculator() {
  const calculateBtn = document.getElementById('calculateCalories');
  const goalBtns = document.querySelectorAll('.goal-btn');

  if (!calculateBtn) return;

  let selectedGoal = 'maintain';

  // Goal button selection
  goalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goalBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGoal = btn.dataset.goal;
    });
  });

  calculateBtn.addEventListener('click', () => {
    const age = parseFloat(document.getElementById('age')?.value);
    const gender = document.getElementById('gender')?.value;
    const height = parseFloat(document.getElementById('calorieHeight')?.value);
    const weight = parseFloat(document.getElementById('calorieWeight')?.value);
    const activity = parseFloat(document.getElementById('activity')?.value);

    if (!age || !height || !weight) {
      alert('Please fill in all fields');
      return;
    }

    // Mifflin-St Jeor Equation for BMR
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // TDEE (Total Daily Energy Expenditure)
    let tdee = bmr * activity;

    // Adjust based on goal
    let dailyCalories;
    if (selectedGoal === 'lose') {
      dailyCalories = tdee - 500; // 500 calorie deficit
    } else if (selectedGoal === 'gain') {
      dailyCalories = tdee + 300; // 300 calorie surplus
    } else {
      dailyCalories = tdee;
    }

    // Calculate macros
    const protein = weight * 2; // 2g per kg bodyweight
    const fats = (dailyCalories * 0.25) / 9; // 25% calories from fats
    const carbs = (dailyCalories - (protein * 4) - (fats * 9)) / 4;

    // Update display with animation
    animateValue('dailyCalories', 0, Math.round(dailyCalories), 1000);
    animateValue('dailyProtein', 0, Math.round(protein), 1000);
    animateValue('dailyCarbs', 0, Math.round(carbs), 1000);
    animateValue('dailyFats', 0, Math.round(fats), 1000);
  });

  function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }
}

// ============================================
// PROGRESS SIMULATOR
// ============================================
function initProgressSimulator() {
  const weekSlider = document.getElementById('weekSlider');
  const currentWeek = document.getElementById('currentWeek');
  const simFatLoss = document.getElementById('simFatLoss');
  const simMuscle = document.getElementById('simMuscle');
  const simEnergy = document.getElementById('simEnergy');
  const simConfidence = document.getElementById('simConfidence');
  const stageMarkers = document.querySelectorAll('.stage-marker');

  if (!weekSlider) return;

  weekSlider.addEventListener('input', () => {
    const week = parseInt(weekSlider.value);
    currentWeek.textContent = week;

    // Calculate stats based on week
    const fatLoss = (week * 1.2).toFixed(1); // ~1.2 kg per week
    const muscle = (week * 0.3).toFixed(1); // ~0.3 kg per week
    const energy = Math.min(50 + week * 4, 100); // 50% -> 100%
    const confidence = Math.min(50 + week * 4.5, 100); // 50% -> 100%

    simFatLoss.textContent = fatLoss;
    simMuscle.textContent = muscle;
    simEnergy.textContent = energy + '%';
    simConfidence.textContent = confidence + '%';

    // Update stage markers
    stageMarkers.forEach(marker => {
      const markerWeek = parseInt(marker.dataset.week);
      if (week >= markerWeek) {
        marker.classList.add('active');
      } else {
        marker.classList.remove('active');
      }
    });
  });

  // Initialize first stage as active
  stageMarkers[0].classList.add('active');
}

// ============================================
// EXIT INTENT POPUP
// ============================================
function initExitIntent() {
  const exitPopup = document.getElementById('exitPopup');
  const exitPopupClose = document.getElementById('exitPopupClose');
  const exitCountdown = document.getElementById('exitCountdown');

  if (!exitPopup) return;

  let hasShownPopup = false;
  let countdownInterval;

  // Detect exit intent (mouse leaving viewport)
  document.addEventListener('mouseout', (e) => {
    if (hasShownPopup) return;

    // Check if mouse is leaving from the top
    if (e.clientY < 10 && e.relatedTarget === null) {
      showExitPopup();
    }
  });

  function showExitPopup() {
    hasShownPopup = true;
    exitPopup.classList.add('active');
    startCountdown();
  }

  function hideExitPopup() {
    exitPopup.classList.remove('active');
    clearInterval(countdownInterval);
  }

  function startCountdown() {
    let seconds = 300; // 5 minutes

    countdownInterval = setInterval(() => {
      seconds--;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      exitCountdown.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

      if (seconds <= 0) {
        clearInterval(countdownInterval);
      }
    }, 1000);
  }

  // Close popup handlers
  exitPopupClose.addEventListener('click', hideExitPopup);
  exitPopup.addEventListener('click', (e) => {
    if (e.target === exitPopup) {
      hideExitPopup();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && exitPopup.classList.contains('active')) {
      hideExitPopup();
    }
  });
}

// ============================================
// PAGE LOADER
// ============================================
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPercent = document.getElementById('loaderPercent');

  if (!loader) return;

  let progress = 0;
  const duration = 2000; // 2 seconds total
  const interval = 20; // Update every 20ms
  const increment = 100 / (duration / interval);

  const progressInterval = setInterval(() => {
    progress += increment * (0.5 + Math.random()); // Random speed variation

    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);

      // Complete the loading
      loaderBar.style.width = '100%';
      loaderPercent.textContent = '100%';

      // Fade out loader after a short delay
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.style.overflow = 'auto';

        // Remove loader from DOM after animation
        setTimeout(() => {
          loader.remove();
        }, 600);
      }, 300);
    } else {
      loaderBar.style.width = progress + '%';
      loaderPercent.textContent = Math.round(progress) + '%';
    }
  }, interval);

  // Prevent scrolling while loading
  document.body.style.overflow = 'hidden';
}
