/* ========================================
   MINIMALIST CLOCK APP - JavaScript Engine
   ======================================== */

// ========================================
// FONT SYSTEM
// ========================================
const FONTS = [
    { name: 'Inter', family: "'Inter', sans-serif" },
    { name: 'Outfit', family: "'Outfit', sans-serif" },
    { name: 'Space Mono', family: "'Space Mono', monospace" },
    { name: 'JetBrains', family: "'JetBrains Mono', monospace" },
    { name: 'Playfair', family: "'Playfair Display', serif" },
];

let currentFontIndex = 0;

// ========================================
// APP NOTIFICATION ICONS (SVG paths)
// ========================================
const APP_ICONS = {
    x: `<svg viewBox="0 0 24 24" fill="currentColor" class="notif-icon"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="notif-icon"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor" class="notif-icon"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" class="notif-icon"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    messenger: `<svg viewBox="0 0 24 24" fill="currentColor" class="notif-icon"><path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8.2l3.131 3.259L19.752 8.2l-6.561 6.763z"/></svg>`,
};

// ========================================
// DOM ELEMENTS
// ========================================
const canvas = document.getElementById('clockCanvas');
const ctx = canvas.getContext('2d');
const digitalHours = document.getElementById('digitalHours');
const digitalMinutes = document.getElementById('digitalMinutes');
const digitalSeconds = document.getElementById('digitalSeconds');
const digitalAmpm = document.getElementById('digitalAmpm');
const dateDay = document.getElementById('dateDay');
const dateFull = document.getElementById('dateFull');
const fontSwitcher = document.getElementById('fontSwitcher');
const fontName = document.getElementById('fontName');
const notifToggle = document.getElementById('notifToggle');
const notificationArea = document.getElementById('notificationArea');

// ========================================
// FORCE LANDSCAPE ORIENTATION
// ========================================
function forceLandscape() {
    try {
        const orientation = screen.orientation || screen.mozOrientation || screen.msOrientation;
        if (orientation && orientation.lock) {
            orientation.lock('landscape').catch(() => {
                // Orientation lock not supported or denied - that's okay
            });
        }
    } catch (err) {
        // Orientation API not available
    }
}

// ========================================
// CANVAS SIZING - Responsive
// ========================================
let clockSize = 0;
let dpr = window.devicePixelRatio || 1;

function resizeClock() {
    dpr = window.devicePixelRatio || 1;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    
    // Clock should be large but leave margins for UI elements
    const maxDimension = Math.min(vw, vh);
    clockSize = Math.floor(maxDimension * 0.72); // 72% of smallest dimension
    
    // Ensure minimum size on very small screens
    clockSize = Math.max(clockSize, 200);
    
    canvas.style.width = clockSize + 'px';
    canvas.style.height = clockSize + 'px';
    canvas.width = clockSize * dpr;
    canvas.height = clockSize * dpr;
    
    // Reset transform before scaling to prevent accumulation
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
}

// ========================================
// DRAW ANALOG CLOCK
// ========================================
function drawClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    const cx = clockSize / 2;
    const cy = clockSize / 2;
    const radius = clockSize / 2 - 2;

    // Clear canvas
    ctx.clearRect(0, 0, clockSize, clockSize);

    // ---- Hour markers ----
    for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6 - Math.PI / 2;
        const isMainHour = i % 3 === 0;
        const outerR = radius - 4;
        const innerR = isMainHour ? radius - 22 : radius - 14;
        const lineWidth = isMainHour ? 2.5 : 1;
        const opacity = isMainHour ? 0.7 : 0.25;

        ctx.beginPath();
        ctx.moveTo(
            cx + Math.cos(angle) * innerR,
            cy + Math.sin(angle) * innerR
        );
        ctx.lineTo(
            cx + Math.cos(angle) * outerR,
            cy + Math.sin(angle) * outerR
        );
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.stroke();
    }

    // ---- Minute markers (tiny dots) ----
    for (let i = 0; i < 60; i++) {
        if (i % 5 === 0) continue; // Skip hour positions
        const angle = (i * Math.PI) / 30 - Math.PI / 2;
        const dotR = radius - 4;
        
        ctx.beginPath();
        ctx.arc(
            cx + Math.cos(angle) * dotR,
            cy + Math.sin(angle) * dotR,
            0.8,
            0, Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fill();
    }

    // ---- Hour Hand ----
    const hourAngle = ((hours % 12) + minutes / 60 + seconds / 3600) * (Math.PI / 6) - Math.PI / 2;
    const hourLength = radius * 0.5;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
        cx + Math.cos(hourAngle) * hourLength,
        cy + Math.sin(hourAngle) * hourLength
    );
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // ---- Minute Hand ----
    const minuteAngle = (minutes + seconds / 60) * (Math.PI / 30) - Math.PI / 2;
    const minuteLength = radius * 0.72;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
        cx + Math.cos(minuteAngle) * minuteLength,
        cy + Math.sin(minuteAngle) * minuteLength
    );
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();

    // ---- Second Hand ----
    const smoothSeconds = seconds + milliseconds / 1000;
    const secondAngle = smoothSeconds * (Math.PI / 30) - Math.PI / 2;
    const secondLength = radius * 0.82;
    const secondTail = radius * 0.15;

    // Tail
    ctx.beginPath();
    ctx.moveTo(
        cx - Math.cos(secondAngle) * secondTail,
        cy - Math.sin(secondAngle) * secondTail
    );
    ctx.lineTo(
        cx + Math.cos(secondAngle) * secondLength,
        cy + Math.sin(secondAngle) * secondLength
    );
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.stroke();

    // ---- Center Dot ----
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();

    // Inner dot
    ctx.beginPath();
    ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
}

// ========================================
// UPDATE DIGITAL TIME
// ========================================
function updateDigitalTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    digitalHours.textContent = hours.toString().padStart(2, '0');
    digitalMinutes.textContent = minutes.toString().padStart(2, '0');
    digitalSeconds.textContent = seconds.toString().padStart(2, '0');
    digitalAmpm.textContent = ampm;

    // Update date
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    dateDay.textContent = days[now.getDay()];
    dateFull.textContent = `${months[now.getMonth()]} ${now.getDate()}`;
}

// ========================================
// MAIN ANIMATION LOOP
// ========================================
function tick() {
    drawClock();
    updateDigitalTime();
    requestAnimationFrame(tick);
}

// ========================================
// FONT SWITCHER
// ========================================
let fontNameTimeout;

function applyFont(index) {
    const font = FONTS[index];
    // Update the CSS custom property so ALL elements using var(--font-main) update
    document.documentElement.style.setProperty('--font-main', font.family);
    // Also set on body as fallback
    document.body.style.fontFamily = font.family;
}

fontSwitcher.addEventListener('click', () => {
    currentFontIndex = (currentFontIndex + 1) % FONTS.length;
    const font = FONTS[currentFontIndex];

    applyFont(currentFontIndex);
    fontName.textContent = font.name;
    fontName.classList.add('visible');

    clearTimeout(fontNameTimeout);
    fontNameTimeout = setTimeout(() => {
        fontName.classList.remove('visible');
    }, 1500);

    // Save preference
    localStorage.setItem('clockFont', currentFontIndex);
});

// Load saved font
function loadSavedFont() {
    const saved = localStorage.getItem('clockFont');
    if (saved !== null) {
        currentFontIndex = parseInt(saved);
        applyFont(currentFontIndex);
        fontName.textContent = FONTS[currentFontIndex].name;
    }
}

// ========================================
// NOTIFICATION PERMISSION & ICONS SYSTEM
// ========================================
let notificationsVisible = false;

const DEMO_NOTIFICATIONS = ['x', 'instagram', 'telegram', 'whatsapp'];

// Request browser notification permission on app load
async function requestNotificationPermission() {
    try {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                console.log('Notification permission granted');
            }
        }
    } catch (err) {
        // Notification API not supported or blocked
    }
}

function showNotifications() {
    notificationArea.innerHTML = '';
    DEMO_NOTIFICATIONS.forEach((app, index) => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = APP_ICONS[app];
        const icon = wrapper.firstChild;
        icon.style.animationDelay = `${index * 0.1}s`;
        notificationArea.appendChild(icon);
    });
}

function hideNotifications() {
    const icons = notificationArea.querySelectorAll('.notif-icon');
    icons.forEach((icon, i) => {
        icon.style.transition = `opacity 0.3s ease ${i * 0.05}s, transform 0.3s ease ${i * 0.05}s`;
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0.5) translateY(-8px)';
    });
    setTimeout(() => {
        notificationArea.innerHTML = '';
    }, 500);
}

notifToggle.addEventListener('click', () => {
    notificationsVisible = !notificationsVisible;
    notifToggle.classList.toggle('active', notificationsVisible);
    
    if (notificationsVisible) {
        showNotifications();
    } else {
        hideNotifications();
    }

    // Save preference
    localStorage.setItem('clockNotifs', notificationsVisible);
});

// Load saved notification state
function loadSavedNotifs() {
    const saved = localStorage.getItem('clockNotifs');
    if (saved === 'true') {
        notificationsVisible = true;
        notifToggle.classList.add('active');
        showNotifications();
    }
}

// ========================================
// SCREEN WAKE LOCK (keep screen on)
// ========================================
let wakeLockSentinel = null;

async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator) {
            wakeLockSentinel = await navigator.wakeLock.request('screen');
            wakeLockSentinel.addEventListener('release', () => {
                wakeLockSentinel = null;
            });
        }
    } catch (err) {
        // Wake lock not supported or denied
    }
}

// Re-request wake lock when page becomes visible again
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        requestWakeLock();
    }
});

// ========================================
// INITIALIZATION
// ========================================
function init() {
    // Force landscape orientation
    forceLandscape();
    
    // Resize canvas
    resizeClock();
    
    // Load saved preferences
    loadSavedFont();
    loadSavedNotifs();
    
    // Request notification permission on app open
    requestNotificationPermission();
    
    // Keep screen awake
    requestWakeLock();
    
    // Start the clock
    tick();
}

// Handle resize
window.addEventListener('resize', () => {
    resizeClock();
});

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(resizeClock, 100);
});

// Start
init();
