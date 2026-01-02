// Pet Insurance Annual Review - Frontend Application
// Handles API calls, dynamic content rendering, and i18n

// Consolidated mock data and logic for static hosting (GitHub Pages)
// Using window.StaticData from data.js

// State management
let state = {
  userId: 'user001',
  locale: 'zh-hk',
  userData: null,
  recommendations: null,
  translations: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

async function initApp() {
  // Read query parameters from URL
  const urlParams = new URLSearchParams(window.location.search);
  const userIdParam = urlParams.get('user');
  const localeParam = urlParams.get('lang');

  if (userIdParam) {
    state.userId = userIdParam;
    // Update user selector to match
    const userSelect = document.getElementById('userSelect');
    if (userSelect) userSelect.value = userIdParam;
  }

  if (localeParam && (localeParam === 'zh-hk' || localeParam === 'en-us')) {
    state.locale = localeParam;
    updateLanguageToggleUI();
  }

  // Set up event listeners
  setupEventListeners();

  // Load initial user data
  await loadUserData(state.userId);

  // Setup scroll animations
  setupScrollAnimations();
}

function updateLanguageToggleUI() {
  const langToggle = document.getElementById('langToggle');
  if (!langToggle) return;

  const zhSpan = langToggle.querySelector('.lang-zh');
  const enSpan = langToggle.querySelector('.lang-en');

  if (state.locale === 'zh-hk') {
    zhSpan.classList.add('active');
    enSpan.classList.remove('active');
    document.documentElement.lang = 'zh-Hant-HK';
  } else {
    zhSpan.classList.remove('active');
    enSpan.classList.add('active');
    document.documentElement.lang = 'en-US';
  }
}

function setupEventListeners() {
  // Language toggle
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }

  // User selector (demo)
  const userSelect = document.getElementById('userSelect');
  if (userSelect) {
    userSelect.addEventListener('change', async (e) => {
      state.userId = e.target.value;
      await loadUserData(state.userId);
    });
  }
}

async function toggleLanguage() {
  state.locale = state.locale === 'zh-hk' ? 'en-us' : 'zh-hk';

  // Update toggle UI
  const langToggle = document.getElementById('langToggle');
  const zhSpan = langToggle.querySelector('.lang-zh');
  const enSpan = langToggle.querySelector('.lang-en');

  if (state.locale === 'zh-hk') {
    zhSpan.classList.add('active');
    enSpan.classList.remove('active');
    document.documentElement.lang = 'zh-Hant-HK';
  } else {
    zhSpan.classList.remove('active');
    enSpan.classList.add('active');
    document.documentElement.lang = 'en-US';
  }

  // Reload data with new locale
  await loadUserData(state.userId);
}

async function loadUserData(userId) {
  try {
    const data = window.StaticData;
    const user = data.mockUsers.find(u => u.userId === userId);

    if (!user) {
      throw new Error('User not found');
    }

    // Process user data logic that was previously handled by backend
    const diaryStats = data.calculateDiaryStats(user.diaryEntries);
    const ageStage = data.getAgeStage(user.pet.age, user.pet.species);

    state.userData = {
      ...user,
      diaryStats,
      ageStage,
      ageRange: data.getAgeRange(ageStage)
    };

    const recommendations = data.generateRecommendations(user);
    state.recommendations = {
      ageStage,
      ageRange: data.getAgeRange(ageStage),
      recommendations,
      otherInsurance: Object.values(data.otherInsuranceProducts)
    };

    state.translations = data.translations[state.locale] || data.translations['zh-hk'];

    // Render all sections
    renderPage();

  } catch (error) {
    console.error('Error loading data:', error);
    showError('Failed to load data.');
  }
}

function renderPage() {
  if (!state.userData || !state.translations) return;

  renderHeroSection();
  renderClaimsSection();
  renderDiarySection();
  renderAgeRecommendSection();
  renderAdditionalInsuranceSection();
  renderAppPromoSection();
  renderClosingSection();
}

function renderHeroSection() {
  const { userData, translations } = state;
  const t = translations.hero;

  // Title
  const heroTitle = document.getElementById('heroTitle');
  heroTitle.textContent = t.title.replace('{userName}', userData.userName);

  // Subtitle
  const heroSubtitle = document.getElementById('heroSubtitle');
  heroSubtitle.textContent = t.subtitle.replace('{petName}', userData.pet.name);

  // Pet photo
  const heroPet = document.getElementById('heroPet');
  if (userData.pet.photo) {
    heroPet.innerHTML = `<img src="${userData.pet.photo}" alt="${userData.pet.name}" loading="lazy">`;
  } else {
    // Show placeholder based on species
    const illustration = userData.pet.species === 'cat' ? 'cat_illustration.png' : 'dog_illustration.png';
    heroPet.innerHTML = `<img src="${illustration}" alt="Pet Illustration" class="hero-pet-illustration">`;
  }

  // Plan cards
  renderPlanCards();
}

function renderPlanCards() {
  const { userData, translations } = state;
  const t = translations.plan;
  const planCards = document.getElementById('planCards');

  let cardsHTML = '';

  // Main plan card
  const plan = userData.plan;
  const isEnglish = state.locale === 'en-us';
  const planName = isEnglish && plan.nameEn ? plan.nameEn : plan.name;
  const planBenefits = isEnglish && plan.benefitsEn ? plan.benefitsEn : plan.benefits;

  cardsHTML += `
    <div class="plan-card">
      <div class="plan-card-header">
        <span class="plan-card-badge">${t.mainPlan}</span>
      </div>
      <h3 class="plan-card-title">${planName}</h3>
      <div class="plan-card-price">HK$${plan.monthlyPremium}${t.perMonth}</div>
      <ul class="plan-card-benefits">
        ${planBenefits.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `;

  // Add-on cards
  userData.addOns.forEach(addon => {
    const addonName = isEnglish && addon.nameEn ? addon.nameEn : addon.name;
    const addonBenefits = isEnglish && addon.benefitsEn ? addon.benefitsEn : addon.benefits;

    cardsHTML += `
      <div class="plan-card">
        <div class="plan-card-header">
          <span class="plan-card-badge addon">${t.addOn}</span>
        </div>
        <h3 class="plan-card-title">${addonName}</h3>
        <div class="plan-card-price">HK$${addon.monthlyPremium}${t.perMonth}</div>
        <ul class="plan-card-benefits">
          ${addonBenefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `;
  });

  planCards.innerHTML = cardsHTML;
}

function renderClaimsSection() {
  const { userData, translations } = state;
  const t = translations.claims;
  const section = document.getElementById('claimsSection');

  const hasClaims = userData.claims && userData.claims.hasClaims;

  // Update section class
  section.className = `claims-section ${hasClaims ? 'has-claims' : 'no-claims'}`;

  // Title
  const claimsTitle = document.getElementById('claimsTitle');
  if (hasClaims) {
    claimsTitle.innerHTML = t.withClaimsTitle.replace('{amount}', `<span class="count-up" data-target="${userData.claims.totalAmount}">0</span>`);
  } else {
    claimsTitle.textContent = t.noClaimsTitle.replace('{petName}', userData.pet.name);
  }

  // Description
  const claimsDesc = document.getElementById('claimsDesc');
  if (hasClaims) {
    claimsDesc.textContent = t.withClaimsDesc.replace('{petName}', userData.pet.name);
  } else {
    claimsDesc.textContent = t.noClaimsDesc;
  }

  // Illustration
  const claimsIllustration = document.getElementById('claimsIllustration');
  if (hasClaims) {
    claimsIllustration.innerHTML = `<img src="claims_cat.png" alt="Claims Covered Illustration" class="claims-pet-illustration">`;
  } else {
    const illustration = userData.pet.species === 'cat' ? 'claims_cat.png' : 'dog_illustration.png';
    claimsIllustration.innerHTML = `<img src="${illustration}" alt="Claims Illustration" class="claims-pet-illustration">`;
  }
}

function renderDiarySection() {
  const { userData, translations } = state;
  const section = document.getElementById('diarySection');

  // Hide section if no diary entries
  if (!userData.diaryStats || userData.diaryStats.totalEntries === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  const t = translations.diary;

  // Title
  const diaryTitle = document.getElementById('diaryTitle');
  diaryTitle.textContent = t.title.replace('{petName}', userData.pet.name);

  // Diary entries
  const diaryEntries = document.getElementById('diaryEntries');
  let entriesHTML = '';

  userData.diaryStats.selectedEntries.forEach(entry => {
    entriesHTML += `
      <div class="diary-entry">
        ${entry.photo ? `<img class="diary-entry-photo" src="${entry.photo}" alt="${entry.title}" loading="lazy">` : ''}
        <div class="diary-entry-date">${formatDate(entry.date)}</div>
        <h3 class="diary-entry-title">${entry.title}</h3>
        <p class="diary-entry-desc">${entry.description}</p>
      </div>
    `;
  });

  diaryEntries.innerHTML = entriesHTML;

  // Stats section
  const diaryStats = document.getElementById('diaryStats');
  const statsGrid = document.getElementById('statsGrid');
  const moodStats = document.getElementById('moodStats');

  // Show stats if we have enough data
  if (userData.diaryStats.showStats && userData.diaryStats.averages) {
    diaryStats.style.display = 'block';

    let statsHTML = '';
    const avg = userData.diaryStats.averages;

    if (avg.weight) {
      statsHTML += `
        <div class="stat-card">
          <div class="stat-icon">⚖️</div>
          <div class="stat-value">${avg.weight} ${t.weightUnit}</div>
          <div class="stat-label">${t.weight}</div>
        </div>
      `;
    }

    if (avg.foodIntake) {
      statsHTML += `
        <div class="stat-card">
          <div class="stat-icon">🍽️</div>
          <div class="stat-value">${avg.foodIntake} ${t.foodUnit}</div>
          <div class="stat-label">${t.foodIntake}</div>
        </div>
      `;
    }

    if (avg.waterIntake) {
      statsHTML += `
        <div class="stat-card">
          <div class="stat-icon">💧</div>
          <div class="stat-value">${avg.waterIntake} ${t.waterUnit}</div>
          <div class="stat-label">${t.waterIntake}</div>
        </div>
      `;
    }

    statsGrid.innerHTML = statsHTML;
  } else {
    diaryStats.style.display = 'none';
  }

  // Mood stats
  const moodCounts = userData.diaryStats.moodCounts;
  let moodHTML = '';

  if (moodCounts.happy > 0) {
    moodHTML += `
      <div class="mood-card happy">
        <div class="mood-emoji">😊</div>
        <div class="mood-value">${moodCounts.happy}${t.times}</div>
        <div class="mood-label">${t.moods.happy}</div>
      </div>
    `;
  }
  if (moodCounts.sad > 0) {
    moodHTML += `
      <div class="mood-card sad">
        <div class="mood-emoji">😢</div>
        <div class="mood-value">${moodCounts.sad}${t.times}</div>
        <div class="mood-label">${t.moods.sad}</div>
      </div>
    `;
  }
  if (moodCounts.calm > 0) {
    moodHTML += `
      <div class="mood-card calm">
        <div class="mood-emoji">😌</div>
        <div class="mood-value">${moodCounts.calm}${t.times}</div>
        <div class="mood-label">${t.moods.calm}</div>
      </div>
    `;
  }
  if (moodCounts.angry > 0) {
    moodHTML += `
      <div class="mood-card angry">
        <div class="mood-emoji">😾</div>
        <div class="mood-value">${moodCounts.angry}${t.times}</div>
        <div class="mood-label">${t.moods.angry}</div>
      </div>
    `;
  }

  moodStats.innerHTML = moodHTML;

  // Footer
  const diaryFooter = document.getElementById('diaryFooter');
  diaryFooter.textContent = t.footer;
}

function renderAgeRecommendSection() {
  const { userData, recommendations, translations } = state;
  const t = translations.ageRecommend;
  const isEnglish = state.locale === 'en-us';

  // Title
  const ageTitle = document.getElementById('ageTitle');
  ageTitle.textContent = t.title.replace('{petName}', userData.pet.name);

  // Subtitle
  const ageSubtitle = document.getElementById('ageSubtitle');
  const stageName = t.stages[userData.ageStage] || userData.ageStage;
  ageSubtitle.textContent = t.subtitle
    .replace('{age}', userData.pet.age)
    .replace('{stage}', stageName)
    .replace('{range}', userData.ageRange);

  // Age illustration
  const ageIllustration = document.getElementById('ageIllustration');
  const illustration = userData.pet.species === 'cat' ? 'cat_illustration.png' : 'dog_illustration.png';
  ageIllustration.innerHTML = `<img src="${illustration}" alt="Age Illustration" class="age-pet-illustration">`;

  // Age description
  const ageDescription = document.getElementById('ageDescription');
  ageDescription.textContent = t.stageDescriptions[userData.ageStage] || '';

  // Recommend packages title
  const recommendPackagesTitle = document.getElementById('recommendPackagesTitle');
  recommendPackagesTitle.textContent = t.recommendTitle.replace('{stage}', stageName);

  // Recommend packages description
  const recommendPackagesDesc = document.getElementById('recommendPackagesDesc');
  recommendPackagesDesc.textContent = t.recommendDesc;

  // Package cards
  const packageCards = document.getElementById('packageCards');
  let cardsHTML = '';

  recommendations.recommendations.forEach(rec => {
    const recName = isEnglish && rec.nameEn ? rec.nameEn : rec.name;
    const planName = isEnglish && rec.plan.nameEn ? rec.plan.nameEn : rec.plan.name;

    const stars = '★'.repeat(rec.stars) + '☆'.repeat(5 - rec.stars);

    cardsHTML += `
      <div class="package-card">
        <div class="package-card-header">
          <h4 class="package-card-name">${recName}</h4>
          <span class="package-stars">${stars}</span>
        </div>
        <div class="package-pricing">
          <div class="package-price-row extra">
            <span>${t.extraMonthly}</span>
            <span>${rec.extraMonthly >= 0 ? '+' : ''}HK$${rec.extraMonthly}${translations.common.perMonth}</span>
          </div>
          <div class="package-price-row total">
            <span>${t.totalMonthly}</span>
            <span>HK$${rec.totalMonthly}${translations.common.perMonth}</span>
          </div>
        </div>
        <div class="package-includes">
          <div class="package-includes-title">${t.includes}</div>
          <ul class="package-includes-list">
            <li>${planName}</li>
            ${rec.addOns.map(a => {
      const addOnName = isEnglish && a.nameEn ? a.nameEn : a.name;
      return `<li>${addOnName}</li>`;
    }).join('')}
          </ul>
        </div>
        <a href="https://www.onedegree.hk/zh-hk/pet-insurance" class="package-card-cta" target="_blank" rel="noopener">
          ${t.cta || (isEnglish ? 'Learn More' : '瞭解更多')}
        </a>
      </div>
    `;
  });

  packageCards.innerHTML = cardsHTML;
}

function renderAdditionalInsuranceSection() {
  const { userData, recommendations, translations } = state;
  const t = translations.additionalInsurance;
  const isEnglish = state.locale === 'en-us';

  // Title and description
  const additionalTitle = document.getElementById('additionalTitle');
  additionalTitle.textContent = t.title;

  const additionalDesc = document.getElementById('additionalDesc');
  additionalDesc.textContent = t.subtitle.replace('{petName}', userData.pet.name);

  // Insurance cards
  const insuranceCards = document.getElementById('insuranceCards');
  let cardsHTML = '';

  recommendations.otherInsurance.forEach(ins => {
    const insName = isEnglish && ins.nameEn ? ins.nameEn : ins.name;
    const insBenefits = isEnglish && ins.benefitsEn ? ins.benefitsEn : ins.benefits;

    cardsHTML += `
      <div class="insurance-card">
        <div class="insurance-card-icon">${ins.icon}</div>
        <h3 class="insurance-card-name">${insName}</h3>
        <div class="insurance-card-pricing">
          <div class="insurance-card-price">
            HK$${formatNumber(ins.discountedPremium)}
            <span class="insurance-card-price-suffix">${translations.common.perYear}</span>
          </div>
          ${ins.discount ? `
            <div>
              <span class="insurance-card-original">HK$${formatNumber(ins.yearlyPremium)}</span>
              <span class="insurance-card-discount">${ins.discount}</span>
            </div>
          ` : ''}
        </div>
        <ul class="insurance-card-benefits">
          ${insBenefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <a href="https://www.onedegree.hk/zh-hk" class="insurance-card-cta" target="_blank" rel="noopener">
          ${t.cta}
        </a>
      </div>
    `;
  });

  insuranceCards.innerHTML = cardsHTML;
}

function renderAppPromoSection() {
  const { userData, translations } = state;
  const t = translations.appPromo;

  // Title
  const appPromoTitle = document.getElementById('appPromoTitle');
  appPromoTitle.textContent = t.title.replace('{petName}', userData.pet.name);

  // Description
  const appPromoDesc = document.getElementById('appPromoDesc');
  appPromoDesc.textContent = t.subtitle.replace(/{petName}/g, userData.pet.name);

  // Features
  const appFeatures = document.getElementById('appFeatures');
  let featuresHTML = '';
  t.features.forEach(feature => {
    featuresHTML += `<li>${feature}</li>`;
  });
  appFeatures.innerHTML = featuresHTML;
}

function renderClosingSection() {
  const { userData, translations } = state;
  const t = translations.closing;

  // Title
  const closingTitle = document.getElementById('closingTitle');
  closingTitle.textContent = t.title;

  // Description 1
  const closingDesc1 = document.getElementById('closingDesc1');
  closingDesc1.textContent = t.desc1.replace('{petName}', userData.pet.name);

  // Illustration
  const closingIllustration = document.getElementById('closingIllustration');
  const illustration = userData.pet.species === 'cat' ? 'closing_cat_final.png' : 'dog_illustration.png';
  closingIllustration.innerHTML = `<img src="${illustration}" alt="Closing Illustration" class="closing-pet-illustration">`;

  // Description 2
  const closingDesc2 = document.getElementById('closingDesc2');
  closingDesc2.textContent = t.desc2;
}

// Helper functions
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const options = state.locale === 'zh-hk'
    ? { year: 'numeric', month: 'long', day: 'numeric' }
    : { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString(state.locale === 'zh-hk' ? 'zh-HK' : 'en-US', options);
}

function getAgeEmoji(ageStage) {
  const emojis = {
    kitten: '🐱',
    puppy: '🐕',
    adult_cat: '😺',
    adult_dog: '🦮',
    senior_cat: '🐈‍⬛',
    senior_dog: '🐕‍🦺'
  };
  return emojis[ageStage] || '🐾';
}

function showError(message) {
  const main = document.querySelector('.main');
  if (main) {
    main.innerHTML = `
      <div style="padding: 100px 20px; text-align: center;">
        <h2 style="color: #FF6B6B; margin-bottom: 20px;">⚠️ Error</h2>
        <p style="color: #666; max-width: 500px; margin: 0 auto;">${message}</p>
        <p style="color: #999; margin-top: 20px; font-size: 14px;">
          Run <code>npm start</code> in the backend folder to start the server.
        </p>
      </div>
    `;
  }
}

// Scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');

        // Trigger counters if any
        const counters = entry.target.querySelectorAll('.count-up');
        counters.forEach(counter => {
          if (counter.getAttribute('data-animated') !== 'true') {
            const target = parseInt(counter.getAttribute('data-target'));
            animateValue(counter, 0, target, 2000);
            counter.setAttribute('data-animated', 'true');
          }
        });
      }
    });
  }, observerOptions);

  // Observe all elements that should animate on scroll
  document.querySelectorAll('section > .container > *').forEach(el => {
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });
}

/**
 * Animate a numerical value from start to end
 */
function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    obj.innerHTML = formatNumber(value);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}
