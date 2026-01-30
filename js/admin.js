// Admin Panel JavaScript
// Handles content editing and management

// Login credentials
const ADMIN_ID = '7722034747';
const ADMIN_PASSWORD = 'Salimm*100';
const SESSION_KEY = 'admin_logged_in';

// Check if already logged in
function checkLogin() {
    const isLoggedIn = sessionStorage.getItem(SESSION_KEY);
    if (isLoggedIn === 'true') {
        showAdminPanel();
    } else {
        showLoginScreen();
    }
}

// Show login screen
function showLoginScreen() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminContainer').style.display = 'none';
}

// Show admin panel
function showAdminPanel() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminContainer').style.display = 'block';
}

// Attempt login
function attemptLogin() {
    const enteredId = document.getElementById('loginId').value;
    const enteredPassword = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    
    if (enteredId === ADMIN_ID && enteredPassword === ADMIN_PASSWORD) {
        // Login successful
        sessionStorage.setItem(SESSION_KEY, 'true');
        errorDiv.textContent = '';
        showAdminPanel();
        
        // Load admin content
        loadAndPopulate();
    } else {
        // Login failed
        errorDiv.textContent = '❌ Invalid ID or Password. Please try again.';
        document.getElementById('loginPassword').value = '';
    }
}

async function loadAndPopulate() {
    currentContent = await getContent();
    populateForm();
    setupEventListeners();
}

// Logout function
function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    showLoginScreen();
    document.getElementById('loginId').value = '';
    document.getElementById('loginPassword').value = '';
}

// Allow Enter key to submit login
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('loginContainer').style.display !== 'none') {
        attemptLogin();
    }
});

let currentContent = {};
let projectCounter = 0;

document.addEventListener('DOMContentLoaded', async function() {
    checkLogin();
    currentContent = await getContent();
    populateForm();
    setupEventListeners();
});

// Populate form with current content
function populateForm() {
    // Personal Information
    if (currentContent.personal) {
        document.getElementById('fullName').value = currentContent.personal.name || '';
        document.getElementById('title').value = currentContent.personal.title || '';
        document.getElementById('subtitle').value = currentContent.personal.subtitle || '';
        document.getElementById('availableForWork').checked = currentContent.personal.availableForWork;
    }
    
    // Profile Image Preview
    if (currentContent.personal.profileImage) {
        const preview = document.getElementById('profilePreview');
        preview.src = currentContent.personal.profileImage;
        preview.style.display = 'block';
    }
    
    // Hero Video Preview
    if (currentContent.personal.heroVideo) {
        const videoPreview = document.getElementById('heroVideoPreview');
        videoPreview.src = currentContent.personal.heroVideo;
        videoPreview.style.display = 'block';
    }
    
    // Tech Stack
    renderTechStackList();
    
    // Services
    renderServicesList();
    
    // Skills
    renderSkillsList();
    
    // Projects
    renderProjectsList();
    
    // Experience
    renderExperienceList();
    
    // Video Sections
    renderMotionGraphicsList();
    renderSocialMediaVideosList();
    renderEducationVideosList();
    
    // Graphic Design
    renderGraphicDesignList();
    
    // Contact
    if (currentContent.contact) {
        document.getElementById('contactEmail').value = currentContent.contact.email || '';
        document.getElementById('contactPhone').value = currentContent.contact.phone || '';
    }
    
    // Social
    if (currentContent.social) {
        document.getElementById('linkedinUrl').value = currentContent.social.linkedin || '';
        document.getElementById('githubUrl').value = currentContent.social.github || '';
        document.getElementById('instagramUrl').value = currentContent.social.instagram || '';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Profile image upload
    const profileUpload = document.getElementById('profileImageUpload');
    if (profileUpload) {
        profileUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                handleImageUpload(file, function(base64) {
                    const preview = document.getElementById('profilePreview');
                    preview.src = base64;
                    preview.style.display = 'block';
                    currentContent.personal.profileImage = base64;
                });
            }
        });
    }
    
    // Hero video upload
    const heroUpload = document.getElementById('heroVideoUpload');
    if (heroUpload) {
        heroUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Check file size
                const maxSize = 100 * 1024 * 1024; // 100MB
                if (file.size > maxSize) {
                    alert('Warning: Video file is ' + (file.size / 1024 / 1024).toFixed(2) + 'MB. Limit is 100MB.');
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    const preview = document.getElementById('heroVideoPreview');
                    preview.src = e.target.result;
                    preview.style.display = 'block';
                    currentContent.personal.heroVideo = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

// Render Tech Stack List
function renderTechStackList() {
    const container = document.getElementById('techStackList');
    container.innerHTML = '';
    
    currentContent.techStack.forEach((tech, index) => {
        const item = document.createElement('div');
        item.className = 'tech-item';
        item.innerHTML = `
            <input type="text" value="${tech}" onchange="updateTechItem(${index}, this.value)">
            <button class="remove-btn" onclick="removeTechItem(${index})">Remove</button>
        `;
        container.appendChild(item);
    });
}

function addTechItem() {
    currentContent.techStack.push('New Software');
    renderTechStackList();
}

function updateTechItem(index, value) {
    currentContent.techStack[index] = value;
}

function removeTechItem(index) {
    currentContent.techStack.splice(index, 1);
    renderTechStackList();
}

// Render Services List
function renderServicesList() {
    const container = document.getElementById('servicesList');
    container.innerHTML = '';
    
    currentContent.services.forEach((service, index) => {
        // Ensure service has video field
        if (!service.video) {
            service.video = '';
        }
        
        const item = document.createElement('div');
        item.className = 'service-item';
        item.style.marginBottom = '1rem';
        item.innerHTML = `
            <div class="form-group">
                <label>Service Title</label>
                <input type="text" value="${service.title}" onchange="updateService(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Service Description</label>
                <textarea rows="3" onchange="updateService(${index}, 'description', this.value)">${service.description}</textarea>
            </div>
            <div class="form-group">
                <label>Background Video (Optional)</label>
                <input type="file" accept="video/*" onchange="handleServiceVideo(${index}, this)">
                ${service.video ? `<video src="${service.video}" controls class="image-upload-preview" style="width: 100%; max-height: 150px;"></video>` : ''}
                <small style="color: #666; display: block; margin-top: 0.5rem;">
                    Upload a short video to play in the background (keep under 5MB, 5-10 seconds recommended)
                </small>
            </div>
            <button class="remove-btn" onclick="removeService(${index})">Remove Service</button>
            <hr style="margin: 1rem 0; border: 1px solid #e5e5e5;">
        `;
        container.appendChild(item);
    });
}

function addServiceItem() {
    currentContent.services.push({
        title: 'New Service',
        description: 'Service description',
        video: ''
    });
    renderServicesList();
}

function handleServiceVideo(index, input) {
    const file = input.files[0];
    if (file) {
        // Check file size (warn if over 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            alert('Warning: Video file is ' + (file.size / 1024 / 1024).toFixed(2) + 'MB. For service backgrounds, keep videos under 5MB and 5-10 seconds long.');
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            currentContent.services[index].video = e.target.result;
            renderServicesList();
        };
        reader.readAsDataURL(file);
    }
}

function updateService(index, field, value) {
    currentContent.services[index][field] = value;
}

function removeService(index) {
    currentContent.services.splice(index, 1);
    renderServicesList();
}

// Render Skills List
function renderSkillsList() {
    const container = document.getElementById('skillsList');
    container.innerHTML = '';
    
    currentContent.skills.forEach((skill, index) => {
        const item = document.createElement('div');
        item.className = 'skill-item';
        item.innerHTML = `
            <input type="text" value="${skill}" onchange="updateSkill(${index}, this.value)">
            <button class="remove-btn" onclick="removeSkill(${index})">Remove</button>
        `;
        container.appendChild(item);
    });
}

function addSkillItem() {
    currentContent.skills.push('New Skill');
    renderSkillsList();
}

function updateSkill(index, value) {
    currentContent.skills[index] = value;
}

function removeSkill(index) {
    currentContent.skills.splice(index, 1);
    renderSkillsList();
}

// Render Projects List
function renderProjectsList() {
    const container = document.getElementById('projectsList');
    container.innerHTML = '';
    
    currentContent.projects.forEach((project, index) => {
        // Ensure project has required fields
        if (!project.mediaType) {
            project.mediaType = 'image';
        }
        if (!project.videoUrl) {
            project.videoUrl = '';
        }
        if (!project.videos) {
            project.videos = [];
        }
        
        const item = document.createElement('div');
        item.className = 'project-card';
        
        // Build videos list HTML
        let videosListHtml = '';
        if (project.videos && project.videos.length > 0) {
            videosListHtml = project.videos.map((videoPath, vIndex) => `
                <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem; padding: 0.5rem; background: #f8f9fa; border-radius: 8px;">
                    <span style="flex: 1; font-size: 0.875rem; color: #666;">📹 ${videoPath.split('/').pop()}</span>
                    <button class="remove-btn" onclick="removeProjectVideo(${index}, ${vIndex})" style="padding: 0.25rem 0.75rem; font-size: 0.75rem;">Remove</button>
                </div>
            `).join('');
        }
        
        item.innerHTML = `
            <h3>Project ${index + 1}</h3>
            <div class="form-group">
                <label>Project Title</label>
                <input type="text" value="${project.title}" onchange="updateProject(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Project Description</label>
                <textarea rows="3" onchange="updateProject(${index}, 'description', this.value)">${project.description}</textarea>
            </div>
            <div class="form-group">
                <label>Project Link (URL)</label>
                <input type="url" value="${project.link || ''}" onchange="updateProject(${index}, 'link', this.value)">
            </div>
            <div class="form-group">
                <label>Thumbnail Image</label>
                <input type="file" accept="image/*" onchange="handleProjectImage(${index}, this)">
                ${project.image ? `<img src="${project.image}" class="image-upload-preview">` : ''}
            </div>
            <div class="form-group">
                <label>Video Carousel (Hover to Play)</label>
                <div id="videosList${index}" style="margin-bottom: 1rem;">
                    ${videosListHtml || '<p style="color: #999; font-size: 0.875rem;">No videos added yet</p>'}
                </div>
                <input type="file" accept="video/*" onchange="handleAddProjectVideo(${index}, this)" id="videoUpload${index}">
                <small style="color: #666; display: block; margin-top: 0.5rem;">
                    Add videos that will play in sequence when hovering over the project card. Videos will loop automatically.
                </small>
            </div>
            <button class="remove-btn" onclick="removeProject(${index})">Remove Project</button>
        `;
        container.appendChild(item);
    });
}

function handleAddProjectVideo(projectIndex, input) {
    const file = input.files[0];
    if (file) {
        // Check file size
        const maxSize = 20 * 1024 * 1024; // 20MB
        if (file.size > maxSize) {
            alert('Warning: Video file is ' + (file.size / 1024 / 1024).toFixed(2) + 'MB. Large videos may affect performance. Consider compressing the video.');
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            if (!currentContent.projects[projectIndex].videos) {
                currentContent.projects[projectIndex].videos = [];
            }
            currentContent.projects[projectIndex].videos.push(e.target.result);
            renderProjectsList();
            // Clear the input
            input.value = '';
        };
        reader.readAsDataURL(file);
    }
}

function removeProjectVideo(projectIndex, videoIndex) {
    if (currentContent.projects[projectIndex].videos) {
        currentContent.projects[projectIndex].videos.splice(videoIndex, 1);
        renderProjectsList();
    }
}


function addProject() {
    currentContent.projects.push({
        title: 'New Project',
        description: 'Project description',
        mediaType: 'image',
        image: '',
        videoUrl: '',
        link: '#'
    });
    renderProjectsList();
}

function updateProjectMediaType(index, mediaType) {
    currentContent.projects[index].mediaType = mediaType;
    renderProjectsList();
}

function updateProject(index, field, value) {
    currentContent.projects[index][field] = value;
}

function removeProject(index) {
    currentContent.projects.splice(index, 1);
    renderProjectsList();
}

function handleProjectImage(index, input) {
    const file = input.files[0];
    if (file) {
        handleImageUpload(file, function(base64) {
            currentContent.projects[index].image = base64;
            renderProjectsList();
        });
    }
}

function handleProjectVideo(index, input) {
    const file = input.files[0];
    if (file) {
        // Check file size (warn if over 10MB)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            alert('Warning: Video file is large (' + (file.size / 1024 / 1024).toFixed(2) + 'MB). This may cause performance issues. Consider using a video URL instead or compressing the video.');
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            currentContent.projects[index].videoUrl = e.target.result;
            renderProjectsList();
        };
        reader.readAsDataURL(file);
    }
}

// Render Experience List
function renderExperienceList() {
    const container = document.getElementById('experienceList');
    container.innerHTML = '';
    
    currentContent.experience.forEach((exp, index) => {
        const item = document.createElement('div');
        item.className = 'project-card';
        item.innerHTML = `
            <h3>Experience ${index + 1}</h3>
            <div class="form-group">
                <label>Company Name</label>
                <input type="text" value="${exp.company}" onchange="updateExperience(${index}, 'company', this.value)">
            </div>
            <div class="form-group">
                <label>Position/Role</label>
                <input type="text" value="${exp.position}" onchange="updateExperience(${index}, 'position', this.value)">
            </div>
            <div class="form-group">
                <label>Period (e.g., 2023 or 2023 - Present)</label>
                <input type="text" value="${exp.period}" onchange="updateExperience(${index}, 'period', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="3" onchange="updateExperience(${index}, 'description', this.value)">${exp.description}</textarea>
            </div>
            <button class="remove-btn" onclick="removeExperience(${index})">Remove Experience</button>
        `;
        container.appendChild(item);
    });
}

function addExperience() {
    currentContent.experience.push({
        company: 'Company Name',
        position: 'Position',
        period: 'Year',
        description: 'Description of role and responsibilities'
    });
    renderExperienceList();
}

function updateExperience(index, field, value) {
    currentContent.experience[index][field] = value;
}

function removeExperience(index) {
    currentContent.experience.splice(index, 1);
    renderExperienceList();
}

// ==================== Video Sections Management ====================

// Motion Graphics
function renderMotionGraphicsList() {
    const container = document.getElementById('motionGraphicsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.motionGraphics) {
        currentContent.videoSections.motionGraphics = [];
    }
    
    currentContent.videoSections.motionGraphics.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = 'project-card';
        item.innerHTML = `
            <h3>Motion Graphics Video ${index + 1}</h3>
            <div class="form-group">
                <label>Video Title</label>
                <input type="text" value="${video.title}" onchange="updateMotionGraphic(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="2" onchange="updateMotionGraphic(${index}, 'description', this.value)">${video.description}</textarea>
            </div>
            <div class="form-group">
                <label>Aspect Ratio</label>
                <select onchange="updateMotionGraphic(${index}, 'aspectRatio', this.value)">
                    <option value="16:9" ${video.aspectRatio === '16:9' ? 'selected' : ''}>16:9 (Landscape)</option>
                    <option value="9:16" ${video.aspectRatio === '9:16' ? 'selected' : ''}>9:16 (Portrait)</option>
                    <option value="1:1" ${video.aspectRatio === '1:1' ? 'selected' : ''}>1:1 (Square)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Video File</label>
                <input type="file" accept="video/*" onchange="handleMotionGraphicVideo(${index}, this)">
                ${video.url ? `<video src="${video.url}" controls class="image-upload-preview" style="width: 100%; max-height: 200px;"></video>` : ''}
            </div>
            <button class="remove-btn" onclick="removeMotionGraphic(${index})">Remove Video</button>
        `;
        container.appendChild(item);
    });
}

function addMotionGraphic() {
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.motionGraphics) {
        currentContent.videoSections.motionGraphics = [];
    }
    
    currentContent.videoSections.motionGraphics.push({
        url: '',
        title: 'New Motion Graphics',
        description: 'Motion graphics description',
        aspectRatio: '16:9'
    });
    renderMotionGraphicsList();
}

function updateMotionGraphic(index, field, value) {
    currentContent.videoSections.motionGraphics[index][field] = value;
}

function removeMotionGraphic(index) {
    currentContent.videoSections.motionGraphics.splice(index, 1);
    renderMotionGraphicsList();
}

function handleMotionGraphicVideo(index, input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentContent.videoSections.motionGraphics[index].url = e.target.result;
            renderMotionGraphicsList();
        };
        reader.readAsDataURL(file);
    }
}

// Social Media Videos
function renderSocialMediaVideosList() {
    const container = document.getElementById('socialMediaVideosList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.socialMedia) {
        currentContent.videoSections.socialMedia = [];
    }
    
    currentContent.videoSections.socialMedia.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = 'project-card';
        item.innerHTML = `
            <h3>Social Media Video ${index + 1}</h3>
            <div class="form-group">
                <label>Video Title</label>
                <input type="text" value="${video.title}" onchange="updateSocialMediaVideo(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="2" onchange="updateSocialMediaVideo(${index}, 'description', this.value)">${video.description}</textarea>
            </div>
            <div class="form-group">
                <label>Aspect Ratio</label>
                <select onchange="updateSocialMediaVideo(${index}, 'aspectRatio', this.value)">
                    <option value="16:9" ${video.aspectRatio === '16:9' ? 'selected' : ''}>16:9 (Landscape)</option>
                    <option value="9:16" ${video.aspectRatio === '9:16' ? 'selected' : ''}>9:16 (Portrait)</option>
                    <option value="1:1" ${video.aspectRatio === '1:1' ? 'selected' : ''}>1:1 (Square)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Video File</label>
                <input type="file" accept="video/*" onchange="handleSocialMediaVideo(${index}, this)">
                ${video.url ? `<video src="${video.url}" controls class="image-upload-preview" style="width: 100%; max-height: 200px;"></video>` : ''}
            </div>
            <button class="remove-btn" onclick="removeSocialMediaVideo(${index})">Remove Video</button>
        `;
        container.appendChild(item);
    });
}

function addSocialMediaVideo() {
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.socialMedia) {
        currentContent.videoSections.socialMedia = [];
    }
    
    currentContent.videoSections.socialMedia.push({
        url: '',
        title: 'New Social Media Video',
        description: 'Social media content description',
        aspectRatio: '9:16'
    });
    renderSocialMediaVideosList();
}

function updateSocialMediaVideo(index, field, value) {
    currentContent.videoSections.socialMedia[index][field] = value;
}

function removeSocialMediaVideo(index) {
    currentContent.videoSections.socialMedia.splice(index, 1);
    renderSocialMediaVideosList();
}

function handleSocialMediaVideo(index, input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentContent.videoSections.socialMedia[index].url = e.target.result;
            renderSocialMediaVideosList();
        };
        reader.readAsDataURL(file);
    }
}

// Education Videos
function renderEducationVideosList() {
    const container = document.getElementById('educationVideosList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.education) {
        currentContent.videoSections.education = [];
    }
    
    currentContent.videoSections.education.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = 'project-card';
        item.innerHTML = `
            <h3>Education Video ${index + 1}</h3>
            <div class="form-group">
                <label>Video Title</label>
                <input type="text" value="${video.title}" onchange="updateEducationVideo(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="2" onchange="updateEducationVideo(${index}, 'description', this.value)">${video.description}</textarea>
            </div>
            <div class="form-group">
                <label>Aspect Ratio</label>
                <select onchange="updateEducationVideo(${index}, 'aspectRatio', this.value)">
                    <option value="16:9" ${video.aspectRatio === '16:9' ? 'selected' : ''}>16:9 (Landscape)</option>
                    <option value="9:16" ${video.aspectRatio === '9:16' ? 'selected' : ''}>9:16 (Portrait)</option>
                    <option value="1:1" ${video.aspectRatio === '1:1' ? 'selected' : ''}>1:1 (Square)</option>
                </select>
            </div>
            <div class="form-group">
                <label>Video File</label>
                <input type="file" accept="video/*" onchange="handleEducationVideo(${index}, this)">
                ${video.url ? `<video src="${video.url}" controls class="image-upload-preview" style="width: 100%; max-height: 200px;"></video>` : ''}
            </div>
            <button class="remove-btn" onclick="removeEducationVideo(${index})">Remove Video</button>
        `;
        container.appendChild(item);
    });
}

function addEducationVideo() {
    if (!currentContent.videoSections) {
        currentContent.videoSections = { motionGraphics: [], socialMedia: [], education: [] };
    }
    if (!currentContent.videoSections.education) {
        currentContent.videoSections.education = [];
    }
    
    currentContent.videoSections.education.push({
        url: '',
        title: 'New Education Video',
        description: 'Educational content description',
        aspectRatio: '16:9'
    });
    renderEducationVideosList();
}

function updateEducationVideo(index, field, value) {
    currentContent.videoSections.education[index][field] = value;
}

function removeEducationVideo(index) {
    currentContent.videoSections.education.splice(index, 1);
    renderEducationVideosList();
}

function handleEducationVideo(index, input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentContent.videoSections.education[index].url = e.target.result;
            renderEducationVideosList();
        };
        reader.readAsDataURL(file);
    }
}

// Graphic Design
function renderGraphicDesignList() {
    const container = document.getElementById('graphicDesignList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (!currentContent.graphicDesign) {
        currentContent.graphicDesign = [];
    }
    
    currentContent.graphicDesign.forEach((graphic, index) => {
        const item = document.createElement('div');
        item.className = 'project-card';
        item.innerHTML = `
            <h3>Graphic Design ${index + 1}</h3>
            <div class="form-group">
                <label>Title</label>
                <input type="text" value="${graphic.title}" onchange="updateGraphicDesign(${index}, 'title', this.value)">
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea rows="2" onchange="updateGraphicDesign(${index}, 'description', this.value)">${graphic.description}</textarea>
            </div>
            <div class="form-group">
                <label>Image File</label>
                <input type="file" accept="image/*" onchange="handleGraphicDesignImage(${index}, this)">
                ${graphic.image ? `<img src="${graphic.image}" class="image-upload-preview">` : ''}
            </div>
            <button class="remove-btn" onclick="removeGraphicDesign(${index})">Remove Graphic</button>
        `;
        container.appendChild(item);
    });
}

function addGraphicDesign() {
    if (!currentContent.graphicDesign) {
        currentContent.graphicDesign = [];
    }
    
    currentContent.graphicDesign.push({
        image: '',
        title: 'New Graphic Design',
        description: 'Graphic design description'
    });
    renderGraphicDesignList();
}

function updateGraphicDesign(index, field, value) {
    currentContent.graphicDesign[index][field] = value;
}

function removeGraphicDesign(index) {
    currentContent.graphicDesign.splice(index, 1);
    renderGraphicDesignList();
}

function handleGraphicDesignImage(index, input) {
    const file = input.files[0];
    if (file) {
        handleImageUpload(file, function(base64) {
            currentContent.graphicDesign[index].image = base64;
            renderGraphicDesignList();
        });
    }
}

// Save all content
async function saveAllContent() {
    // Update personal info
    currentContent.personal.name = document.getElementById('fullName').value;
    currentContent.personal.title = document.getElementById('title').value;
    currentContent.personal.subtitle = document.getElementById('subtitle').value;
    currentContent.personal.availableForWork = document.getElementById('availableForWork').checked;
    
    // Update contact
    currentContent.contact.email = document.getElementById('contactEmail').value;
    currentContent.contact.phone = document.getElementById('contactPhone').value;
    
    // Update social
    currentContent.social.linkedin = document.getElementById('linkedinUrl').value;
    currentContent.social.github = document.getElementById('githubUrl').value;
    currentContent.social.instagram = document.getElementById('instagramUrl').value;
    currentContent.social.twitter = '';
    
    // Ensure video sections and graphic design are included
    console.log('Saving content:', currentContent);
    
    // Save to IndexedDB
    try {
        const result = await saveContent(currentContent);
        if (result.success) {
            showNotification('Changes saved successfully! (Large videos supported)');
            console.log('Content saved to IndexedDB successfully');
        } else {
            showNotification(result.error || 'Error saving changes. Please try again.', true);
            console.log('Error saving content:', result.error);
        }
    } catch (e) {
        showNotification('Unexpected error: ' + e.message, true);
        console.error('Save failed:', e);
    }
}

// Show notification
function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.style.background = isError ? '#f44336' : '#4CAF50';
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
