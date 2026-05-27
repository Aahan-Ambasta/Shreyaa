// ====== COMPLIMENT DATA REPOSITORY (EXCLUSIVELY TUNED FOR SHREYA) ======
const chapter1Data = [
    { place: 'Moment 01', title: 'THAT RADIANT', title2: 'SMILE', description: 'Seriously Shreya, your smile can instantly turn a completely heavy or boring day right around.', image: './Assets/1.jpeg' },
    { place: 'Moment 02', title: 'YOUR PERFECT', title2: 'ENERGY', description: 'There is this incredible spark about you. You bring life and light into every single space you enter.', image: './Assets/2.jpeg' },
    { place: 'Moment 03', title: 'UNMATCHED', title2: 'VIBE', description: 'I don’t think you realize how remarkably easy and comforting it is to just sit and talk with you for hours.', image: './Assets/3.jpeg' },
    { place: 'Moment 04', title: 'PURELY', title2: 'GENUINE', description: 'The absolute best thing about you is how beautifully authentic you stay. Never changing for anyone.', image: './Assets/4.jpeg' },
    { place: 'Moment 05', title: 'THAT BRILLIANT', title2: 'LAUGH', description: 'Your laugh is easily my favorite sound. It is entirely contagious and brightens my world completely.', image: './Assets/5.jpeg' },
    { place: 'Moment 06', title: 'SO INCREDIBLY', title2: 'KIND', description: 'The quiet care you show to the people around you proves how genuinely wonderful your heart is.', image: './Assets/6.jpeg' },
    { place: 'Moment 07', title: 'COMPLETELY', title2: 'CAPTIVATING', description: 'Every single timestamp spent talking to you becomes a memory that I end up replaying later.', image: './Assets/7.jpeg' },
    { place: 'Moment 08', title: 'UNSTOPPABLE', title2: 'FOCUS', description: 'Seeing you driven, focused, and completely handling your goals is honestly so inspiring to watch.', image: './Assets/8.jpeg' },
    { place: 'Moment 09', title: 'SO WONDERFULLY', title2: 'SILLY', description: 'Our inside jokes and the matching wavelength we share make every single chat elite tier fun.', image: './Assets/10.jpeg' },
    { place: 'Moment 10', title: 'TRULY ONE OF', title2: 'A KIND', description: 'Out of millions of people on Earth, there is absolutely nobody else quite like you, Shreya.', image: './Assets/10.jpeg' }
];

const chapter2Data = [
    { tag: 'Memory 11', text: 'You have this amazing presence that makes everything feel lightweight and easy.', image: './Assets/11.jpeg' },
    { tag: 'Memory 12', text: 'I always find myself looking forward to seeing you more than anything else in my schedule.', image: './Assets/12.jpeg' },
    { tag: 'Memory 13', text: 'Your sense of style and the way you carry yourself is effortlessly elite.', image: './Assets/13.jpeg' },
    { tag: 'Memory 14', text: 'Even during the chaotic or stressful days, a single text from you brings absolute peace.', image: './Assets/14.jpeg' },
    { tag: 'Memory 15', text: 'You are an absolute rockstar. Your strength and patience blow my mind constantly.', image: './Assets/15.jpeg' },
    { tag: 'Memory 16', text: 'I appreciate the little details about you—like the unique way your eyes completely sparkle when you get excited.', image: './Assets/16.jpeg' },
    { tag: 'Memory 17', text: 'Conversations with you always hold substance. You are remarkably brilliant.', image: './Assets/17.jpeg' },
    { tag: 'Memory 18', text: 'You possess this incredible aura that effortlessly brings total happiness to my mind.', image: './Assets/18.jpeg' },
    { tag: 'Memory 19', text: 'Thank you for simply being a safe space where I can completely be myself without filters.', image: './Assets/19.jpeg' },
    { tag: 'Memory 20', text: 'You are my absolute favorite thought. Every single day, without fail.', image: './Assets/20.jpeg' }
];

const chapter3Data = [
    { index: '', text: 'I am so lucky to exist in the exact same timeline as a person as stellar as you.', image: './Assets/21.jpeg', layout: 'tall' },
    { index: '', text: 'Your perspective on things is beautiful. You look at the world with such insight.', image: './Assets/22.jpeg', layout: 'normal' },
    { index: '', text: 'Whenever something funny or interesting happens, you are instantly the first person I want to tell.', image: './Assets/23.jpeg', layout: 'wide' },
    { index: '', text: 'You make life significantly less complicated and infinitely more interesting.', image: './Assets/24.jpeg', layout: 'normal' },
    { index: '', text: 'Just knowing that you are out there somewhere thinking of me makes my whole mood elevate.', image: './Assets/25.jpeg', layout: 'tall' },
    { index: '', text: 'You have taught me so much about grace, passion, and enjoying the small things.', image: './Assets/26.jpeg', layout: 'wide' },
    { index: '', text: 'Your voice is incredibly soothing. I could listen to you talk about anything for hours.', image: './Assets/27.jpeg', layout: 'normal' },
    { index: '', text: 'You hold a very specific, unmatched position in my life that nobody could ever replace.', image: './Assets/28.jpeg', layout: 'normal' },
    { index: '', text: 'You are the absolute definition of a masterpiece, both inside and out.', image: './Assets/29.jpeg', layout: 'tall' },
    { index: '', text: 'This entire project was just an excuse to remind you how deeply valued you are to me.', image: './Assets/30.jpeg', layout: 'wide' }
];

// NEW CHAPTER 4 ASSETS CONTAINER
const chapter4Data = [
    { image: './Assets/5.jpeg' },
    { image: './Assets/2.jpeg' },
    { image: './Assets/23.jpeg' },
    { image: './Assets/14.jpeg' },
    { image: './Assets/15.jpeg' },
    { image: './Assets/16.jpeg' },
    { image: './Assets/29.jpeg' },
    { image: './Assets/3.jpeg' },
    { image: './Assets/5.jpeg' },
    { image: './Assets/4.jpeg' }
];

// ====== CORE GLOBAL INITIALIZERS ======
let order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let loopCounter = 0;
let detailsEven = true;
const _ = (id) => document.getElementById(id);

// ====== GLOBAL CUTE BACKGROUND EMOTIONS RUNNER ======
const AMBIENT_EMOJIS = ['✨', '💖', '🌸', '☁️', '🎀', '🎈', '💕'];
function initAmbientBackground() {
    const bgContainer = _('emoji-background-ambient');
    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = AMBIENT_EMOJIS[Math.floor(Math.random() * AMBIENT_EMOJIS.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.fontSize = (Math.random() * 15 + 15) + 'px';
        bgContainer.appendChild(emoji);

        gsap.to(emoji, {
            y: -window.innerHeight - 100,
            x: (Math.random() * 60 - 30),
            rotation: Math.random() * 360,
            duration: Math.random() * 6 + 6,
            ease: 'power1.out',
            onComplete: () => emoji.remove()
        });
    }, 450);
}

// ====== GLOBAL CLICK HEART EXPLOSION RUNNER ======
const EXPLOSION_HEARTS = ['❤️', '💖', '💕', '🌸', '✨'];
window.addEventListener('click', (e) => {
    if(e.target.tagName === 'BUTTON' || e.target.closest('input')) return;
    
    const count = 8;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'heart-tap-particle';
        p.textContent = EXPLOSION_HEARTS[Math.floor(Math.random() * EXPLOSION_HEARTS.length)];
        p.style.left = e.clientX + 'px';
        p.style.top = e.clientY + 'px';
        document.body.appendChild(p);

        const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
        const velocity = Math.random() * 60 + 50;
        
        gsap.to(p, {
            x: Math.cos(angle) * velocity,
            y: Math.sin(angle) * velocity - 20, 
            opacity: 0,
            scale: Math.random() * 0.5 + 0.6,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => p.remove()
        });
    }
});

// ====== SECURITY ACCESS LOGIC ======
_('unlock-btn').addEventListener('click', verifyCredentials);
_('password-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') verifyCredentials(); });

function verifyCredentials() {
    if (_('password-input').value === '08-08-2008') {
        _('lock-screen').classList.add('hidden');
        _('chapter-1-screen').classList.remove('hidden');
        initAmbientBackground(); 
        buildChapter1DOM();
        startChapter1Engine();
    } else {
        _('error-msg').classList.remove('hidden');
    }
}

// ====== CHAPTER 1 ENGINE MANAGEMENT (SLIDER LAYOUT) ======
function buildChapter1DOM() {
    const cards = chapter1Data.map((i, idx) => `<div class="card" id="card${idx}" style="background-image:url(${i.image})"></div>`).join('');
    const cardContents = chapter1Data.map((i, idx) => `
        <div class="card-content" id="card-content-${idx}">
            <div class="content-start"></div>
            <div class="content-place">${i.place}</div>
            <div class="content-title-1">${i.title}</div>
            <div class="content-title-2">${i.title2}</div>
        </div>`).join('');
    _('demo').innerHTML = cards + cardContents;
}

function startChapter1Engine() {
    const [active, ...rest] = order;
    const isMobile = window.innerWidth < 768;
    
    const cardWidth = isMobile ? 55 : 110;
    const cardHeight = isMobile ? 75 : 155;
    const gap = isMobile ? 10 : 20;
    const offsetTop = isMobile ? window.innerHeight - 105 : window.innerHeight - 195;
    const offsetLeft = isMobile ? window.innerWidth - 210 : window.innerWidth - 410;

    gsap.set("#pagination", { top: offsetTop + (isMobile ? 70 : 145), left: isMobile ? 24 : offsetLeft, y: 100, opacity: 0, zIndex: 60 });
    gsap.set("nav", { y: -100, opacity: 0 });
    gsap.set(`#card${active}`, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight, borderRadius: 0 });
    gsap.set(`#card-content-${active}`, { opacity: 0 });

    const activeDetails = detailsEven ? "#details-even" : "#details-odd";
    const detailsNode = document.querySelector(activeDetails);
    detailsNode.querySelector('.place-box .text').textContent = chapter1Data[active].place;
    detailsNode.querySelector('.title-1').textContent = chapter1Data[active].title;
    detailsNode.querySelector('.title-2').textContent = chapter1Data[active].title2;
    detailsNode.querySelector('.desc').textContent = chapter1Data[active].description;

    gsap.set(activeDetails, { opacity: 1, zIndex: 22, x: 0 });
    _('aesthetic-text-col').textContent = `${chapter1Data[active].place.toUpperCase()} ✨`;

    rest.forEach((i, index) => {
        gsap.set(`#card${i}`, { x: offsetLeft + index * (cardWidth + gap), y: offsetTop, width: cardWidth, height: cardHeight, zIndex: 30, borderRadius: 12, scale: 1 });
        gsap.set(`#card-content-${i}`, { x: offsetLeft + index * (cardWidth + gap), zIndex: 40, y: offsetTop + cardHeight - 45, opacity: 1 });
    });

    gsap.set(".cover", { x: 0 });
    gsap.to(".cover", { x: window.innerWidth + 400, duration: 0.7, ease: "sine.inOut", delay: 0.2 });
    gsap.to("#pagination", { y: 0, opacity: 1, ease: "sine.inOut", delay: 0.4 });
    gsap.to("nav", { y: 0, opacity: 1, ease: "sine.inOut", delay: 0.4 });
    
    setTimeout(runChapter1Loop, 800);
}

function runChapter1Step() {
    return new Promise((resolve) => {
        order.push(order.shift());
        loopCounter++;

        if (loopCounter >= 10) {
            const currentActiveBtn = detailsEven ? "#details-even .next-stage-btn" : "#details-odd .next-stage-btn";
            const btn = document.querySelector(currentActiveBtn);
            btn.textContent = "Unlock Chapter 2 🔑";
            btn.style.display = "block";
            btn.onclick = () => {
                _('chapter-1-screen').classList.add('hidden');
                _('chapter-2-screen').classList.remove('hidden');
                buildChapter2DOM();
            };
            return;
        }

        detailsEven = !detailsEven;
        const activeDetails = detailsEven ? "#details-even" : "#details-odd";
        const inactiveDetails = detailsEven ? "#details-odd" : "#details-even";
        const targetData = chapter1Data[order[0]];

        const activeNode = document.querySelector(activeDetails);
        activeNode.querySelector('.place-box .text').textContent = targetData.place;
        activeNode.querySelector('.title-1').textContent = targetData.title;
        activeNode.querySelector('.title-2').textContent = targetData.title2;
        activeNode.querySelector('.desc').textContent = targetData.description;

        gsap.set(activeDetails, { zIndex: 22 });
        gsap.to(activeDetails, { opacity: 1, delay: 0.4 });
        gsap.set(inactiveDetails, { zIndex: 12 });
        gsap.to(inactiveDetails, { opacity: 0, duration: 0.3 });

        _('aesthetic-text-col').textContent = `${targetData.place.toUpperCase()} ✨`;

        const [active, ...rest] = order;
        const prv = rest[rest.length - 1];
        const isMobile = window.innerWidth < 768;
        const cardWidth = isMobile ? 55 : 110;
        const cardHeight = isMobile ? 75 : 155;
        const gap = isMobile ? 10 : 20;
        const offsetTop = isMobile ? window.innerHeight - 105 : window.innerHeight - 195;
        const offsetLeft = isMobile ? window.innerWidth - 210 : window.innerWidth - 410;

        gsap.set(`#card${prv}`, { zIndex: 10 });
        gsap.set(`#card${active}`, { zIndex: 20 });
        gsap.to(`#card${prv}`, { scale: 1.2, ease: "sine.inOut" });
        gsap.to(`#card-content-${active}`, { opacity: 0, duration: 0.2 });

        gsap.to(`#card${active}`, {
            x: 0, y: 0, width: window.innerWidth, height: window.innerHeight, borderRadius: 0, ease: "sine.inOut",
            onComplete: () => {
                const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
                gsap.set(`#card${prv}`, { x: xNew, y: offsetTop, width: cardWidth, height: cardHeight, zIndex: 30, borderRadius: 12, scale: 1 });
                gsap.set(`#card-content-${prv}`, { x: xNew, y: offsetTop + cardHeight - 45, opacity: 1, zIndex: 40 });
                resolve();
            }
        });

        rest.forEach((i, index) => {
            if (i !== prv) {
                const xNew = offsetLeft + index * (cardWidth + gap);
                gsap.to(`#card${i}`, { x: xNew, y: offsetTop, ease: "sine.inOut", duration: 0.5 });
                gsap.to(`#card-content-${i}`, { x: xNew, y: offsetTop + cardHeight - 45, ease: "sine.inOut", duration: 0.5 });
            }
        });
    });
}

async function runChapter1Loop() {
    if (loopCounter >= 10) return;
    await new Promise(r => gsap.to(".indicator", { x: 0, duration: 2.8, onComplete: r }));
    await new Promise(r => gsap.to(".indicator", { x: window.innerWidth, duration: 0.5, onComplete: r }));
    gsap.set(".indicator", { x: -window.innerWidth });
    await runChapter1Step();
    runChapter1Loop();
}

// ====== CHAPTER 2 ENGINE MANAGEMENT (POLAROID STACK ARCHITECTURE) ======
let activeTopCardIndex = 0; 
function buildChapter2DOM() {
    activeTopCardIndex = 0; 
    const wrapper = _('polaroid-stack');
    
    wrapper.innerHTML = chapter2Data.map((data, idx) => `
        <div class="polaroid-card" id="polaroid-${idx}" style="z-index: ${100 - idx};">
            <img src="${data.image}" alt="Shreya">
            <div class="polaroid-frame-pin">${data.tag}</div>
        </div>
    `).join('');

    chapter2Data.forEach((_, idx) => {
        const rotation = (Math.random() * 12) - 6;
        const xSpread = (Math.random() * 10) - 5;
        gsap.set(`#polaroid-${idx}`, { rotation: rotation, x: xSpread });
    });

    wrapper.onclick = (e) => {
        if (activeTopCardIndex >= chapter2Data.length) return;

        const currentCard = _(`polaroid-${activeTopCardIndex}`);
        if (!currentCard) return;

        _('polaroid-caption').textContent = chapter2Data[activeTopCardIndex].text;

        gsap.to(currentCard, {
            x: window.innerWidth + 350,
            rotation: 35,
            opacity: 0,
            duration: 0.6,
            ease: "power2.in",
            onComplete: () => {
                currentCard.style.display = "none";
                activeTopCardIndex++;
                if (activeTopCardIndex === chapter2Data.length) {
                    _('to-chapter-3-btn').classList.remove('hidden');
                    _('polaroid-caption').textContent = "You've unlocked the final chapter! Click below to enter ✨";
                }
            }
        });
    };
}

_('to-chapter-3-btn').addEventListener('click', () => {
    _('chapter-2-screen').classList.add('hidden');
    _('chapter-3-screen').classList.remove('hidden');
    buildChapter3DOM();
});

// ====== CHAPTER 3 ENGINE MANAGEMENT (BENTO MATRIX GRID) ======
let clickedGridItemsCount = 0;
const uniqueGridTrackers = new Set();

function buildChapter3DOM() {
    const grid = _('matrix-grid');
    grid.innerHTML = chapter3Data.map((data, idx) => `
        <div class="grid-card ${data.layout || 'normal'}" onclick="triggerBentoModal(${idx})">
            <img src="${data.image}" alt="Shreya">
            <div class="grid-overlay-tag">Note ${data.index}</div>
        </div>
    `).join('');
    
    gsap.from(".grid-card", { opacity: 0, y: 30, scale: 0.9, duration: 0.6, stagger: 0.1, ease: "power2.out" });
}

function triggerBentoModal(idx) {
    const data = chapter3Data[idx];
    _('modal-img').src = data.image;
    _('modal-desc').textContent = data.text;
    
    const modal = _('grid-modal');
    modal.classList.remove('hidden');
    gsap.to(modal, { opacity: 1, duration: 0.3 });

    if (!uniqueGridTrackers.has(idx)) {
        uniqueGridTrackers.add(idx);
        clickedGridItemsCount++;
        if (clickedGridItemsCount === chapter3Data.length) {
            _('to-conclusion-btn').classList.remove('hidden');
        }
    }
}

document.querySelector('.close-modal').addEventListener('click', hideBentoModal);
_('grid-modal').addEventListener('click', (e) => { if(e.target === _('grid-modal')) hideBentoModal(); });

function hideBentoModal() {
    const modal = _('grid-modal');
    gsap.to(modal, { opacity: 0, duration: 0.25, onComplete: () => modal.classList.add('hidden') });
}

// ROUTE CHAPTER 3 BUTTON DIRECTLY TO NEW HEART SCREEN GALLERY
_('to-conclusion-btn').addEventListener('click', () => {
    _('chapter-3-screen').classList.add('hidden');
    _('heart-screen').classList.remove('hidden');
    buildChapter4DOM();
});

// ====== NEW CHAPTER 4 ENGINE MANAGEMENT (HEART CONFIGURATION SYSTEM) ======
function buildChapter4DOM() {
    const gallery = _('heart-gallery');
    gallery.innerHTML = chapter4Data.map((data, idx) => `
        <div class="polaroid p${idx}" id="heart-card-${idx}">
            <div class="photo-frame" style="background-image: url('${data.image}')"></div>
        </div>
    `).join('');

    // Staggered cinematic reveal of the polaroids into a heart formation
    gsap.fromTo(".polaroid", 
        { opacity: 0, scale: 0, y: 50 },
        { 
            opacity: 1, 
            scale: 1, 
            y: 0, 
            duration: 0.8, 
            stagger: 0.12, 
            ease: "back.out(1.4)",
            onComplete: (g) => {
                // Once the full stagger finishes, fire up the custom typewriter module
                if(idx === chapter4Data.length - 1) { startHeartTypewriter(); }
            }
        }
    );
    
    // Quick fallback helper context mechanism ensuring typing initializes seamlessly
    setTimeout(startHeartTypewriter, 1500);
}

let typewriterFired = false;
function startHeartTypewriter() {
    if (typewriterFired) return;
    typewriterFired = true;

    const textElement = _('typewriter-text');
    const fullText = "Every single memory we've shared forms a beautiful piece of my world. Seeing all these moments put together reminds me of how incredibly lucky I am to have you in my life. You are truly my absolute favorite chapter, Shreya... ✨";
    let index = 0;
    textElement.textContent = "";

    function type() {
        if (index < fullText.length) {
            textElement.textContent += fullText.charAt(index);
            index++;
            setTimeout(type, 45); // Smooth typing cadence speed metric 
        } else {
            // Smooth reveal of the ultimate gateway option interaction button
            _('to-final-letter-btn').classList.remove('hidden');
            gsap.fromTo("#to-final-letter-btn", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
        }
    }
    type();
}

// FINAL TRANSITION INTERACTION ROUTING TO EXPLICIT LETTER VIEW
_('to-final-letter-btn').addEventListener('click', () => {
    _('heart-screen').classList.add('hidden');
    _('conclusion-screen').classList.remove('hidden');
    gsap.to("#conclusion-screen", { opacity: 1, duration: 0.8 });
});