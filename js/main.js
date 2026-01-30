// Main Portfolio JavaScript
// Handles dynamic content rendering and interactions

document.addEventListener('DOMContentLoaded', function() {
    // Load and render content
    loadContent();
    
    // Initialize interactions
    initNavigation();
    initAnimations();
    
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

// Load content from storage and render
function loadContent() {
    const content = getContent();
    
    // Personal Information
    document.getElementById('headerName').textContent = content.personal.name;
    document.getElementById('footerName').textContent = content.personal.name;
    document.getElementById('heroTitle').textContent = content.personal.title;
    document.getElementById('heroSubtitle').textContent = content.personal.subtitle;
    
    // Profile Image
    const profileImg = document.getElementById('profileImage');
    if (content.personal.profileImage) {
        profileImg.src = content.personal.profileImage;
    }
    
    // Hero Video Background
    renderHeroVideo(content.personal.heroVideo);
    
    // Availability Badge
    const availabilityBadge = document.getElementById('availabilityBadge');
    const availabilityText = document.getElementById('availabilityText');
    if (content.personal.availableForWork) {
        availabilityText.textContent = 'Available for work';
        availabilityBadge.style.display = 'flex';
    } else {
        availabilityBadge.style.display = 'none';
    }
    
    // Tech Stack
    renderTechStack(content.techStack);
    
    // Services
    renderServices(content.services);
    
    // Projects
    renderProjects(content.projects);
    
    // Skills
    renderSkills(content.skills);
    
    // Experience
    renderExperience(content.experience);
    
    // Contact Info
    renderContactInfo(content.contact);
    
    // Social Links
    renderSocialLinks(content.social);
}

// Render Hero Video Background
function renderHeroVideo(videoUrl) {
    const container = document.getElementById('heroVideoContainer');
    container.innerHTML = '';
    
    if (videoUrl && videoUrl.trim()) {
        // Create video element
        const video = document.createElement('video');
        video.className = 'hero-video-bg';
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.src = videoUrl;
        
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'hero-video-overlay';
        
        // Append to container
        container.appendChild(video);
        container.appendChild(overlay);
        
        // Ensure video plays (some browsers require user interaction)
        video.play().catch(err => {
            console.log('Video autoplay prevented:', err);
        });
    }
}

// Render Tech Stack
function renderTechStack(techStack) {
    const container = document.getElementById('techStack');
    container.innerHTML = '';
    
    techStack.forEach(tech => {
        const item = document.createElement('div');
        item.className = 'tech-item';
        item.textContent = tech;
        container.appendChild(item);
    });
}

// Render Services
function renderServices(services) {
    const container = document.getElementById('servicesGrid');
    container.innerHTML = '';
    
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        
        // Add video background if available
        let videoHtml = '';
        if (service.video) {
            videoHtml = `
                <video class="service-video-bg" autoplay loop muted playsinline>
                    <source src="${service.video}" type="video/mp4">
                </video>
            `;
        }
        
        card.innerHTML = `
            ${videoHtml}
            <div class="service-content">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Render Projects with Video Carousel
function renderProjects(projects) {
    const container = document.getElementById('projectsGrid');
    container.innerHTML = '';
    
    projects.forEach((project, projectIndex) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        // Create media container
        const mediaContainer = document.createElement('div');
        mediaContainer.className = 'project-media-container';
        
        // Create thumbnail image
        const thumbnail = document.createElement('img');
        thumbnail.src = project.image || '';
        thumbnail.alt = project.title;
        thumbnail.className = 'project-thumbnail';
        
        // Create video player
        const videoPlayer = document.createElement('video');
        videoPlayer.className = 'project-video-player';
        videoPlayer.muted = true;
        videoPlayer.playsInline = true;
        
        // Create play icon
        const playIcon = document.createElement('div');
        playIcon.className = 'project-play-icon';
        
        // Create carousel indicator
        const carouselIndicator = document.createElement('div');
        carouselIndicator.className = 'video-carousel-indicator';
        
        // Video carousel state
        let currentVideoIndex = 0;
        let isHovering = false;
        const videoPlaylist = project.videos || [];
        
        // Function to load video
        const loadVideo = (index) => {
            if (videoPlaylist.length > 0) {
                videoPlayer.src = videoPlaylist[index];
                carouselIndicator.textContent = `${index + 1}/${videoPlaylist.length}`;
            }
        };
        
        // Initialize first video
        if (videoPlaylist.length > 0) {
            loadVideo(0);
        }
        
        // Mouse enter - start video
        card.addEventListener('mouseenter', () => {
            if (videoPlaylist.length > 0) {
                isHovering = true;
                thumbnail.classList.add('hidden');
                videoPlayer.classList.add('active');
                playIcon.classList.add('playing');
                
                // Play current video
                videoPlayer.play().catch(err => {
                    console.log('Video play prevented:', err);
                });
            }
        });
        
        // Mouse leave - stop video and reset
        card.addEventListener('mouseleave', () => {
            isHovering = false;
            thumbnail.classList.remove('hidden');
            videoPlayer.classList.remove('active');
            playIcon.classList.remove('playing');
            
            videoPlayer.pause();
            currentVideoIndex = 0;
            loadVideo(0);
        });
        
        // Video ended - play next video in playlist
        videoPlayer.addEventListener('ended', () => {
            if (isHovering && videoPlaylist.length > 0) {
                currentVideoIndex = (currentVideoIndex + 1) % videoPlaylist.length;
                loadVideo(currentVideoIndex);
                videoPlayer.play().catch(err => {
                    console.log('Video play prevented:', err);
                });
            }
        });
        
        // Assemble media container
        mediaContainer.appendChild(thumbnail);
        if (videoPlaylist.length > 0) {
            mediaContainer.appendChild(videoPlayer);
            mediaContainer.appendChild(playIcon);
            mediaContainer.appendChild(carouselIndicator);
        }
        
        // Create content section
        const content = document.createElement('div');
        content.className = 'project-content';
        content.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            ${project.link && project.link !== '#' ? `<a href="${project.link}" class="project-link" target="_blank">View Project →</a>` : ''}
        `;
        
        // Assemble card
        card.appendChild(mediaContainer);
        card.appendChild(content);
        container.appendChild(card);
    });
}

// Render Skills
function renderSkills(skills) {
    const container = document.getElementById('skillsGrid');
    container.innerHTML = '';
    
    skills.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.innerHTML = `<h3>${skill}</h3>`;
        container.appendChild(card);
    });
}

// Render Experience
function renderExperience(experience) {
    const container = document.getElementById('experienceGrid');
    container.innerHTML = '';
    
    if (!experience || experience.length === 0) return;
    
    experience.forEach(exp => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        
        card.innerHTML = `
            <div class="experience-period">${exp.period}</div>
            <h3 class="experience-position">${exp.position}</h3>
            <div class="experience-company">${exp.company}</div>
            <p class="experience-description">${exp.description}</p>
        `;
        container.appendChild(card);
    });
}

// Render Contact Info
function renderContactInfo(contact) {
    const container = document.getElementById('contactInfo');
    container.innerHTML = '';
    
    if (contact.email) {
        const emailCard = document.createElement('div');
        emailCard.className = 'contact-card';
        emailCard.innerHTML = `
            <h3>📧 Email Me</h3>
            <a href="mailto:${contact.email}">${contact.email}</a>
        `;
        container.appendChild(emailCard);
    }
    
    if (contact.phone) {
        const phoneCard = document.createElement('div');
        phoneCard.className = 'contact-card';
        phoneCard.innerHTML = `
            <h3>📱 Call Me</h3>
            <a href="tel:${contact.phone}">${contact.phone}</a>
        `;
        container.appendChild(phoneCard);
    }
}

// Render Social Links
function renderSocialLinks(social) {
    const container = document.getElementById('socialLinks');
    container.innerHTML = '';
    
    const socialIcons = {
        linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`,
        github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
        instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
        twitter: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
    };
    
    Object.entries(social).forEach(([platform, url]) => {
        if (url && url.trim()) {
            const link = document.createElement('a');
            link.href = url;
            link.className = 'social-link';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.innerHTML = socialIcons[platform] || '';
            container.appendChild(link);
        }
    });
}

// Initialize smooth scroll navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .cta-button');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Update active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
}

// Initialize scroll animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards
    const cards = document.querySelectorAll('.service-card, .project-card, .skill-card, .contact-card');
    cards.forEach(card => observer.observe(card));
}
