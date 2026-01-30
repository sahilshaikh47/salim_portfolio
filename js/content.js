// Content Management System
// This file handles all content storage and retrieval using localStorage

const DB_NAME = 'salim_portfolio_db';
const STORE_NAME = 'content_store';
const CONTENT_KEY = 'portfolio_data';
const DB_VERSION = 1;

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
            link: '#'
        },
        {
            title: 'Social Media Campaign',
            description: 'Complete social media content package including short-form videos, reels, and stories for Instagram and TikTok.',
            mediaType: 'image',
            image: 'assets/project-social-media.jpg',
            link: '#'
        },
        {
            title: 'Corporate Presentation',
            description: 'Professional corporate video with motion graphics, infographics, and smooth transitions for business presentation.',
            mediaType: 'image',
            image: 'assets/project-corporate.jpg',
            link: '#'
        }
    ],
    videoSections: {
        motionGraphics: [
            {
                url: 'assets/videos/motion graphic.mp4',
                title: 'Motion Graphics Reels',
                description: 'Latest motion graphics showcase',
                aspectRatio: '16:9'
            },
            {
                url: 'assets/videos/brandpromo.mp4',
                title: 'Brand Promotion Video',
                description: 'Dynamic brand promotional content with motion graphics',
                aspectRatio: '16:9'
            },
            {
                url: 'assets/videos/GIC Product Animation1 (1).mp4',
                title: 'Product Animation',
                description: 'GIC product showcase with 3D animation',
                aspectRatio: '16:9'
            },
            {
                url: 'assets/videos/2d5873b5-bd23-4ad9-99f4-497aa12934ac.mp4',
                title: 'Brand Commercial',
                description: 'Professional brand commercial video',
                aspectRatio: '16:9'
            },
            {
                url: 'assets/videos/c5b5dfde-fe9d-4e54-b30a-b15e6df395a8.mp4',
                title: 'Corporate Branding',
                description: 'Corporate brand identity video',
                aspectRatio: '16:9'
            }
        ],
        socialMedia: [
            {
                url: 'assets/videos/socialmedia.mp4',
                title: 'Social Media Content',
                description: 'Engaging social media video content',
                aspectRatio: '9:16'
            },
            {
                url: 'assets/videos/socialmedia (2).mp4',
                title: 'Social Media Reel',
                description: 'Instagram and TikTok ready content',
                aspectRatio: '9:16'
            }
        ],
        education: [
            {
                url: 'assets/videos/education.mp4',
                title: 'Educational Content',
                description: 'Professional educational video production',
                aspectRatio: '16:9'
            }
        ]
    },
    graphicDesign: [
        {
            image: 'assets/graphic desing.jpeg',
            title: 'Graphic Design',
            description: 'Creative graphic design showcase'
        },
        {
            image: 'assets/graphic design (2).jpeg',
            title: 'Graphic Design Portfolio',
            description: 'Professional graphic design work'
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
        linkedin: 'https://linkedin.com/in/salim-shaikh-2870b4308',
        github: '',
        instagram: 'https://instagram.com/salimmmm_7722',
        twitter: ''
    }
};

// Initialize IndexedDB
function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = (event) => reject('IndexedDB error: ' + event.target.error);
        
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        
        request.onsuccess = (event) => resolve(event.target.result);
    });
}

// Get content from IndexedDB (falling back to localStorage for migration)
async function getContent() {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readonly');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.get(CONTENT_KEY);
            
            request.onerror = () => reject(request.error);
            
            request.onsuccess = () => {
                let content = request.result;
                
                // If no content in DB, check localStorage (migration)
                if (!content) {
                    const stored = localStorage.getItem('salim_portfolio_content');
                    if (stored) {
                        try {
                            content = JSON.parse(stored);
                            // Auto-save to DB for next time
                            saveContent(content).catch(console.error);
                        } catch (e) {
                            console.error('Migration error:', e);
                        }
                    }
                }
                
                // Merge with default content
                resolve(mergeContent(defaultContent, content || {}));
            };
        });
    } catch (e) {
        console.error('DB Error:', e);
        return defaultContent;
    }
}

// Deep merge function
function mergeContent(defaultObj, storedObj) {
    const merged = { ...defaultObj };
    for (const key in storedObj) {
        if (storedObj.hasOwnProperty(key)) {
            if (typeof storedObj[key] === 'object' && !Array.isArray(storedObj[key]) && storedObj[key] !== null) {
                merged[key] = mergeContent(defaultObj[key] || {}, storedObj[key]);
            } else {
                merged[key] = storedObj[key];
            }
        }
    }
    return merged;
}

// Save content to IndexedDB
async function saveContent(content) {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.put(content, CONTENT_KEY);
            
            request.onerror = (e) => {
                console.error('Save Error:', e);
                resolve({ success: false, error: 'Detailed error: ' + e.target.error });
            };
            
            request.onsuccess = () => resolve({ success: true });
        });
    } catch (e) {
        console.error('Save Exception:', e);
        if (e.name === 'QuotaExceededError') {
            return { success: false, error: 'Storage Full! Combined file size is too large.' };
        }
        return { success: false, error: e.message };
    }
}

// Update specific section
async function updateContent(section, data) {
    const content = await getContent();
    content[section] = data;
    return saveContent(content);
}

// Handle image/video upload - Helper remains the same but now used for larger files
function handleImageUpload(file, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsDataURL(file);
}

// Reset content
async function resetContent() {
    return saveContent(defaultContent);
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getContent,
        saveContent,
        updateContent,
        handleImageUpload,
        resetContent
    };
}
