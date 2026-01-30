// Content Management System
// This file handles all content storage and retrieval using localStorage

const STORAGE_KEY = 'salim_portfolio_content';

// Default content structure
const defaultContent = {
    personal: {
        name: 'Salim Shaikh',
        title: "I'm Editor & Designer",
        subtitle: 'Confident, passionate and creative Video Editing and Motion graphic designer with extensive experience working with both print and digital media',
        profileImage: 'assets/profile-photo.png',
        availableForWork: true
    },
    techStack: [
        'After Effects',
        'Premiere Pro',
        'Photoshop',
        'Illustrator',
        'Maya',
        'Blender'
    ],
    services: [
        {
            title: '🎬 Video Editing',
            description: 'Professional video editing for commercials, social media content, and corporate videos with seamless transitions and color grading.',
            video: 'assets/videos/brandpromo.mp4'
        },
        {
            title: '✨ Motion Graphics',
            description: 'Eye-catching motion graphics and animations that bring your brand to life with dynamic visual storytelling.',
            video: 'assets/videos/GIC Product Animation1 (1).mp4'
        },
        {
            title: '🎨 Graphic Design',
            description: 'Creative graphic design solutions including logos, posters, social media graphics, and brand identity materials.',
            video: 'assets/videos/2d5873b5-bd23-4ad9-99f4-497aa12934ac.mp4'
        }
    ],
    projects: [
        {
            title: 'Brand Commercial',
            description: 'High-impact commercial video for a leading fashion brand featuring dynamic motion graphics and cinematic editing.',
            mediaType: 'image',
            image: 'assets/project-brand-commercial.jpg',
            videos: [
                'assets/videos/brandpromo.mp4',
                'assets/videos/GIC Product Animation1 (1).mp4',
                'assets/videos/2d5873b5-bd23-4ad9-99f4-497aa12934ac.mp4'
            ],
            videoUrl: '',
            link: '#'
        },
        {
            title: 'Social Media Campaign',
            description: 'Complete social media content package including short-form videos, reels, and stories for Instagram and TikTok.',
            mediaType: 'image',
            image: 'assets/project-social-media.jpg',
            videos: [
                'assets/videos/socialmedia.mp4',
                'assets/videos/socialmedia (2).mp4',
                'assets/videos/education.mp4'
            ],
            videoUrl: '',
            link: '#'
        },
        {
            title: 'Corporate Presentation',
            description: 'Professional corporate video with motion graphics, infographics, and smooth transitions for business presentation.',
            mediaType: 'image',
            image: 'assets/project-corporate.jpg',
            videos: [
                'assets/videos/c5b5dfde-fe9d-4e54-b30a-b15e6df395a8.mp4',
                'assets/videos/education.mp4'
            ],
            videoUrl: '',
            link: '#'
        }
    ],
    skills: [
        '🎥 Video Editing',
        '🎬 Motion Graphics',
        '🎨 Color Grading',
        '✨ Visual Effects',
        '🖌️ Graphic Design',
        '🎞️ Animation',
        '📱 Social Media Content',
        '📷 Photography'
    ],
    experience: [
        {
            company: 'Hectec Solution',
            position: 'Video Editor & Script Writer',
            period: '2025 - Present',
            description: 'Video editing and script writing for various digital media projects.'
        },
        {
            company: 'POSTLYF',
            position: 'Motion Graphic & Video Editor',
            period: '2024',
            description: 'Created engaging motion graphics and edited videos for social media and marketing campaigns.'
        },
        {
            company: 'AKIN VISION INDIA',
            position: 'Video Editor & Graphic Designer',
            period: '2023',
            description: 'Handled video editing and graphic design for Really Great studio, delivering high-quality visual content.'
        }
    ],
    contact: {
        email: 'salimmofficial15@gmail.com',
        phone: '7722034747'
    },
    social: {
        linkedin: 'https://linkedin.com/in/salim-shaikh-b2a1a7249',
        github: '',
        instagram: 'https://instagram.com/salim_shaikh_47',
        twitter: ''
    }
};

// Get content from localStorage or return default
function getContent() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error('Error parsing stored content:', e);
            return defaultContent;
        }
    }
    return defaultContent;
}

// Save content to localStorage
function saveContent(content) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
        return true;
    } catch (e) {
        console.error('Error saving content:', e);
        return false;
    }
}

// Update specific section of content
function updateContent(section, data) {
    const content = getContent();
    content[section] = data;
    return saveContent(content);
}

// Handle image upload and convert to base64
function handleImageUpload(file, callback) {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        callback(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Reset to default content
function resetContent() {
    return saveContent(defaultContent);
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getContent,
        saveContent,
        updateContent,
        handleImageUpload,
        resetContent
    };
}
