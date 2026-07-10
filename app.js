/* JAVASCRIPT - COSMIC PARALLAX EXPERIENCES */

// Cached Elements
let sectionsData = [];
let parallaxElements = [];
const starLayers = {
    1: document.getElementById('star-layer-1'),
    2: document.getElementById('star-layer-2'),
    3: document.getElementById('star-layer-3')
};
const depthFill = document.querySelector('.depth-fill');
const depthVal = document.getElementById('current-depth');
const depthSector = document.getElementById('current-sector');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll Interpolation Variables
let currentScrollY = 0;
let targetScrollY = 0;
const easeFactor = 0.08; // Smoothness multiplier

// Accretion Disk Speed Variables
let lastScrollY = 0;
let scrollVelocity = 0;
let ring1Angle = 40;
let ring2Angle = -35;
let ring3Angle = 75;

// Sector Display Names
const sectorNames = {
    'hero': 'L.E.O. ORBIT',
    'nebula': 'STELLAR CORES',
    'asteroids': 'DEBRIS CORRIDOR',
    'horizon': 'EVENT HORIZON',
    'exoplanet': 'EXO-GENESIS'
};

// Canvas Particle Engine Variables
let canvas, ctx;
let particles = [];
const particleCount = 70;
let mouse = { x: null, y: null, radius: 100 };

/* --- INITIALIZATION --- */
window.addEventListener('DOMContentLoaded', () => {
    // Generate Stars
    generateStars('star-layer-1', 250, 1.2, 0.4);
    generateStars('star-layer-2', 120, 2.0, 0.65);
    generateStars('star-layer-3', 50, 2.8, 0.25);
    
    // Parse Parallax Elements
    cacheParallaxElements();
    cacheSections();
    
    // Canvas Setup
    initNebulaCanvas();
    
    // Scroll Events
    targetScrollY = window.scrollY;
    currentScrollY = window.scrollY;
    
    // Start Game Loops
    requestAnimationFrame(updateLoop);
});

window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    
    // Calculate scroll velocity
    const delta = Math.abs(targetScrollY - lastScrollY);
    scrollVelocity = Math.min(delta * 0.15, 8.5); // Cap velocity impact
    lastScrollY = targetScrollY;
}, { passive: true });

window.addEventListener('resize', () => {
    cacheSections();
    resizeCanvas();
});

/* --- STAR FIELD GENERATION --- */
function generateStars(elementId, count, size, baseOpacity) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    let shadows = [];
    // Generate star coordinates over a large virtual screen area
    for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * 2500);
        const y = Math.floor(Math.random() * 2500);
        const opacity = (Math.random() * 0.5 + baseOpacity).toFixed(2);
        shadows.push(`${x}px ${y}px rgba(255, 255, 255, ${opacity})`);
    }
    
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.borderRadius = '50%';
    el.style.boxShadow = shadows.join(', ');
}

/* --- PARALLAX ENGINE METRICS CACHING --- */
function cacheSections() {
    sectionsData = [];
    document.querySelectorAll('.scroll-section').forEach(sec => {
        sectionsData.push({
            id: sec.id,
            offsetTop: sec.offsetTop,
            height: sec.offsetHeight
        });
    });
}

function cacheParallaxElements() {
    parallaxElements = [];
    document.querySelectorAll('.parallax-el').forEach(el => {
        const section = el.closest('.scroll-section');
        const speedY = parseFloat(el.getAttribute('data-parallax-y')) || 0;
        const speedX = parseFloat(el.getAttribute('data-parallax-x')) || 0;
        const scaleFactor = parseFloat(el.getAttribute('data-parallax-scale')) || 0;
        const rotateFactor = parseFloat(el.getAttribute('data-parallax-rotate')) || 0;
        
        parallaxElements.push({
            element: el,
            section: section,
            speedY: speedY,
            speedX: speedX,
            scaleFactor: scaleFactor,
            rotateFactor: rotateFactor
        });
    });
}

/* --- CORE ANIMATION & INTERPOLATION LOOP --- */
function updateLoop() {
    // 1. Smooth Scroll Interpolation (Inertia effect)
    currentScrollY += (targetScrollY - currentScrollY) * easeFactor;
    if (Math.abs(targetScrollY - currentScrollY) < 0.05) {
        currentScrollY = targetScrollY;
    }
    
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    
    // 2. Global Star Layers Parallax
    if (starLayers[1]) starLayers[1].style.transform = `translate3d(0, ${-currentScrollY * 0.08}px, 0)`;
    if (starLayers[2]) starLayers[2].style.transform = `translate3d(0, ${-currentScrollY * 0.16}px, 0)`;
    if (starLayers[3]) starLayers[3].style.transform = `translate3d(0, ${-currentScrollY * 0.03}px, 0)`;
    
    // 3. Section relative Elements Parallax updates
    parallaxElements.forEach(item => {
        if (!item.section) return;
        
        const secTop = item.section.offsetTop;
        const secHeight = item.section.offsetHeight;
        
        // Define if section boundaries overlap inside view margins
        const scrollStart = secTop - viewportHeight;
        const scrollEnd = secTop + secHeight;
        
        if (currentScrollY + viewportHeight > secTop && currentScrollY < secTop + secHeight) {
            // Scroll ratio inside this specific section (0 to 1)
            const progress = (currentScrollY - scrollStart) / (scrollEnd - scrollStart);
            const delta = progress - 0.5; // Offset centering (-0.5 to 0.5)
            
            let transform = '';
            
            if (item.speedY !== 0) {
                const translateY = delta * viewportHeight * item.speedY;
                transform += `translateY(${translateY}px) `;
            }
            
            if (item.speedX !== 0) {
                const translateX = delta * viewportWidth * item.speedX;
                transform += `translateX(${translateX}px) `;
            }
            
            if (item.scaleFactor !== 0) {
                // Starts at 1 - skew, reaches 1 at midpoint, reaches 1 + skew at exit
                const scaleVal = 1 + delta * (item.scaleFactor - 1);
                transform += `scale(${Math.max(0.2, scaleVal)}) `;
            }
            
            if (item.rotateFactor !== 0) {
                const rotateVal = delta * item.rotateFactor;
                transform += `rotate(${rotateVal}deg) `;
            }
            
            if (transform) {
                item.element.style.transform = transform;
            }
        }
    });

    // 4. Update Depth Gauge & Navigation active indicator
    updateScrollStates();
    
    // 5. Warp Singularities (Event Horizon Accretion Disk Physics)
    animateSingularity();
    
    // Decay velocity
    scrollVelocity *= 0.95;
    if (scrollVelocity < 0.05) scrollVelocity = 0;
    
    // Loop
    requestAnimationFrame(updateLoop);
}

/* --- UPDATING STATE METRICS --- */
function updateScrollStates() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    
    // Percentage Depth Calculation
    const scrollPercentage = Math.round((currentScrollY / docHeight) * 100);
    depthFill.style.height = `${scrollPercentage}%`;
    depthVal.innerText = `${scrollPercentage}%`;
    
    // Find active section in focus center
    let currentInView = 'hero';
    const centerPoint = currentScrollY + window.innerHeight / 2;
    
    sectionsData.forEach(sec => {
        if (centerPoint >= sec.offsetTop && centerPoint <= sec.offsetTop + sec.height) {
            currentInView = sec.id;
        }
    });
    
    // Update Sector Text
    depthSector.innerText = sectorNames[currentInView] || 'ORBIT';
    
    // Update Active Link highlight 
    navLinks.forEach(link => {
        const depthAttr = link.getAttribute('href').substring(1);
        if (depthAttr === currentInView) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Event Horizon telemetry number fluctuations
    if (currentInView === 'horizon') {
        const horizonSec = sectionsData.find(s => s.id === 'horizon');
        if (horizonSec) {
            const hProgress = (currentScrollY - (horizonSec.offsetTop - window.innerHeight)) / (horizonSec.height + window.innerHeight);
            const timeDilation = Math.max(1.0, Math.pow(hProgress * 15, 4.2)).toFixed(2);
            const forceVal = (hProgress * 23.5).toFixed(1);
            const escSpeed = (29.8 + Math.pow(hProgress * 9.8, 3)).toFixed(1);
            
            document.getElementById('time-dilation').innerText = `${timeDilation}x`;
            document.getElementById('grav-force').innerText = `${forceVal} G`;
            document.getElementById('escape-vel').innerText = escSpeed;
        }
    }
}

/* --- VORTEX SINGULARITY ANIMATOR --- */
function animateSingularity() {
    const ring1 = document.querySelector('.ring-1');
    const ring2 = document.querySelector('.ring-2');
    const ring3 = document.querySelector('.ring-3');
    
    if (!ring1) return;
    
    // base rotational drift + speed generated from scrolling velocity
    const speedFactor = 0.5 + scrollVelocity * 1.5;
    ring1Angle += speedFactor * 0.45;
    ring2Angle -= speedFactor * 0.25;
    ring3Angle += speedFactor * 0.15;
    
    ring1.style.transform = `translate3d(-50%, -50%, 0) rotate(${ring1Angle}deg)`;
    ring2.style.transform = `translate3d(-50%, -50%, 0) rotate(${ring2Angle}deg)`;
    ring3.style.transform = `translate3d(-50%, -50%, 0) rotate(${ring3Angle}deg)`;
}

/* --- INTERACTIVE NEBULA DUST ENGINE --- */
function initNebulaCanvas() {
    canvas = document.getElementById('nebula-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    
    // Generate Carbon Seed Particles
    particles = [];
    const colors = [
        'rgba(0, 243, 255, ',    // Cyan
        'rgba(255, 0, 127, ',    // Pink
        'rgba(157, 78, 221, ',   // Violet
        'rgba(0, 229, 117, '     // Mint
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 3.5 + 1;
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            baseX: 0,
            baseY: 0,
            colorPrefix: colors[Math.floor(Math.random() * colors.length)],
            alpha: Math.random() * 0.6 + 0.25,
            size: size,
            speedX: (Math.random() - 0.5) * 0.8,
            speedY: (Math.random() - 0.5) * 0.8,
            density: Math.random() * 20 + 8
        });
    }
    
    // Mouse Interaction Handlers
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Start Canvas Frame Loop
    animateParticles();
}

function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

function animateParticles() {
    if (!canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        // Drift movement
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Bounce off canvas boundaries
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        
        // Mouse avoidance vector
        if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - p.x;
            let dy = mouse.y - p.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                // Direction vectors
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                // Force gets stronger closer to center
                const force = (mouse.radius - distance) / mouse.radius;
                const directionX = forceDirectionX * force * p.density * 0.65;
                const directionY = forceDirectionY * force * p.density * 0.65;
                
                p.x -= directionX;
                p.y -= directionY;
            }
        }
        
        // Render
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.colorPrefix}${p.alpha})`;
        ctx.shadowBlur = p.size * 2;
        ctx.shadowColor = `${p.colorPrefix}0.4)`;
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow for performance
    });
    
    requestAnimationFrame(animateParticles);
}

/* --- PILOT LOG FORM INTERACTION --- */
function handleFormSubmit() {
    const pilotName = document.getElementById('pilot-name').value;
    const vesselClass = document.getElementById('vessel-class');
    const vesselText = vesselClass.options[vesselClass.selectedIndex].text;
    
    // Fade out form elements & reveal success screen
    const form = document.getElementById('mission-form');
    const successScreen = document.getElementById('success-screen');
    const successMsg = document.getElementById('success-msg');
    
    form.style.opacity = '0';
    form.style.pointerEvents = 'none';
    
    setTimeout(() => {
        successMsg.innerHTML = `Welcome to the registry, <strong>Pilot ${pilotName}</strong>.<br>Vessel <strong>[${vesselText}]</strong> has been registered and telemetry logs updated.`;
        successScreen.classList.remove('hidden');
    }, 450);
}

function resetForm() {
    const form = document.getElementById('mission-form');
    const successScreen = document.getElementById('success-screen');
    
    form.reset();
    successScreen.classList.add('hidden');
    
    setTimeout(() => {
        form.style.opacity = '1';
        form.style.pointerEvents = 'auto';
    }, 100);
}
