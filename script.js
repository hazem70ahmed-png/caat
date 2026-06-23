/* ========================================
   JAVASCRIPT FOR CAT ENCYCLOPEDIA
   ======================================== */

// === DATA STRUCTURE ===
const catsBreeds = [
    {
        name: 'فارسي',
        englishName: 'Persian Cat',
        origin: 'إيران',
        image: 'images.jfif',
        personality: ['هادئ', 'حنون', 'مستقل'],
        weight: '3.5 - 6 كغ',
        lifespan: '10 - 17 سنة',
        difficulty: 'صعب',
        description: 'قطة كلاسيكية جميلة جداً بفرو طويل وكثيف',
        priceUSD: 500,
        priceEGP: 15500,
        size: 'medium'
    },
    {
        name: 'سيامي',
        englishName: 'Siamese Cat',
        origin: 'تايلاند',
        image: 'images (1).jfif',
        personality: ['نشيط', 'اجتماعي', 'صريح'],
        weight: '2.5 - 5.5 كغ',
        lifespan: '8 - 15 سنة',
        difficulty: 'متوسط',
        description: 'قطة أنيقة بعيون زرقاء جميلة جداً وصوت مميز',
        priceUSD: 600,
        priceEGP: 18500,
        size: 'small',
        personality: ['نشيط', 'اجتماعي']
    },
    {
        name: 'مين كون',
        englishName: 'Maine Coon',
        origin: 'الولايات المتحدة',
        image: 'MaineCoonSilverTabby.jpg',
        personality: ['ودود', 'نشيط', 'ذكي'],
        weight: '5.5 - 11 كغ',
        lifespan: '9 - 15 سنة',
        difficulty: 'متوسط',
        description: 'قطة كبيرة جداً بفرو طويل، تحب اللعب والعائلة',
        priceUSD: 1000,
        priceEGP: 31000,
        size: 'large',
        personality: ['ودود', 'نشيط']
    },
    {
        name: 'راغدول',
        englishName: 'Ragdoll',
        origin: 'الولايات المتحدة',
        image: 'images (2).jfif',
        personality: ['حنون', 'هادئ', 'ودود'],
        weight: '4 - 9 كغ',
        lifespan: '12 - 17 سنة',
        difficulty: 'سهل',
        description: 'قطة رقيقة جداً وحنونة، تحب الاسترخاء والعناق',
        priceUSD: 800,
        priceEGP: 24800,
        size: 'large',
        personality: ['حنون', 'هادئ']
    },
    {
        name: 'بريطاني قصير الشعر',
        englishName: 'British Shorthair',
        origin: 'بريطانيا',
        image: 'images (3).jfif',
        personality: ['هادئ', 'مستقل', 'حنون'],
        weight: '4 - 8 كغ',
        lifespan: '12 - 17 سنة',
        difficulty: 'سهل',
        description: 'قطة قوية البناء بشخصية هادئة وهادئة الطبع',
        priceUSD: 800,
        priceEGP: 24800,
        size: 'medium',
        personality: ['هادئ', 'مستقل']
    },
    {
        name: 'سكتش فولد',
        englishName: 'Scottish Fold',
        origin: 'اسكتلندا',
        image: 'images (4).jfif',
        personality: ['هادئ', 'ودود', 'ذكي'],
        weight: '2.5 - 6 كغ',
        lifespan: '11 - 15 سنة',
        difficulty: 'متوسط',
        description: 'قطة جميلة بأذان ملتصقة بالرأس، شخصية ودودة',
        priceUSD: 1500,
        priceEGP: 46500,
        size: 'small',
        personality: ['هادئ', 'ودود']
    },
    {
        name: 'بنغال',
        englishName: 'Bengal Cat',
        origin: 'الولايات المتحدة',
        image: 'images (5).jfif',
        personality: ['نشيط جداً', 'ذكي', 'فضولي'],
        weight: '3 - 5.5 كغ',
        lifespan: '10 - 16 سنة',
        difficulty: 'صعب',
        description: 'قطة برية المظهر بنقاط جميلة، جداً نشيطة وذكية',
        priceUSD: 2000,
        priceEGP: 62000,
        size: 'medium',
        personality: ['نشيط', 'ذكي']
    },
    {
        name: 'سفينكس',
        englishName: 'Sphynx Cat',
        origin: 'كندا',
        image: 'images (6).jfif',
        personality: ['ودود', 'فضولي', 'اجتماعي'],
        weight: '2.5 - 5 كغ',
        lifespan: '8 - 14 سنة',
        difficulty: 'صعب',
        description: 'قطة بدون فرو، تحتاج عناية خاصة لكنها شخصيتها فريدة',
        priceUSD: 3000,
        priceEGP: 93000,
        size: 'small',
        personality: ['ودود', 'اجتماعي']
    },
    {
        name: 'روسي أزرق',
        englishName: 'Russian Blue',
        origin: 'روسيا',
        image: 'images (7).jfif',
        personality: ['هادئ', 'ذكي', 'خجول قليلاً'],
        weight: '2.5 - 5.5 كغ',
        lifespan: '10 - 20 سنة',
        difficulty: 'سهل',
        description: 'قطة رمادية أنيقة بعيون خضراء، شخصية لطيفة وهادئة',
        priceUSD: 500,
        priceEGP: 15500,
        size: 'small',
        personality: ['هادئ', 'ذكي']
    },
    {
        name: 'نرويجي غابات',
        englishName: 'Norwegian Forest Cat',
        origin: 'النرويج',
        image: 'images (8).jfif',
        personality: ['ودود', 'نشيط', 'مستقل'],
        weight: '4.5 - 9 كغ',
        lifespan: '12 - 18 سنة',
        difficulty: 'متوسط',
        description: 'قطة كبيرة بفرو كثيف، تحب التسلق واللعب',
        priceUSD: 1200,
        priceEGP: 37200,
        size: 'large',
        personality: ['ودود', 'نشيط']
    }
];

// === DOM ELEMENTS ===
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const darkModeToggle = document.getElementById('darkModeToggle');
const breedsGrid = document.getElementById('breedsGrid');
const searchInput = document.getElementById('searchInput');
const filterSelects = document.querySelectorAll('.filter-select');
const resetFiltersBtn = document.getElementById('resetFilters');
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const priceTableBody = document.getElementById('priceTableBody');

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', function() {
    initializeDarkMode();
    renderBreeds(catsBreeds);
    renderPriceTable(catsBreeds);
    setupEventListeners();
    animateCounters();
});

// === DARK MODE FUNCTIONALITY ===
function initializeDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateDarkModeIcon(savedTheme);
}

function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon(newTheme);
}

function updateDarkModeIcon(theme) {
    const icon = darkModeToggle.querySelector('.toggle-icon');
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
}

darkModeToggle.addEventListener('click', toggleDarkMode);

// === HAMBURGER MENU ===
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// === BREED RENDERING ===
function renderBreeds(breeds) {
    breedsGrid.innerHTML = '';
    
    if (breeds.length === 0) {
        breedsGrid.innerHTML = '<p class="text-center">لم يتم العثور على نتائج</p>';
        return;
    }
    
    breeds.forEach((breed, index) => {
        const breedCard = createBreedCard(breed);
        breedsGrid.appendChild(breedCard);
        
        // Trigger animation
        setTimeout(() => {
            breedCard.style.opacity = '1';
        }, index * 50);
    });
}

function createBreedCard(breed) {
    const card = document.createElement('div');
    card.className = 'breed-card';
    card.style.opacity = '0';
    card.style.transition = 'opacity 0.5s ease';
    
    const personalityTags = breed.personality
        .map(p => `<span class="personality-tag">${p}</span>`)
        .join('');
    
    card.innerHTML = `
        <div class="breed-image">
            <img src="${breed.image}" alt="${breed.name}" loading="lazy">
            <span class="price-badge">${breed.priceUSD}$</span>
        </div>
        <div class="breed-content">
            <h3 class="breed-name">${breed.name}</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--spacing-sm);">${breed.englishName}</p>
            <div class="breed-info">
                <div class="breed-info-item">
                    <span class="breed-info-label">🌍 الأصل</span>
                    <div class="breed-info-value">${breed.origin}</div>
                </div>
                <div class="breed-info-item">
                    <span class="breed-info-label">⚖️ الوزن</span>
                    <div class="breed-info-value">${breed.weight}</div>
                </div>
                <div class="breed-info-item">
                    <span class="breed-info-label">⏱️ العمر</span>
                    <div class="breed-info-value">${breed.lifespan}</div>
                </div>
                <div class="breed-info-item">
                    <span class="breed-info-label">🛡️ العناية</span>
                    <div class="breed-info-value">${breed.difficulty}</div>
                </div>
            </div>
            <p class="breed-description">${breed.description}</p>
            <div class="breed-personality">${personalityTags}</div>
        </div>
    `;
    
    return card;
}

// === SEARCH FUNCTIONALITY ===
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();
    filterBreeds();
});

// === FILTER FUNCTIONALITY ===
filterSelects.forEach(select => {
    select.addEventListener('change', filterBreeds);
});

resetFiltersBtn.addEventListener('click', function() {
    searchInput.value = '';
    filterSelects.forEach(select => select.value = '');
    renderBreeds(catsBreeds);
});

function filterBreeds() {
    const searchTerm = searchInput.value.toLowerCase();
    const sizeFilter = document.getElementById('sizeFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const personalityFilter = document.getElementById('personalityFilter').value;
    
    let filteredBreeds = catsBreeds.filter(breed => {
        // Search filter
        const matchesSearch = breed.name.includes(searchTerm) || 
                            breed.englishName.toLowerCase().includes(searchTerm) ||
                            breed.origin.includes(searchTerm);
        
        // Size filter
        const matchesSize = !sizeFilter || breed.size === sizeFilter;
        
        // Price filter
        let matchesPrice = true;
        if (priceFilter) {
            if (priceFilter === 'budget') matchesPrice = breed.priceUSD < 1000;
            else if (priceFilter === 'mid') matchesPrice = breed.priceUSD >= 1000 && breed.priceUSD < 2000;
            else if (priceFilter === 'premium') matchesPrice = breed.priceUSD >= 2000;
        }
        
        // Personality filter
        let matchesPersonality = true;
        if (personalityFilter) {
            matchesPersonality = breed.personality.some(p => p.includes(personalityFilter));
        }
        
        return matchesSearch && matchesSize && matchesPrice && matchesPersonality;
    });
    
    renderBreeds(filteredBreeds);
}

// === PRICE TABLE RENDERING ===
function renderPriceTable(breeds) {
    priceTableBody.innerHTML = '';
    
    breeds.forEach(breed => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${breed.name}</td>
            <td>$${breed.priceUSD}</td>
            <td>₪${breed.priceEGP}</td>
            <td>${breed.difficulty}</td>
        `;
        priceTableBody.appendChild(row);
    });
}

// === FAQ TOGGLE FUNCTIONALITY ===
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    faqItem.classList.toggle('active');
}

// === STATISTICS ANIMATION ===
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                animateCounter(element, target);
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(number => observer.observe(number));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// === CONTACT FORM VALIDATION ===
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });
    
    // Validate name
    if (name.length < 3) {
        showError('nameError', 'الاسم يجب أن يكون 3 أحرف على الأقل');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError', 'البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    // Validate subject
    if (!subject) {
        showError('subjectError', 'يجب اختيار موضوع');
        isValid = false;
    }
    
    // Validate message
    if (message.length < 10) {
        showError('messageError', 'الرسالة يجب أن تكون 10 أحرف على الأقل');
        isValid = false;
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const formGroup = errorElement.closest('.form-group');
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    formGroup.classList.add('error');
}

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Simulate form submission
        const formData = new FormData(this);
        
        // Reset form
        this.reset();
        
        // Show success message
        showToast('تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.', 'success');
    }
});

// === TOAST NOTIFICATION ===
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// === SCROLL TO TOP BUTTON ===
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// === EVENT LISTENERS SETUP ===
function setupEventListeners() {
    // Additional event listeners can be added here
    
    // Prevent right-click on images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('contextmenu', function(e) {
            // You can remove this if you want to allow saving images
            // e.preventDefault();
        });
    });
    
    // Add loading animation to images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.animation = 'fadeInUp 0.5s ease-out';
        });
    });
}

// === LAZY LOADING IMPLEMENTATION ===
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // Trigger load if not already loaded
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// === SMOOTH SCROLL BEHAVIOR ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// === KEYBOARD SHORTCUTS ===
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Jump to search on Ctrl+K
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Jump to top on Home key
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// === PERFORMANCE OPTIMIZATIONS ===

// Debounce search input
let searchTimeout;
searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        filterBreeds();
    }, 300);
});

// Throttle window resize
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Any resize handling code
    }, 250);
});

// === UTILITY FUNCTIONS ===

function calculateBreedStatistics() {
    const stats = {
        totalBreeds: catsBreeds.length,
        avgLifespan: Math.round(
            catsBreeds.reduce((sum, breed) => {
                const lifespan = parseInt(breed.lifespan);
                return sum + lifespan;
            }, 0) / catsBreeds.length
        ),
        avgPrice: Math.round(
            catsBreeds.reduce((sum, breed) => sum + breed.priceUSD, 0) / catsBreeds.length
        ),
        difficultyCounts: {
            easy: catsBreeds.filter(b => b.difficulty === 'سهل').length,
            medium: catsBreeds.filter(b => b.difficulty === 'متوسط').length,
            hard: catsBreeds.filter(b => b.difficulty === 'صعب').length
        }
    };
    
    return stats;
}

// === ANALYTICS (Optional) ===
function trackPageView() {
    // You can add analytics tracking here
    console.log('Page viewed:', document.title);
}

// Track user interactions
document.addEventListener('click', function(e) {
    if (e.target.matches('a, button')) {
        // You can add analytics tracking for clicks
    }
});

// === EXPORT/IMPORT DATA ===
function exportBreedData() {
    const dataStr = JSON.stringify(catsBreeds, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cat-breeds.json';
    link.click();
}

// === ERROR HANDLING ===
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
    // You can send error reports to a server here
});

// === NETWORK STATUS ===
window.addEventListener('online', function() {
    showToast('اتصال الإنترنت استعيد', 'success');
});

window.addEventListener('offline', function() {
    showToast('فقدت اتصال الإنترنت', 'error');
});

// === LOCAL STORAGE MANAGEMENT ===
function saveUserPreferences() {
    const preferences = {
        theme: document.documentElement.getAttribute('data-theme'),
        timestamp: new Date().getTime()
    };
    
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

function loadUserPreferences() {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
        const preferences = JSON.parse(saved);
        return preferences;
    }
    return null;
}

// Save preferences periodically
setInterval(saveUserPreferences, 60000);

// === SESSION STORAGE FOR FILTERS ===
function saveFilterState() {
    const filterState = {
        search: searchInput.value,
        size: document.getElementById('sizeFilter').value,
        price: document.getElementById('priceFilter').value,
        personality: document.getElementById('personalityFilter').value
    };
    
    sessionStorage.setItem('filterState', JSON.stringify(filterState));
}

function restoreFilterState() {
    const saved = sessionStorage.getItem('filterState');
    if (saved) {
        const filterState = JSON.parse(saved);
        searchInput.value = filterState.search;
        document.getElementById('sizeFilter').value = filterState.size;
        document.getElementById('priceFilter').value = filterState.price;
        document.getElementById('personalityFilter').value = filterState.personality;
        filterBreeds();
    }
}

// Save filter state on change
filterSelects.forEach(select => {
    select.addEventListener('change', saveFilterState);
});

searchInput.addEventListener('input', saveFilterState);

// === PRINT FUNCTIONALITY ===
function printBreedInfo(breedName) {
    const breed = catsBreeds.find(b => b.name === breedName);
    if (!breed) return;
    
    const printWindow = window.open('', '', 'height=500,width=800');
    printWindow.document.write(`
        <html>
            <head>
                <title>${breed.name}</title>
                <style>
                    body { font-family: 'Cairo', sans-serif; margin: 20px; }
                    h1 { color: #ff6b9d; }
                    .info { margin: 10px 0; }
                </style>
            </head>
            <body>
                <h1>${breed.name}</h1>
                <div class="info"><strong>الأصل:</strong> ${breed.origin}</div>
                <div class="info"><strong>الوزن:</strong> ${breed.weight}</div>
                <div class="info"><strong>العمر المتوقع:</strong> ${breed.lifespan}</div>
                <div class="info"><strong>صعوبة العناية:</strong> ${breed.difficulty}</div>
                <div class="info"><strong>السعر:</strong> $${breed.priceUSD}</div>
                <div class="info"><strong>الوصف:</strong> ${breed.description}</div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// === ACCESSIBILITY FEATURES ===
document.addEventListener('keydown', function(e) {
    // Tab navigation support
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
});

// === PERFORMANCE MONITORING ===
if (window.performance) {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime, 'ms');
    });
}

// === CLEANUP ON PAGE UNLOAD ===
window.addEventListener('beforeunload', function() {
    saveUserPreferences();
    saveFilterState();
});

// === CONSOLE MESSAGE ===
console.log('%cموسوعة القطط الشاملة', 'color: #ff6b9d; font-size: 24px; font-weight: bold;');
console.log('%cشكراً لزيارتك! 🐱', 'color: #c44569; font-size: 16px;');

// === INIT COMPLETE ===
console.log('Website initialized successfully!');