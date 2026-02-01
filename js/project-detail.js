/* =====================================================
   PROJECT DETAIL PAGE - Dynamic Content Loading
   ===================================================== */

// Project data (in a real application, this would come from a CMS or API)
const projectsData = {
    'cyberpunk-city': {
        title: 'Cyberpunk City',
        category: 'Environment Design',
        client: 'Personal Project',
        role: '3D Artist / Designer',
        duration: '4 Weeks',
        year: '2024',
        tools: ['Maya', 'Substance Painter', 'Arnold Renderer', 'After Effects'],
        description: 'This project explores a dystopian future where towering megastructures dominate the skyline, and neon lights pierce through the perpetual haze. The goal was to create an immersive environment that tells a story of technological advancement and urban decay.',
        description2: 'Every detail, from the rain-slicked streets to the holographic advertisements, was carefully crafted to evoke a sense of both wonder and unease. The lighting plays a crucial role in establishing mood, with contrasting warm and cool tones creating visual tension.',
        heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
            'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80',
            'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80',
            'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
            'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80'
        ],
        prevProject: 'ancient-temple',
        prevTitle: 'Ancient Temple',
        nextProject: 'mech-warrior',
        nextTitle: 'Mech Warrior'
    },
    'mech-warrior': {
        title: 'Mech Warrior',
        category: 'Character Design',
        client: 'GameForge Studios',
        role: 'Character Artist',
        duration: '6 Weeks',
        year: '2024',
        tools: ['ZBrush', 'Maya', 'Substance Painter', 'Marmoset Toolbag'],
        description: 'A high-detail combat mech designed for a sci-fi action game. The design combines heavy industrial aesthetics with sleek military styling, creating a formidable war machine that feels both powerful and agile.',
        description2: 'The texturing process involved creating multiple layers of wear, damage, and environmental effects to tell the story of a battle-hardened machine. Each scratch and dent was placed intentionally to add character and history.',
        heroImage: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=1200&q=80',
            'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=600&q=80',
            'https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=600&q=80',
            'https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80',
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80'
        ],
        prevProject: 'cyberpunk-city',
        prevTitle: 'Cyberpunk City',
        nextProject: 'luxury-watch',
        nextTitle: 'Luxury Watch'
    },
    'luxury-watch': {
        title: 'Luxury Watch',
        category: 'Product Visualization',
        client: 'TimeKeeper Co.',
        role: 'Product Visualization Artist',
        duration: '2 Weeks',
        year: '2024',
        tools: ['Blender', 'Cycles', 'Photoshop'],
        description: 'A photorealistic product visualization of a luxury timepiece for marketing and e-commerce use. The challenge was to capture the intricate details and premium materials while maintaining the elegance of the design.',
        description2: 'Studio lighting was carefully crafted to highlight the watch\'s features - the brushed metal finish, sapphire crystal, and leather strap texture. Multiple angles were rendered for a complete product showcase.',
        heroImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
            'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80',
            'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
            'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80'
        ],
        prevProject: 'mech-warrior',
        prevTitle: 'Mech Warrior',
        nextProject: 'ancient-temple',
        nextTitle: 'Ancient Temple'
    },
    'ancient-temple': {
        title: 'Ancient Temple',
        category: 'Environment Design',
        client: 'Mythic Games',
        role: 'Environment Artist',
        duration: '5 Weeks',
        year: '2023',
        tools: ['Unreal Engine 5', 'Quixel Megascans', 'ZBrush', 'Substance Designer'],
        description: 'An atmospheric ancient temple environment created for a fantasy RPG. The design draws inspiration from various ancient civilizations while maintaining a unique fictional identity.',
        description2: 'Volumetric lighting and particle effects create a mystical atmosphere, while carefully placed vegetation suggests the passage of time. The environment tells the story of a forgotten sacred place.',
        heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
            'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80',
            'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80'
        ],
        prevProject: 'luxury-watch',
        prevTitle: 'Luxury Watch',
        nextProject: 'particle-storm',
        nextTitle: 'Particle Storm'
    },
    'particle-storm': {
        title: 'Particle Storm',
        category: 'VFX',
        client: 'VisionFX Studio',
        role: 'FX Artist',
        duration: '3 Weeks',
        year: '2024',
        tools: ['Houdini', 'Nuke', 'After Effects'],
        description: 'A dynamic particle simulation showcasing advanced procedural effects. The project demonstrates mastery of particle dynamics, forces, and rendering techniques.',
        description2: 'The simulation involves millions of particles interacting with various force fields, creating mesmerizing patterns that feel both organic and otherworldly. Color grading and compositing enhance the final dramatic effect.',
        heroImage: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
            'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80',
            'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80',
            'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=600&q=80'
        ],
        prevProject: 'ancient-temple',
        prevTitle: 'Ancient Temple',
        nextProject: 'alien-creature',
        nextTitle: 'Alien Creature'
    },
    'alien-creature': {
        title: 'Alien Creature',
        category: 'Character Design',
        client: 'Cosmic Studios',
        role: 'Creature Designer',
        duration: '8 Weeks',
        year: '2023',
        tools: ['ZBrush', 'Mari', 'V-Ray', 'Maya'],
        description: 'A concept design for an extraterrestrial lifeform, balancing alien aesthetics with believable anatomy. The creature needed to feel foreign yet plausibly evolved.',
        description2: 'Extensive research into marine biology and invertebrates informed the design, creating a creature that feels like it could exist in a different ecosystem. Subsurface scattering materials add life to the translucent tissues.',
        heroImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=1200&q=80',
            'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=600&q=80',
            'https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=600&q=80',
            'https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80',
            'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80'
        ],
        prevProject: 'particle-storm',
        prevTitle: 'Particle Storm',
        nextProject: 'sports-car',
        nextTitle: 'Sports Car'
    },
    'sports-car': {
        title: 'Sports Car',
        category: 'Product Visualization',
        client: 'AutoViz Agency',
        role: 'Automotive Visualizer',
        duration: '4 Weeks',
        year: '2024',
        tools: ['Alias', 'VRED', 'Photoshop'],
        description: 'A high-end automotive visualization capturing the essence of speed and luxury. The project required precise attention to reflections, materials, and environmental lighting.',
        description2: 'Multiple HDRI environments were created to showcase the vehicle in different settings - from studio to dynamic outdoor locations. Post-production enhanced the dramatic presentation.',
        heroImage: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
            'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
            'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80'
        ],
        prevProject: 'alien-creature',
        prevTitle: 'Alien Creature',
        nextProject: 'space-station',
        nextTitle: 'Space Station'
    },
    'space-station': {
        title: 'Space Station',
        category: 'Environment Design',
        client: 'Stellar Entertainment',
        role: 'Environment Artist',
        duration: '6 Weeks',
        year: '2023',
        tools: ['Maya', 'Arnold', 'Substance Painter', 'Nuke'],
        description: 'A detailed sci-fi space station interior designed for a narrative-driven game. The environment balances functional design with visual storytelling.',
        description2: 'Every control panel, warning sign, and piece of equipment was designed to feel authentic and used. The lighting emphasizes both the isolation and the technological wonder of space habitation.',
        heroImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&q=80',
            'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=600&q=80',
            'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=600&q=80',
            'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
            'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80'
        ],
        prevProject: 'sports-car',
        prevTitle: 'Sports Car',
        nextProject: 'fluid-simulation',
        nextTitle: 'Fluid Simulation'
    },
    'fluid-simulation': {
        title: 'Fluid Simulation',
        category: 'VFX',
        client: 'R&D Project',
        role: 'FX TD',
        duration: '2 Weeks',
        year: '2024',
        tools: ['Houdini', 'Mantra', 'Nuke'],
        description: 'A technical demonstration of fluid dynamics simulation, exploring viscosity, surface tension, and interaction with geometry.',
        description2: 'This R&D project pushed the boundaries of real-time fluid rendering while maintaining artistic control over the final look. The results informed production techniques for commercial projects.',
        heroImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
            'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80',
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
            'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600&q=80',
            'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80'
        ],
        prevProject: 'space-station',
        prevTitle: 'Space Station',
        nextProject: 'fantasy-knight',
        nextTitle: 'Fantasy Knight'
    },
    'fantasy-knight': {
        title: 'Fantasy Knight',
        category: 'Character Design',
        client: 'Realm Games',
        role: 'Character Artist',
        duration: '7 Weeks',
        year: '2023',
        tools: ['ZBrush', 'Marvelous Designer', 'Substance Painter', 'Maya'],
        description: 'A detailed fantasy knight character designed for a medieval action RPG. The armor combines historical accuracy with fantastical elements.',
        description2: 'Marvelous Designer was used for cloth simulation to create realistic fabric folds, while ZBrush handled the ornate armor details. The character tells a story through his worn equipment and battle scars.',
        heroImage: 'https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=1200&q=80',
            'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=600&q=80',
            'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=600&q=80',
            'https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80',
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80'
        ],
        prevProject: 'fluid-simulation',
        prevTitle: 'Fluid Simulation',
        nextProject: 'headphones',
        nextTitle: 'Premium Headphones'
    },
    'headphones': {
        title: 'Premium Headphones',
        category: 'Product Visualization',
        client: 'SoundWave Audio',
        role: 'Product Visualization Artist',
        duration: '2 Weeks',
        year: '2024',
        tools: ['Blender', 'Substance Painter', 'Photoshop'],
        description: 'A sleek product visualization for a premium audio brand. The focus was on capturing the product\'s minimalist design language and premium materials.',
        description2: 'Multiple material variations were explored, from matte black to brushed aluminum. The final renders showcase the product from hero angles suitable for marketing campaigns.',
        heroImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80',
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
            'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80',
            'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
            'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80'
        ],
        prevProject: 'fantasy-knight',
        prevTitle: 'Fantasy Knight',
        nextProject: 'underwater-world',
        nextTitle: 'Underwater World'
    },
    'underwater-world': {
        title: 'Underwater World',
        category: 'Environment Design',
        client: 'Ocean Discoveries',
        role: 'Environment Artist',
        duration: '5 Weeks',
        year: '2024',
        tools: ['Maya', 'V-Ray', 'Houdini', 'Nuke'],
        description: 'A serene underwater environment showcasing bioluminescent marine life and coral formations. The project required extensive research into underwater lighting and caustics.',
        description2: 'Procedural techniques in Houdini generated organic coral and plant distributions, while careful attention to underwater color absorption created an authentic oceanic atmosphere.',
        heroImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
            'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80',
            'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=600&q=80',
            'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600&q=80'
        ],
        prevProject: 'headphones',
        prevTitle: 'Premium Headphones',
        nextProject: 'cyberpunk-city',
        nextTitle: 'Cyberpunk City'
    }
};

// Get project ID from URL
function getProjectId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('project') || 'cyberpunk-city';
}

// Load project data
function loadProjectData() {
    const projectId = getProjectId();
    const project = projectsData[projectId];
    
    if (!project) {
        console.error('Project not found:', projectId);
        return;
    }
    
    // Update page title
    document.title = `${project.title} | Alex Render - 3D Generalist`;
    
    // Update hero section
    const heroImage = document.getElementById('hero-image');
    const projectTitle = document.getElementById('project-title');
    const projectCategory = document.getElementById('project-category');
    
    if (heroImage) heroImage.src = project.heroImage;
    if (projectTitle) projectTitle.textContent = project.title;
    if (projectCategory) projectCategory.textContent = project.category;
    
    // Update project info
    const projectClient = document.getElementById('project-client');
    const projectRole = document.getElementById('project-role');
    const projectDuration = document.getElementById('project-duration');
    const projectYear = document.getElementById('project-year');
    const projectTools = document.getElementById('project-tools');
    
    if (projectClient) projectClient.textContent = project.client;
    if (projectRole) projectRole.textContent = project.role;
    if (projectDuration) projectDuration.textContent = project.duration;
    if (projectYear) projectYear.textContent = project.year;
    
    if (projectTools) {
        projectTools.innerHTML = project.tools.map(tool => {
            const icon = getToolIcon(tool);
            return `<li><i class="fas ${icon}"></i> ${tool}</li>`;
        }).join('');
    }
    
    // Update description
    const projectDescription = document.getElementById('project-description');
    const projectDescription2 = document.getElementById('project-description-2');
    
    if (projectDescription) projectDescription.textContent = project.description;
    if (projectDescription2) projectDescription2.textContent = project.description2;
    
    // Update gallery
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
        galleryGrid.innerHTML = project.gallery.map((img, index) => `
            <div class="gallery-item${index === 0 ? ' large' : ''}">
                <img src="${img}" alt="Gallery Image ${index + 1}">
                <div class="gallery-overlay">
                    <i class="fas fa-expand"></i>
                </div>
            </div>
        `).join('');
        
        // Re-initialize lightbox for new gallery items
        initGalleryLightbox();
    }
    
    // Update navigation
    const prevLink = document.querySelector('.project-nav-item.prev');
    const nextLink = document.querySelector('.project-nav-item.next');
    
    if (prevLink) {
        prevLink.href = `project-detail.html?project=${project.prevProject}`;
        prevLink.querySelector('.nav-title').textContent = project.prevTitle;
    }
    
    if (nextLink) {
        nextLink.href = `project-detail.html?project=${project.nextProject}`;
        nextLink.querySelector('.nav-title').textContent = project.nextTitle;
    }
}

// Get appropriate icon for tool
function getToolIcon(tool) {
    const toolIcons = {
        'Maya': 'fa-cube',
        'Blender': 'fa-cube',
        'ZBrush': 'fa-cube',
        'Houdini': 'fa-wind',
        'Substance Painter': 'fa-palette',
        'Substance Designer': 'fa-palette',
        'Mari': 'fa-palette',
        'Arnold': 'fa-lightbulb',
        'V-Ray': 'fa-lightbulb',
        'Cycles': 'fa-lightbulb',
        'Mantra': 'fa-lightbulb',
        'After Effects': 'fa-film',
        'Nuke': 'fa-film',
        'Photoshop': 'fa-image',
        'Unreal Engine 5': 'fa-gamepad',
        'Unreal Engine': 'fa-gamepad',
        'Quixel Megascans': 'fa-mountain',
        'Quixel': 'fa-mountain',
        'Marvelous Designer': 'fa-tshirt',
        'Marmoset Toolbag': 'fa-cube',
        'Alias': 'fa-car',
        'VRED': 'fa-car'
    };
    
    return toolIcons[tool] || 'fa-tools';
}

// Initialize gallery lightbox
function initGalleryLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let currentImageIndex = 0;
    const galleryImages = [];
    
    if (!lightbox || galleryItems.length === 0) return;
    
    // Collect gallery images
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            galleryImages.push(img.src);
            
            item.addEventListener('click', () => {
                currentImageIndex = index;
                openLightbox(img.src);
            });
        }
    });
    
    function openLightbox(src) {
        lightboxImage.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImage.src = galleryImages[currentImageIndex];
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        lightboxImage.src = galleryImages[currentImageIndex];
    }
    
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);
    if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', loadProjectData);
