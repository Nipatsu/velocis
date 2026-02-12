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

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#00d9ff';
            link.style.textShadow = '0 0 20px rgba(0, 217, 255, 0.5)';
        } else {
            link.style.color = '#b0b8c8';
            link.style.textShadow = 'none';
        }
    });
});

document.querySelector('.btn-primary').addEventListener('click', () => {
    const missionSection = document.getElementById('mission');
    missionSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const stars = document.querySelector('.stars');
    const nebula = document.querySelector('.nebula');
    const shipStatus = document.querySelector('.ship-status');
    
    if (window.pageYOffset < window.innerHeight) {
        const scrollPercent = window.pageYOffset / window.innerHeight;
        stars.style.transform = `translateY(${scrollPercent * 50}px)`;
        nebula.style.transform = `translateY(${scrollPercent * 30}px)`;
    }
    
    if (window.pageYOffset > window.innerHeight * 0.3) {
        shipStatus.style.transform = 'translateY(-120px)';
        shipStatus.style.visibility = 'hidden';
    } else {
        shipStatus.style.transform = 'translateY(0)';
        shipStatus.style.visibility = 'visible';
    }
});

const cardElements = document.querySelectorAll('.mission-card, .team-card, .stat-card');

cardElements.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.mission-card, .team-card').forEach(card => {
    card.style.animation = 'fadeInUp 0.6s ease-out both';
    card.style.animationPlayState = 'paused';
    observer.observe(card);
});

document.querySelectorAll('.devlog-card, .role-card, .timeline-content').forEach(card => {
    card.style.animation = 'fadeInUp 0.6s ease-out both';
    card.style.animationPlayState = 'paused';
    observer.observe(card);
});

const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeInUp 0.6s ease-out!important;
    }
`;
document.head.appendChild(style);

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
        navbar.transition = 'transform 0.3s ease-out';
    } else {
        navbar.style.transform = 'translateY(0)';
        navbar.transition = 'transform 0.3s ease-out';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
    position: fixed;
    width: 30px;
    height: 30px;
    border: 2px solid #00d9ff;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.5;
    display: none;
    box-shadow: 0 0 15px rgba(0, 217, 255, 0.5);
`;

if (window.innerWidth > 768) {
    document.body.appendChild(cursorGlow);
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = (e.clientX - 15) + 'px';
        cursorGlow.style.top = (e.clientY - 15) + 'px';
        cursorGlow.style.display = 'block';
    });
    
    document.addEventListener('mouseleave', () => {
        cursorGlow.style.display = 'none';
    });
}

const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

const joinButton = document.querySelector('.btn-large');
if (joinButton) {
    joinButton.addEventListener('click', () => {
        window.open('https://discord.gg/velocis', '_blank');
    });
}

const applyButtons = document.querySelectorAll('.team-open .btn-small');
applyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        window.open('https://discord.gg/velocis', '_blank');
    });
});

function updateShipStatus() {
    const statuses = [
        { label: 'TARGET SPEED', value: '0.20c' },
        { label: 'EST. MASS', value: '500K MT' },
        { label: 'CREW', value: '10K+' },
        { label: 'DURATION', value: '200Y' },
        { label: 'FOCUS', value: 'PROPULSION' }
    ];
    
}

console.log('%c Welcome to Velocis! 🚀', 'color: #00d9ff; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px rgba(0, 217, 255, 0.5);');
console.log('%c Designing the future of interstellar travel', 'color: #00d9ff; font-size: 14px;');
