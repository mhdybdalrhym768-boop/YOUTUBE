document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. DATA AND DYNAMIC RENDERING
    // ==========================================
    
    const videos = [
        {
            title: "Building a Modern AI Dashboard with Vanilla JS",
            channel: "Frontend Mastery",
            views: "234K",
            time: "3 days ago",
            duration: "14:20",
            thumbnail: "https://picsum.photos/seed/ai/600/338",
            avatar: "https://ui-avatars.com/api/?name=FM&background=random"
        },
        {
            title: "Why Linux Developers Prefer Tiling Window Managers",
            channel: "Tech Insiders",
            views: "1.2M",
            time: "1 month ago",
            duration: "08:45",
            thumbnail: "https://picsum.photos/seed/linux/600/338",
            avatar: "https://ui-avatars.com/api/?name=TI&background=random"
        },
        {
            title: "React vs Vue in 2026 — Honest Comparison",
            channel: "Code Weekly",
            views: "89K",
            time: "5 hours ago",
            duration: "22:15",
            thumbnail: "https://picsum.photos/seed/react/600/338",
            avatar: "https://ui-avatars.com/api/?name=CW&background=random"
        },
        {
            title: "The Future of Quantum Computing Explained",
            channel: "Science Now",
            views: "3.4M",
            time: "1 year ago",
            duration: "18:30",
            thumbnail: "https://picsum.photos/seed/quantum/600/338",
            avatar: "https://ui-avatars.com/api/?name=SN&background=random"
        },
        {
            title: "Designing the Ultimate Setup for Productivity",
            channel: "Desk Tours",
            views: "450K",
            time: "2 weeks ago",
            duration: "12:05",
            thumbnail: "https://picsum.photos/seed/setup/600/338",
            avatar: "https://ui-avatars.com/api/?name=DT&background=random"
        },
        {
            title: "Understanding Next.js App Router in 10 Minutes",
            channel: "Dev Essentials",
            views: "120K",
            time: "1 day ago",
            duration: "10:10",
            thumbnail: "https://picsum.photos/seed/next/600/338",
            avatar: "https://ui-avatars.com/api/?name=DE&background=random"
        },
        {
            title: "How to Make Cinematic B-Roll like a Pro",
            channel: "Film Maker Pro",
            views: "870K",
            time: "6 months ago",
            duration: "15:42",
            thumbnail: "https://picsum.photos/seed/camera/600/338",
            avatar: "https://ui-avatars.com/api/?name=FP&background=random"
        },
        {
            title: "I Built a Game Engine from Scratch in C++",
            channel: "Game Dev Log",
            views: "2.1M",
            time: "8 months ago",
            duration: "45:00",
            thumbnail: "https://picsum.photos/seed/game/600/338",
            avatar: "https://ui-avatars.com/api/?name=GD&background=random"
        },
        {
            title: "Best Mechanical Keyboards under $100",
            channel: "Tech Review",
            views: "310K",
            time: "3 weeks ago",
            duration: "11:20",
            thumbnail: "https://picsum.photos/seed/keyboard/600/338",
            avatar: "https://ui-avatars.com/api/?name=TR&background=random"
        },
        {
            title: "Learning Python: A Complete Guide for Beginners",
            channel: "Code Academy",
            views: "5.5M",
            time: "2 years ago",
            duration: "2:30:15",
            thumbnail: "https://picsum.photos/seed/python/600/338",
            avatar: "https://ui-avatars.com/api/?name=CA&background=random"
        },
        {
            title: "Top 10 Open Source Projects You Should Contribute To",
            channel: "Open Source Life",
            views: "67K",
            time: "4 days ago",
            duration: "16:45",
            thumbnail: "https://picsum.photos/seed/opensource/600/338",
            avatar: "https://ui-avatars.com/api/?name=OS&background=random"
        },
        {
            title: "Mastering CSS Grid in 2026",
            channel: "Design Code",
            views: "432K",
            time: "1 month ago",
            duration: "19:50",
            thumbnail: "https://picsum.photos/seed/css/600/338",
            avatar: "https://ui-avatars.com/api/?name=DC&background=random"
        }
    ];

    const videoGrid = document.getElementById('video-grid');

    if (videoGrid) {
        videos.forEach(video => {
            const card = document.createElement('a');
            card.href = "#";
            card.className = "video-card";
            card.innerHTML = `
                <div class="video-card__thumbnail-container">
                    <img src="${video.thumbnail}" alt="${video.title}" class="video-card__thumbnail" loading="lazy">
                    <div class="video-card__duration">${video.duration}</div>
                </div>
                <div class="video-card__info">
                    <img src="${video.avatar}" alt="${video.channel}" class="video-card__avatar">
                    <div class="video-card__text">
                        <h3 class="video-card__title" title="${video.title}">${video.title}</h3>
                        <p class="video-card__channel">${video.channel}</p>
                        <p class="video-card__meta">${video.views} views • ${video.time}</p>
                    </div>
                </div>
            `;
            videoGrid.appendChild(card);
        });
    }

    // ==========================================
    // 2. SIDEBAR TOGGLE LOGIC
    // ==========================================
    
    const menuBtn = document.getElementById('menu-btn');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    function toggleSidebar() {
        const width = window.innerWidth;
        if (width > 1200) {
            // Desktop behavior
            document.body.classList.toggle('sidebar-closed');
        } else {
            // Mobile / Tablet behavior
            document.body.classList.toggle('sidebar-open');
        }
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            document.body.classList.remove('sidebar-open');
        });
    }

    // Handle window resize to reset classes if necessary
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1200) {
            document.body.classList.remove('sidebar-open');
        } else {
            document.body.classList.remove('sidebar-closed');
        }
    });

    // ==========================================
    // 3. CATEGORY BAR SCROLLING LOGIC
    // ==========================================
    
    const container = document.getElementById('categories-container');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');

    function updateScrollButtons() {
        if (!container) return;
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        
        if (container.scrollLeft <= 0) {
            scrollLeftBtn.style.display = 'none';
        } else {
            scrollLeftBtn.style.display = 'flex';
        }
        
        if (container.scrollLeft >= maxScrollLeft - 1) {
            scrollRightBtn.style.display = 'none';
        } else {
            scrollRightBtn.style.display = 'flex';
        }
    }

    if (container && scrollLeftBtn && scrollRightBtn) {
        // Initial check
        updateScrollButtons();
        
        // Setup Resize Observer to check if buttons are needed
        const resizeObserver = new ResizeObserver(() => {
            updateScrollButtons();
        });
        resizeObserver.observe(container);

        container.addEventListener('scroll', updateScrollButtons);

        scrollLeftBtn.addEventListener('click', () => {
            container.scrollBy({ left: -200, behavior: 'smooth' });
        });

        scrollRightBtn.addEventListener('click', () => {
            container.scrollBy({ left: 200, behavior: 'smooth' });
        });

        // Click to set active category
        const chips = container.querySelectorAll('.category-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                container.querySelector('.active')?.classList.remove('active');
                chip.classList.add('active');
            });
        });

        // Drag to scroll functionality
        let isDown = false;
        let startX;
        let scrollLeft;

        container.addEventListener('mousedown', (e) => {
            isDown = true;
            container.style.cursor = 'grabbing';
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        });
        
        container.addEventListener('mouseleave', () => {
            isDown = false;
            container.style.cursor = '';
        });
        
        container.addEventListener('mouseup', () => {
            isDown = false;
            container.style.cursor = '';
        });
        
        container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed
            container.scrollLeft = scrollLeft - walk;
        });
    }

    // ==========================================
    // 4. SEARCH FOCUS LOGIC
    // ==========================================
    
    const searchInput = document.getElementById('search-input');
    const searchWrapper = document.querySelector('.search-input-wrapper');

    if (searchInput && searchWrapper) {
        searchInput.addEventListener('focus', () => {
            searchWrapper.classList.add('focused');
        });
        
        searchInput.addEventListener('blur', () => {
            searchWrapper.classList.remove('focused');
        });
    }

    // ==========================================
    // 5. RIPPLE EFFECT
    // ==========================================
    
    document.querySelectorAll('.ripple').forEach(element => {
        element.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const circle = document.createElement('span');
            circle.classList.add('ripple-effect');
            
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${x - diameter / 2}px`;
            circle.style.top = `${y - diameter / 2}px`;
            
            this.appendChild(circle);
            
            setTimeout(() => {
                circle.remove();
            }, 600); // match animation duration
        });
    });
});
