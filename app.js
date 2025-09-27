// Enhanced Application Data with all requested features
const appData = {
  currentUser: {
    id: "user1",
    username: "creative_anna",
    fullName: "Anna Chen",
    profilePic: "https://i.pravatar.cc/150?img=5",
    badges: ["Digital Pioneer", "NFT Creator", "Top Collaborator", "AI Art Expert"],
    notifications: 15,
    currentWork: "AI-Human Portrait Fusion Series",
    status: "Open to Collaborations",
    location: "Neo Tokyo",
    joinDate: "2023-01-15",
    following: 234,
    followers: 1156,
    projects: 28,
    collaborations: 15,
    achievements: 12
  },

  liveStats: {
    activeCreatives: 52341,
    totalProjects: 1247,
    collaborations: 3456,
    remixes: 8932
  },

  feedPosts: [
    {
      id: 1,
      username: "cybernetic_anna",
      fullName: "Anna Chen",
      profilePic: "https://i.pravatar.cc/150?img=5",
      status: "Open to Freelance",
      media: "https://picsum.photos/600/400?random=101",
      caption: "New cyberpunk cityscape series - merging traditional painting with digital enhancement ⚡ Available for NFT collaborations and commission work #cyberpunk #digitalart #nft",
      tags: ["cyberpunk", "digitalart", "nft", "futureart"],
      contentType: "Digital Art",
      views: 3250,
      likes: 189,
      comments: 45,
      remixes: 23,
      collaborations: 5,
      badges: ["Digital Pioneer", "NFT Creator"],
      timestamp: "2025-09-26T15:30:00Z",
      liked: false,
      saved: false
    },
    {
      id: 2,
      username: "rhythmic_maya",
      fullName: "Maya Rodriguez", 
      profilePic: "https://i.pravatar.cc/150?img=8",
      status: "Collaborating",
      media: "https://picsum.photos/600/400?random=102",
      caption: "Contemporary dance meets electronic music in this immersive performance piece 💃✨ Looking for videographers to capture the full experience #dance #contemporary #electronic",
      tags: ["dance", "contemporary", "electronic", "performance", "collab"],
      contentType: "Performance Art",
      views: 4100,
      likes: 267,
      comments: 78,
      remixes: 45,
      collaborations: 12,
      badges: ["Movement Master", "Collaboration Queen"],
      timestamp: "2025-09-26T12:15:00Z",
      liked: true,
      saved: false
    },
    {
      id: 3,
      username: "sonic_architect",
      fullName: "David Kim",
      profilePic: "https://i.pravatar.cc/150?img=12",
      status: "Available",
      media: "https://picsum.photos/600/400?random=103",
      caption: "Latest album 'Neon Dreams' - 10 tracks of experimental electronic fusion 🎵 Studio sessions open for vocalists and live instrumentalists #music #electronic #experimental",
      tags: ["music", "electronic", "experimental", "studio", "collaboration"],
      contentType: "Music Production",
      views: 2890,
      likes: 156,
      comments: 34,
      remixes: 67,
      collaborations: 8,
      badges: ["Sound Innovator", "Producer Pro"],
      timestamp: "2025-09-26T09:45:00Z",
      liked: false,
      saved: true
    }
  ],

  ongoingCompetitions: [
    {
      id: 1,
      title: "Neural Art Revolution 2025",
      description: "Break the boundaries between human consciousness and artificial intelligence through groundbreaking digital art",
      thumbnail: "https://picsum.photos/500/300?random=201",
      deadline: "2025-11-15T23:59:59Z",
      participants: 1247,
      prize: "$50,000",
      tags: {
        skills: ["AI Art", "Neural Networks", "Digital Painting"],
        medium: "Digital Art",
        difficulty: "Expert"
      },
      aiRecommended: true,
      matchScore: 96,
      trending: true
    },
    {
      id: 2,
      title: "Quantum Dance Fusion Challenge",
      description: "Choreograph performances that visualize quantum mechanics concepts through movement and interactive technology",
      thumbnail: "https://picsum.photos/500/300?random=202",
      deadline: "2025-12-01T23:59:59Z",
      participants: 856,
      prize: "$25,000",
      tags: {
        skills: ["Contemporary Dance", "Quantum Physics", "Motion Capture"],
        medium: "Performance",
        difficulty: "Advanced"
      },
      aiRecommended: true,
      matchScore: 78,
      hot: true
    },
    {
      id: 3,
      title: "Biohacking Beats: DNA Music Creation",
      description: "Compose music using genetic sequences and biological rhythms as your creative foundation",
      thumbnail: "https://picsum.photos/500/300?random=203",
      deadline: "2025-10-20T23:59:59Z",
      participants: 634,
      prize: "$15,000 + Record Deal",
      tags: {
        skills: ["Music Production", "Bioinformatics", "Sound Design"],
        medium: "Music",
        difficulty: "Advanced"
      },
      aiRecommended: false,
      matchScore: 45,
      urgent: true
    }
  ],

  remixOpportunities: [
    {
      id: 1,
      title: "Neon City Symphony Base",
      creator: "sonic_architect",
      creatorProfile: "https://i.pravatar.cc/150?img=12",
      originalMedia: "https://picsum.photos/500/300?random=301",
      type: "Music",
      description: "Electronic symphony with 8 layered tracks available for visual artists to create synchronized art experiences",
      remixCount: 34,
      likes: 267,
      difficulty: "Intermediate",
      tags: ["electronic", "symphony", "cyberpunk", "ambient"],
      skillsNeeded: ["VJ Artists", "Motion Graphics", "3D Visualization"],
      compatibilityScore: 94,
      status: "Active"
    },
    {
      id: 2,
      title: "Quantum Movement Canvas", 
      creator: "rhythmic_maya",
      creatorProfile: "https://i.pravatar.cc/150?img=8",
      originalMedia: "https://picsum.photos/500/300?random=302",
      type: "Dance",
      description: "Contemporary dance sequence exploring particle physics through movement, open for musicians and visual artists",
      remixCount: 56,
      likes: 389,
      difficulty: "Advanced",
      tags: ["contemporary", "physics", "expression", "experimental"],
      skillsNeeded: ["Electronic Musicians", "Projection Artists", "Quantum Physicists"],
      compatibilityScore: 87,
      status: "Active"
    }
  ],

  pastHighlights: [
    {
      id: 1,
      title: "Consciousness Transfer: Digital Soul",
      creator: {
        username: "digital_shaman",
        profilePic: "https://i.pravatar.cc/150?img=40",
        badges: ["Grand Prize Winner", "Consciousness Pioneer"]
      },
      competition: "Mind-Machine Fusion 2024",
      year: "2024",
      mediaPreview: "https://picsum.photos/500/400?random=401",
      award: "Grand Prize Winner",
      prize: "$100,000",
      likes: 5670,
      remixes: 234,
      comments: 567
    },
    {
      id: 2,
      title: "Symbiotic Rhythms: Plant-Human Music",
      creator: {
        username: "bio_composer",
        profilePic: "https://i.pravatar.cc/150?img=45",
        badges: ["Innovation Award", "Bio-Art Pioneer"]
      },
      competition: "Bio-Art Revolution 2024",
      year: "2024", 
      mediaPreview: "https://picsum.photos/500/400?random=402",
      award: "Innovation Award",
      prize: "$75,000",
      likes: 4230,
      remixes: 189,
      comments: 345
    }
  ],

  exploreProjects: [
    {
      id: 1,
      title: "AI-Human Dance Performance",
      description: "Exploring the relationship between artificial intelligence and human movement",
      thumbnail: "https://picsum.photos/400/300?random=501",
      medium: "Performance",
      contributors: 8,
      tags: ["AI", "Dance", "Technology"],
      difficulty: "Advanced",
      likes: 156,
      comments: 45,
      saves: 89
    },
    {
      id: 2,
      title: "Virtual Reality Art Gallery",
      description: "Building an immersive VR space to showcase digital art",
      thumbnail: "https://picsum.photos/400/300?random=502",
      medium: "VR/Digital",
      contributors: 12,
      tags: ["VR", "Digital Art", "Gallery"],
      difficulty: "Expert",
      likes: 189,
      comments: 67,
      saves: 112
    },
    {
      id: 3,
      title: "Interactive Music Visualization",
      description: "Real-time audio reactive visuals that respond to live musical performances",
      thumbnail: "https://picsum.photos/400/300?random=503",
      medium: "Interactive",
      contributors: 6,
      tags: ["Music", "Visualization", "Real-time"],
      difficulty: "Advanced",
      likes: 145,
      comments: 38,
      saves: 78
    },
    {
      id: 4,
      title: "Biometric Sculpture Garden",
      description: "Sculptures that change form based on viewer's biometric data and emotional state",
      thumbnail: "https://picsum.photos/400/300?random=504",
      medium: "Sculpture",
      contributors: 9,
      tags: ["Biometrics", "Sculpture", "Interactive"],
      difficulty: "Expert",
      likes: 203,
      comments: 56,
      saves: 134
    }
  ],

  notifications: [
    {
      id: 1,
      type: "general",
      title: "🚀 New Feature: AI Collaboration Matching",
      message: "Discover perfect creative partners based on your skills and project history. Our advanced algorithm analyzes your portfolio, artistic style, and collaboration preferences to suggest ideal matches.",
      timestamp: "2025-09-27T00:30:00Z",
      read: false,
      priority: "high"
    },
    {
      id: 2,
      type: "general", 
      title: "📈 Weekly Platform Stats",
      message: "This week: 2.3K new artists joined, 567 competitions launched, 1.2K collaborations formed. Your AI art skills are trending 📊",
      timestamp: "2025-09-26T18:00:00Z",
      read: true,
      priority: "medium"
    },
    {
      id: 3,
      type: "connection",
      title: "🤝 Connection Request from rhythmic_maya",
      message: "Maya wants to collaborate on interdisciplinary performance projects combining dance and digital art. She specializes in technology-integrated performances and thinks your AI-human fusion art would be perfect for her upcoming 'Neural Pathways' project exploring consciousness through movement.",
      timestamp: "2025-09-26T22:15:00Z",
      read: false,
      userId: 2,
      priority: "high",
      userDetails: {
        name: "Maya Rodriguez",
        followers: 3240,
        projects: 18,
        specialization: "Tech-Dance Fusion"
      }
    },
    {
      id: 4,
      type: "connection",
      title: "🤝 Connection Request from Dr. Sarah Kim",
      message: "MIT researcher offering potential research fellowship ($120K stipend) for consciousness transfer through digital media project. Looking for artists who can bridge the gap between technology and human expression. Your portfolio perfectly matches our research goals.",
      timestamp: "2025-09-26T14:30:00Z",
      read: false,
      userId: 5,
      priority: "high",
      userDetails: {
        name: "Dr. Sarah Kim",
        institution: "MIT Media Lab",
        research: "AI Consciousness",
        fundingAvailable: "$120,000"
      }
    },
    {
      id: 5,
      type: "referral",
      title: "📤 Quantum Art Residency Program",
      message: "Exclusive 6-month residency in Tokyo with access to quantum computing labs, $75K stipend, and exhibition at National Museum. Applications close in 2 weeks. Perfect match for your neural art background.",
      timestamp: "2025-09-25T12:00:00Z",
      read: false,
      priority: "high",
      opportunityDetails: {
        location: "Tokyo, Japan",
        duration: "6 months",
        stipend: "$75,000",
        benefits: ["Quantum lab access", "Museum exhibition", "Mentorship"]
      }
    },
    {
      id: 6,
      type: "referral",
      title: "📤 MoMA 'Artificial Souls' Exhibition", 
      message: "Museum of Modern Art seeking centerpiece installation for major 2026 exhibition. $150K commission, 500K+ expected visitors. Curators specifically interested in consciousness-AI intersection work.",
      timestamp: "2025-09-25T09:15:00Z",
      read: true,
      priority: "high",
      opportunityDetails: {
        venue: "Museum of Modern Art, NYC",
        commission: "$150,000",
        exhibition: "Artificial Souls: Art in the Age of AI",
        expectedVisitors: "500,000+"
      }
    },
    {
      id: 7,
      type: "referral",
      title: "📤 Jessica Park shared 'Seoul Digital Art Festival'",
      message: "Incredible opportunity for interactive installation artists! Main exhibition space available, $40K budget, international exposure. Jessica thinks your cyberpunk aesthetic would be perfect for their 'Future Visions' theme.",
      timestamp: "2025-09-24T16:45:00Z",
      read: false,
      priority: "medium",
      opportunityDetails: {
        event: "Seoul Digital Art Festival",
        budget: "$40,000",
        theme: "Future Visions",
        deadline: "2025-11-01"
      }
    }
  ]
};

// Global state
let currentPage = 'home';
let countdownTimers = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners(); 
  startCountdownTimers();
  createParticleEffect();
  startStatCounters();
  initTypewriter();
});

function initializeApp() {
  initializeHomePage();
  initializeSpotlightPage();
  initializeExplorePage();
  initializeProfilePage();
  initializeNotificationsPage();
  updateNotificationBadge();
}

function setupEventListeners() {
  // Navigation buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const page = e.target.dataset.page;
      navigateToPage(page);
    });
  });

  // View toggle buttons
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const view = e.target.dataset.view;
      toggleView(view);
    });
  });

  // Tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.target.dataset.tab;
      switchTab(tab, btn.closest('.notifications-layout, .highlights-section'));
    });
  });

  // Filter listeners
  setupFilterListeners();
  setupModalListeners();
}

// HOME PAGE FUNCTIONS
function initializeHomePage() {
  renderHomeFeed();
  renderTrendingEvents();
  renderAIRecommendations();
  setupHomeFilters();
}

function renderHomeFeed() {
  const container = document.getElementById('homeFeedContainer');
  if (!container) return;
  
  container.innerHTML = '';

  appData.feedPosts.forEach(post => {
    const postElement = createFeedPostElement(post);
    container.appendChild(postElement);
  });
}

function createFeedPostElement(post) {
  const postDiv = document.createElement('div');
  postDiv.className = 'feed-post';
  
  const statusClass = post.status.toLowerCase().replace(/\s+/g, '-');
  const badges = post.badges.map(badge => `<span class="badge">${badge}</span>`).join('');
  
  postDiv.innerHTML = `
    <div class="post-header">
      <img src="${post.profilePic}" alt="${post.username}" class="post-avatar">
      <div class="post-user-info">
        <h4>@${post.username}</h4>
        <div class="post-status">
          ${post.fullName}
          <span class="status-badge status-${statusClass}">${post.status}</span>
        </div>
      </div>
      <div class="post-badges">${badges}</div>
    </div>
    
    <img src="${post.media}" alt="${post.caption}" class="post-media" onclick="openMediaModal('${post.media}', '${post.caption}')">
    
    <p class="post-caption">${post.caption}</p>
    
    <div class="post-tags">
      ${post.tags.map(tag => `<span class="tag" onclick="filterByTag('${tag}')">#${tag}</span>`).join('')}
    </div>
    
    <div class="post-meta">
      <span>${post.views.toLocaleString()} views • ${post.contentType}</span>
      <span>${formatRelativeTime(post.timestamp)}</span>
    </div>
    
    <div class="post-actions">
      <button class="action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
        ❤️ ${post.likes}
      </button>
      <button class="action-btn" onclick="openComments(${post.id})">
        💬 ${post.comments}
      </button>
      <button class="action-btn" onclick="createRemix(${post.id})">
        🔄 ${post.remixes} Remix
      </button>
      <button class="action-btn" onclick="collaborate(${post.id})">
        🤝 ${post.collaborations} Collab
      </button>
      <button class="action-btn ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})">
        💾 Save
      </button>
    </div>
  `;
  
  return postDiv;
}

function renderTrendingEvents() {
  const container = document.getElementById('trendingEvents');
  if (!container) return;
  
  const events = [
    { title: "Neural Art Revolution", deadline: "2025-11-15", participants: 1247, prize: "$50K", urgent: false },
    { title: "Quantum Dance Fusion", deadline: "2025-12-01", participants: 856, prize: "$25K", hot: true },
    { title: "Biohacking Beats", deadline: "2025-10-20", participants: 634, prize: "$15K", urgent: true },
    { title: "Metaverse Madness", deadline: "2025-12-15", participants: 423, prize: "$30K", trending: true }
  ];

  container.innerHTML = events.map(event => {
    const daysLeft = Math.ceil((new Date(event.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    const statusEmoji = event.urgent ? '🔥' : event.hot ? '⚡' : event.trending ? '📈' : '🏆';
    
    return `
      <div class="trending-event" onclick="navigateToPage('spotlight')">
        <div class="event-title">${statusEmoji} ${event.title}</div>
        <div class="event-meta">
          <span>${event.participants} participants</span>
          <span class="countdown-timer">${daysLeft} days left</span>
        </div>
        <div style="font-size: var(--font-size-xs); color: var(--cyber-green); margin-top: var(--space-4); font-weight: bold;">
          ${event.prize} Prize Pool
        </div>
      </div>
    `;
  }).join('');
}

function renderAIRecommendations() {
  const container = document.getElementById('aiRecommendations');
  if (!container) return;
  
  const recommendations = [
    { title: "Consciousness Transfer Project", match: 96, description: "Perfect match for your AI-human work" },
    { title: "Neural Network Visualization", match: 89, description: "Your digital art skills needed" },
    { title: "Quantum Art Installation", match: 82, description: "Interdisciplinary opportunity" },
    { title: "Cyberpunk NFT Collection", match: 94, description: "Ideal for your aesthetic" }
  ];

  container.innerHTML = recommendations.map(rec => `
    <div class="ai-recommendation">
      <div class="ai-badge">AI</div>
      <div class="recommendation-title">${rec.title}</div>
      <div class="match-score">${rec.match}% Match</div>
      <p style="font-size: var(--font-size-xs); color: var(--color-gray-300); margin-top: var(--space-4);">
        ${rec.description}
      </p>
    </div>
  `).join('');
}

// SPOTLIGHT PAGE FUNCTIONS
function initializeSpotlightPage() {
  renderOngoingCompetitions();
  renderRemixOpportunities();
  renderPastHighlights();
}

function renderOngoingCompetitions() {
  const container = document.getElementById('competitionsContainer');
  if (!container) return;
  
  container.innerHTML = appData.ongoingCompetitions.map(competition => {
    const daysLeft = Math.ceil((new Date(competition.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    
    return `
      <div class="competition-card ${competition.aiRecommended ? 'ai-recommended' : ''}">
        ${competition.aiRecommended ? `<div class="ai-match-score">${competition.matchScore}% Match</div>` : ''}
        <img src="${competition.thumbnail}" alt="${competition.title}" class="competition-thumbnail">
        
        <div class="competition-content">
          <h3 class="competition-title">${competition.title}</h3>
          <p class="competition-description">${competition.description}</p>
          
          <div class="competition-meta">
            <div class="meta-item">
              <div class="meta-label">Deadline</div>
              <div class="meta-value countdown-display" data-deadline="${competition.deadline}">
                ${daysLeft} days left
              </div>
            </div>
            <div class="meta-item">
              <div class="meta-label">Prize Pool</div>
              <div class="meta-value prize-amount">${competition.prize}</div>
            </div>
            <div class="meta-item">
              <div class="meta-label">Participants</div>
              <div class="meta-value">${competition.participants.toLocaleString()}</div>
            </div>
            <div class="meta-item">
              <div class="meta-label">Difficulty</div>
              <div class="meta-value">${competition.tags.difficulty}</div>
            </div>
          </div>
          
          <div class="skill-tags">
            ${competition.tags.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
          
          <div class="competition-actions">
            <button class="btn btn--primary cyber-btn" onclick="joinCompetition(${competition.id})">
              Join Competition
            </button>
            <button class="btn btn--outline" onclick="viewCompetitionDetails(${competition.id})">
              Learn More
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderRemixOpportunities() {
  const container = document.getElementById('collaborationsContainer');
  if (!container) return;
  
  container.innerHTML = appData.remixOpportunities.map(remix => `
    <div class="collaboration-card">
      <div class="collab-header">
        <img src="${remix.originalMedia}" alt="${remix.title}" class="collab-media">
        <div class="collab-info">
          <h3 class="collab-title">${remix.title}</h3>
          <p class="collab-description">${remix.description}</p>
          <div style="display: flex; align-items: center; gap: var(--space-12); margin-top: var(--space-8);">
            <img src="${remix.creatorProfile}" style="width: 24px; height: 24px; border-radius: 50%;" alt="Creator">
            <span style="color: var(--color-gray-300); font-size: var(--font-size-sm);">by @${remix.creator}</span>
            <span class="skill-tag">${remix.status}</span>
          </div>
        </div>
      </div>
      
      <div class="skill-tags">
        ${remix.tags.map(tag => `<span class="skill-tag">${tag}</span>`).join('')}
        <span class="skill-tag">${remix.difficulty}</span>
      </div>
      
      <div style="background: rgba(0, 255, 148, 0.1); border: 1px solid rgba(0, 255, 148, 0.3); border-radius: var(--radius-base); padding: var(--space-12); margin: var(--space-16) 0;">
        <div style="color: var(--cyber-green); font-weight: var(--font-weight-bold); font-size: var(--font-size-lg);">
          ${remix.compatibilityScore}% Compatibility
        </div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-sm);">
          Skills needed: ${remix.skillsNeeded.join(', ')}
        </div>
      </div>
      
      <div class="post-actions">
        <button class="action-btn cyber-btn" onclick="startRemix(${remix.id})">
          🔄 Start Remix
        </button>
        <button class="action-btn" onclick="saveRemix(${remix.id})">
          💾 Save
        </button>
        <button class="action-btn" onclick="likeRemix(${remix.id})">
          ❤️ ${remix.likes}
        </button>
        <button class="action-btn" onclick="viewOriginal(${remix.id})">
          👁️ View Original
        </button>
      </div>
    </div>
  `).join('');
}

function renderPastHighlights() {
  const container = document.getElementById('highlightsContent');
  if (!container) return;
  
  container.innerHTML = `
    <div class="tab-content active" data-tab="winners">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: var(--space-24);">
        ${appData.pastHighlights.map(highlight => `
          <div class="highlight-card" style="background: var(--glass-bg); backdrop-filter: blur(15px); border: 1px solid var(--glass-border); border-radius: var(--radius-lg); overflow: hidden; transition: all 0.3s ease;">
            <img src="${highlight.mediaPreview}" alt="${highlight.title}" style="width: 100%; height: 200px; object-fit: cover;">
            <div style="padding: var(--space-20);">
              <h4 style="color: var(--color-gray-200); margin-bottom: var(--space-8); font-size: var(--font-size-lg);">${highlight.title}</h4>
              <div style="color: var(--neon-purple); margin-bottom: var(--space-4); font-size: var(--font-size-sm);">by @${highlight.creator.username}</div>
              <div style="color: var(--color-gray-300); font-size: var(--font-size-sm); margin-bottom: var(--space-8);">
                ${highlight.competition} • ${highlight.year}
              </div>
              <div style="background: rgba(0, 255, 148, 0.2); color: var(--cyber-green); padding: var(--space-6) var(--space-12); border-radius: var(--radius-full); display: inline-block; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold); margin-bottom: var(--space-12);">
                ${highlight.award} - ${highlight.prize}
              </div>
              <div style="display: flex; gap: var(--space-16); font-size: var(--font-size-sm); color: var(--color-gray-300);">
                <span>❤️ ${highlight.likes.toLocaleString()}</span>
                <span>🔄 ${highlight.remixes}</span>
                <span>💬 ${highlight.comments}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    
    <div class="tab-content" data-tab="trending">
      <div style="text-align: center; padding: var(--space-32); color: var(--color-gray-300);">
        <h3>🔥 Currently Trending</h3>
        <p>Real-time trending competitions and collaborations will appear here...</p>
      </div>
    </div>
    
    <div class="tab-content" data-tab="legendary">
      <div style="text-align: center; padding: var(--space-32); color: var(--color-gray-300);">
        <h3>👑 Legendary Creations</h3>
        <p>Hall of fame for the most innovative and groundbreaking projects...</p>
      </div>
    </div>
  `;
}

// EXPLORE PAGE FUNCTIONS
function initializeExplorePage() {
  renderExploreProjects();
  renderEpicProjects();
  renderExploreTrendingCreators();
}

function renderExploreProjects() {
  const container = document.getElementById('exploreProjectsGrid');
  if (!container) return;
  
  container.innerHTML = appData.exploreProjects.map(project => `
    <div class="project-card">
      <div class="project-header">
        <img src="${project.thumbnail}" alt="${project.title}" class="project-thumbnail">
        <div class="project-info">
          <h4 class="project-title">${project.title}</h4>
          <p class="project-description">${project.description}</p>
          <div class="project-meta">
            <span class="skill-tag">${project.medium}</span>
            <span style="color: var(--color-gray-300);">${project.contributors} contributors</span>
            <span class="skill-tag">${project.difficulty}</span>
          </div>
        </div>
      </div>
      
      <div class="skill-tags">
        ${project.tags.map(tag => `<span class="skill-tag">${tag}</span>`).join('')}
      </div>
      
      <div class="post-actions">
        <button class="action-btn cyber-btn" onclick="joinProject(${project.id})">Join Project</button>
        <button class="action-btn" onclick="remixProject(${project.id})">🔄 ${project.likes}</button>
        <button class="action-btn" onclick="commentOnProject(${project.id})">💬 ${project.comments}</button>
        <button class="action-btn" onclick="saveProject(${project.id})">💾 ${project.saves}</button>
      </div>
    </div>
  `).join('');
}

function renderEpicProjects() {
  const container = document.getElementById('epicProjects');
  if (!container) return;
  
  const epicProjects = [
    { title: "🛸 Alien Contact Art", status: "Recruiting", participants: 23 },
    { title: "🌌 Dimensional Gallery", status: "Theoretical", participants: 156 },
    { title: "🧠 Telepathic Creation", status: "Research", participants: 87 },
    { title: "🚀 Zero-G Art Studio", status: "Planning", participants: 45 }
  ];
  
  container.innerHTML = epicProjects.map(project => `
    <div class="trending-event" style="border-left: 4px solid var(--cyber-green);">
      <div class="event-title">${project.title}</div>
      <div class="event-meta">
        <span style="color: var(--neon-purple);">${project.status}</span>
        <span style="color: var(--color-gray-300);">${project.participants} joined</span>
      </div>
    </div>
  `).join('');
}

function renderExploreTrendingCreators() {
  const container = document.getElementById('exploreTrendingCreators');
  if (!container) return;
  
  const creators = [
    { name: "River Chen", username: "digital_shaman", field: "Consciousness Art", followers: "15.2K", img: 15 },
    { name: "Dr. Maya Patel", username: "bio_composer", field: "Bio-Art", followers: "12.8K", img: 22 },
    { name: "Alex Quantum", username: "spacetime_dancer", field: "Physics Dance", followers: "9.4K", img: 30 },
    { name: "Neon Architect", username: "light_sculptor", field: "Light Art", followers: "18.9K", img: 35 }
  ];
  
  container.innerHTML = creators.map(creator => `
    <div style="display: flex; align-items: center; gap: var(--space-12); padding: var(--space-8); border-radius: var(--radius-base); transition: all 0.3s ease; cursor: pointer;" 
         onmouseover="this.style.background='rgba(189, 0, 255, 0.1)'" 
         onmouseout="this.style.background='transparent'">
      <img src="https://i.pravatar.cc/150?img=${creator.img}" alt="${creator.name}" style="width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--neon-purple);">
      <div style="flex: 1;">
        <div style="color: var(--color-gray-200); font-weight: var(--font-weight-medium); font-size: var(--font-size-sm);">${creator.name}</div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-xs);">${creator.field} • ${creator.followers}</div>
      </div>
    </div>
  `).join('');
}

// PROFILE PAGE FUNCTIONS  
function initializeProfilePage() {
  renderProfileHeader();
  renderCurrentWork();
  renderStatsCards();
  renderBadgesContainer();
  renderSkillsContainer();
  renderActivityFeed();
  renderPortfolioGrid();
}

function renderProfileHeader() {
  const container = document.getElementById('profileHeader');
  if (!container) return;
  
  const user = appData.currentUser;
  
  container.innerHTML = `
    <div class="profile-content">
      <img src="${user.profilePic}" alt="${user.username}" class="profile-avatar">
      <h2 class="profile-name">@${user.username}</h2>
      <div style="font-size: var(--font-size-lg); color: var(--color-gray-300); margin-bottom: var(--space-8);">
        ${user.fullName}
      </div>
      <span class="profile-status">${user.status}</span>
      
      <div class="profile-stats">
        <div class="stat-item">
          <div class="stat-number">${user.followers.toLocaleString()}</div>
          <div class="stat-label">Followers</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${user.following}</div>
          <div class="stat-label">Following</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${user.projects}</div>
          <div class="stat-label">Projects</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${user.collaborations}</div>
          <div class="stat-label">Collaborations</div>
        </div>
      </div>
      
      <div style="margin: var(--space-16) 0; display: flex; flex-wrap: wrap; gap: var(--space-8); justify-content: center;">
        ${user.badges.map(badge => `<span class="badge">${badge}</span>`).join('')}
      </div>
      
      <div style="color: var(--color-gray-300); margin-bottom: var(--space-16); line-height: 1.6;">
        📍 ${user.location} • 🎨 ${user.currentWork}<br>
        📅 Member since ${formatDate(user.joinDate)}
      </div>
      
      <div class="profile-actions">
        <button class="btn btn--primary cyber-btn" onclick="editProfile()">Edit Profile</button>
        <button class="btn btn--outline" onclick="shareProfile()">Share Profile</button>
        <button class="btn btn--outline" onclick="exportPortfolio()">Export Portfolio</button>
      </div>
    </div>
  `;
}

function renderCurrentWork() {
  const container = document.getElementById('currentWork');
  if (!container) return;
  
  container.innerHTML = `
    <div style="background: rgba(189, 0, 255, 0.1); border: 1px solid var(--neon-purple); border-radius: var(--radius-base); padding: var(--space-16);">
      <h4 style="color: var(--neon-purple); margin-bottom: var(--space-8);">${appData.currentUser.currentWork}</h4>
      <p style="color: var(--color-gray-300); margin-bottom: var(--space-12); font-size: var(--font-size-sm);">
        Revolutionary series exploring the boundary between human creativity and AI generation through portrait art. Each piece represents a unique dialogue between artist and algorithm.
      </p>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-12);">
        <span style="color: var(--color-gray-300); font-size: var(--font-size-sm);">Progress: 78% Complete</span>
        <span style="color: var(--cyber-green); font-size: var(--font-size-sm); font-weight: bold;">5 Collaborators</span>
      </div>
      <div style="width: 100%; height: 8px; background: rgba(255, 255, 255, 0.1); border-radius: var(--radius-full); overflow: hidden;">
        <div style="width: 78%; height: 100%; background: linear-gradient(90deg, var(--neon-purple), var(--cyber-green)); border-radius: var(--radius-full);"></div>
      </div>
    </div>
  `;
}

function renderStatsCards() {
  const container = document.getElementById('statsCards');
  if (!container) return;
  
  const stats = [
    { label: "Profile Views", value: "3.2K", icon: "👁️", color: "var(--neon-purple)" },
    { label: "Collaboration Rate", value: "94%", icon: "🤝", color: "var(--cyber-green)" },
    { label: "Project Success", value: "96%", icon: "🎯", color: "var(--neon-pink)" },
    { label: "Community Rating", value: "4.9★", icon: "⭐", color: "var(--cyber-orange)" }
  ];
  
  container.innerHTML = stats.map(stat => `
    <div style="background: rgba(255, 255, 255, 0.05); border: 1px solid var(--glass-border); border-radius: var(--radius-base); padding: var(--space-16); text-align: center;">
      <div style="font-size: var(--font-size-2xl); margin-bottom: var(--space-4);">${stat.icon}</div>
      <div style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: ${stat.color}; margin-bottom: var(--space-4);">${stat.value}</div>
      <div style="color: var(--color-gray-300); font-size: var(--font-size-sm);">${stat.label}</div>
    </div>
  `).join('');
}

function renderBadgesContainer() {
  const container = document.getElementById('badgesContainer');
  if (!container) return;
  
  const achievements = [
    { name: "Neural Art Pioneer Award", date: "Sep 2025", icon: "🏆", rarity: "legendary" },
    { name: "Top 10 Rising AI Artists", date: "Aug 2025", icon: "⭐", rarity: "epic" },
    { name: "Quantum Consciousness Exhibition", date: "Jul 2025", icon: "🎨", rarity: "rare" },
    { name: "AI-Human Collaboration Master", date: "Jun 2025", icon: "🤖", rarity: "epic" },
    { name: "Community Choice Award", date: "May 2025", icon: "🎉", rarity: "rare" },
    { name: "Innovation Breakthrough", date: "Apr 2025", icon: "💡", rarity: "legendary" }
  ];
  
  container.innerHTML = achievements.map(achievement => `
    <div style="background: rgba(255, 255, 255, 0.05); border: 1px solid var(--glass-border); border-radius: var(--radius-base); padding: var(--space-12); display: flex; align-items: center; gap: var(--space-12);">
      <div style="font-size: var(--font-size-2xl);">${achievement.icon}</div>
      <div style="flex: 1;">
        <div style="color: var(--color-gray-200); font-weight: var(--font-weight-medium); font-size: var(--font-size-sm);">${achievement.name}</div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-xs);">${achievement.date}</div>
      </div>
      <div style="padding: var(--space-4) var(--space-8); border-radius: var(--radius-sm); font-size: var(--font-size-xs); font-weight: bold; ${achievement.rarity === 'legendary' ? 'background: linear-gradient(45deg, var(--neon-purple), var(--neon-pink)); color: white;' : achievement.rarity === 'epic' ? 'background: rgba(0, 255, 148, 0.2); color: var(--cyber-green);' : 'background: rgba(255, 255, 255, 0.1); color: var(--color-gray-300);'}">${achievement.rarity.toUpperCase()}</div>
    </div>
  `).join('');
}

function renderSkillsContainer() {
  const container = document.getElementById('skillsContainer');
  if (!container) return;
  
  const skills = [
    { name: "AI Art Generation", endorsements: 34, level: "Expert", trending: true },
    { name: "Digital Painting", endorsements: 28, level: "Expert", trending: false },
    { name: "Neural Networks", endorsements: 19, level: "Advanced", trending: true },
    { name: "Concept Art", endorsements: 24, level: "Advanced", trending: false },
    { name: "NFT Creation", endorsements: 15, level: "Intermediate", trending: true },
    { name: "3D Modeling", endorsements: 12, level: "Intermediate", trending: false }
  ];
  
  container.innerHTML = skills.map(skill => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-12); background: rgba(255, 255, 255, 0.05); border-radius: var(--radius-base); ${skill.trending ? 'border: 1px solid var(--cyber-green);' : 'border: 1px solid var(--glass-border);'}">
      <div>
        <div style="color: var(--color-gray-200); font-weight: var(--font-weight-medium); display: flex; align-items: center; gap: var(--space-8);">
          ${skill.name}
          ${skill.trending ? '<span style="color: var(--cyber-green); font-size: var(--font-size-xs);">🔥</span>' : ''}
        </div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-sm);">${skill.endorsements} endorsements</div>
      </div>
      <div style="padding: var(--space-4) var(--space-12); border-radius: var(--radius-full); font-size: var(--font-size-xs); font-weight: bold; ${skill.level === 'Expert' ? 'background: rgba(0, 255, 148, 0.2); color: var(--cyber-green);' : skill.level === 'Advanced' ? 'background: rgba(189, 0, 255, 0.2); color: var(--neon-purple);' : 'background: rgba(255, 255, 255, 0.1); color: var(--color-gray-300);'}">${skill.level}</div>
    </div>
  `).join('');
}

function renderActivityFeed() {
  const container = document.getElementById('activityFeed');
  if (!container) return;
  
  const activities = [
    { action: "Joined", target: "Neural Art Revolution 2025", time: "2 hours ago", icon: "🏆" },
    { action: "Liked", target: "Quantum Dance Visualization", time: "5 hours ago", icon: "❤️" },
    { action: "Commented on", target: "Bio-Music Collaboration", time: "1 day ago", icon: "💬" },
    { action: "Shared", target: "AI Consciousness Exhibition", time: "2 days ago", icon: "📤" },
    { action: "Started following", target: "@rhythmic_maya", time: "3 days ago", icon: "👤" },
    { action: "Remixed", target: "Neon City Symphony", time: "1 week ago", icon: "🔄" }
  ];
  
  container.innerHTML = activities.map(activity => `
    <div style="display: flex; gap: var(--space-12); padding: var(--space-8); border-radius: var(--radius-base); transition: all 0.3s ease;" 
         onmouseover="this.style.background='rgba(255, 255, 255, 0.05)'" 
         onmouseout="this.style.background='transparent'">
      <div style="font-size: var(--font-size-lg);">${activity.icon}</div>
      <div style="flex: 1;">
        <div style="color: var(--color-gray-200); font-size: var(--font-size-sm);">
          ${activity.action} <span style="color: var(--neon-purple); font-weight: bold;">${activity.target}</span>
        </div>
        <div style="color: var(--color-gray-400); font-size: var(--font-size-xs);">${activity.time}</div>
      </div>
    </div>
  `).join('');
}

function renderPortfolioGrid() {
  const container = document.getElementById('portfolioGrid');
  if (!container) return;
  
  container.innerHTML = '';
  
  for (let i = 0; i < 12; i++) {
    const portfolioItem = document.createElement('div');
    portfolioItem.style.cssText = `
      aspect-ratio: 1; 
      background: url('https://picsum.photos/300/300?random=${600 + i}') center/cover; 
      border-radius: var(--radius-base); 
      border: 1px solid var(--glass-border); 
      cursor: pointer; 
      transition: all 0.3s ease;
    `;
    portfolioItem.onmouseover = () => {
      portfolioItem.style.transform = 'scale(1.05)';
      portfolioItem.style.boxShadow = '0 0 20px rgba(189, 0, 255, 0.3)';
    };
    portfolioItem.onmouseout = () => {
      portfolioItem.style.transform = 'scale(1)';
      portfolioItem.style.boxShadow = 'none';
    };
    portfolioItem.onclick = () => openMediaModal(`https://picsum.photos/800/800?random=${600 + i}`, `Portfolio Item ${i + 1}`);
    container.appendChild(portfolioItem);
  }
}

// NOTIFICATIONS PAGE FUNCTIONS
function initializeNotificationsPage() {
  renderNotifications();
}

function renderNotifications() {
  const generalContainer = document.getElementById('generalNotifications');
  const connectionContainer = document.getElementById('connectionNotifications');
  const referralContainer = document.getElementById('referralNotifications');

  if (generalContainer) {
    const generalNotifs = appData.notifications.filter(n => n.type === 'general');
    generalContainer.innerHTML = generalNotifs.map(notification => createNotificationHTML(notification)).join('');
  }

  if (connectionContainer) {
    const connectionNotifs = appData.notifications.filter(n => n.type === 'connection');
    connectionContainer.innerHTML = connectionNotifs.map(notification => createNotificationHTML(notification)).join('');
  }

  if (referralContainer) {
    const referralNotifs = appData.notifications.filter(n => n.type === 'referral');
    referralContainer.innerHTML = referralNotifs.map(notification => createNotificationHTML(notification)).join('');
  }
}

function createNotificationHTML(notification) {
  const isUnread = !notification.read;
  
  let actionsHTML = '';
  if (notification.type === 'connection') {
    actionsHTML = `
      <div class="notification-actions">
        <button class="btn btn--primary btn--sm cyber-btn" onclick="acceptConnection(${notification.userId || notification.id})">Accept</button>
        <button class="btn btn--outline btn--sm" onclick="declineConnection(${notification.userId || notification.id})">Decline</button>
        <button class="btn btn--outline btn--sm" onclick="viewProfile(${notification.userId || notification.id})">View Profile</button>
      </div>
    `;
  } else if (notification.type === 'referral') {
    actionsHTML = `
      <div class="notification-actions">
        <button class="btn btn--primary btn--sm cyber-btn" onclick="viewOpportunity(${notification.id})">View Opportunity</button>
        <button class="btn btn--outline btn--sm" onclick="markAsRead(${notification.id})">Mark as Read</button>
      </div>
    `;
  } else {
    actionsHTML = `
      <div class="notification-actions">
        <button class="btn btn--outline btn--sm" onclick="markAsRead(${notification.id})">Mark as Read</button>
      </div>
    `;
  }

  let detailsHTML = '';
  if (notification.userDetails) {
    detailsHTML = `
      <div style="background: rgba(255, 255, 255, 0.05); border-radius: var(--radius-base); padding: var(--space-12); margin: var(--space-12) 0;">
        <div style="color: var(--neon-purple); font-weight: bold; margin-bottom: var(--space-4);">${notification.userDetails.name}</div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-sm);">
          ${notification.userDetails.institution || notification.userDetails.specialization || 'Creative Professional'} • 
          ${notification.userDetails.followers || 'N/A'} followers • 
          ${notification.userDetails.projects || 'N/A'} projects
        </div>
        ${notification.userDetails.fundingAvailable ? `<div style="color: var(--cyber-green); font-weight: bold; margin-top: var(--space-4);">💰 ${notification.userDetails.fundingAvailable} available</div>` : ''}
      </div>
    `;
  }

  if (notification.opportunityDetails) {
    detailsHTML = `
      <div style="background: rgba(0, 255, 148, 0.1); border: 1px solid rgba(0, 255, 148, 0.3); border-radius: var(--radius-base); padding: var(--space-12); margin: var(--space-12) 0;">
        <div style="color: var(--cyber-green); font-weight: bold; margin-bottom: var(--space-8);">
          ${notification.opportunityDetails.venue || notification.opportunityDetails.event || notification.opportunityDetails.location || 'Exciting Opportunity'}
        </div>
        <div style="color: var(--color-gray-300); font-size: var(--font-size-sm); line-height: 1.5;">
          ${notification.opportunityDetails.commission || notification.opportunityDetails.stipend || notification.opportunityDetails.budget || 'Compensation available'} • 
          ${notification.opportunityDetails.duration || notification.opportunityDetails.deadline || 'Limited time'}<br>
          ${notification.opportunityDetails.expectedVisitors || notification.opportunityDetails.theme || notification.opportunityDetails.benefits?.join(', ') || 'Premium opportunity'}
        </div>
      </div>
    `;
  }
  
  return `
    <div class="notification-item ${isUnread ? 'unread' : ''}">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-8);">
        <div class="notification-title">${notification.title}</div>
        <div class="notification-time">${formatRelativeTime(notification.timestamp)}</div>
      </div>
      <div class="notification-message">${notification.message}</div>
      ${detailsHTML}
      ${actionsHTML}
    </div>
  `;
}

// UTILITY FUNCTIONS
function navigateToPage(pageId) {
  currentPage = pageId;
  
  // Update navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');

  // Show/hide pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  const targetPage = document.querySelector(`.${pageId}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Show success toast
  showToast(`Navigated to ${pageId.charAt(0).toUpperCase() + pageId.slice(1)} page! 🚀`, 'success');
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

function formatRelativeTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}

function switchTab(tabId, container) {
  if (!container) return;
  
  // Update tab buttons
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  container.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

  // Update tab content
  container.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  const targetContent = container.querySelector(`.tab-content[data-tab="${tabId}"]`);
  if (targetContent) {
    targetContent.classList.add('active');
  }
}

function startCountdownTimers() {
  setInterval(() => {
    document.querySelectorAll('.countdown-display').forEach(timer => {
      const deadline = timer.dataset.deadline;
      if (deadline) {
        const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
        timer.textContent = daysLeft > 0 ? `${daysLeft} days left` : 'Ended';
        
        if (daysLeft <= 7) {
          timer.style.color = 'var(--neon-pink)';
          timer.style.animation = 'pulse 1s infinite';
        }
      }
    });
  }, 60000); // Update every minute
}

function createParticleEffect() {
  const particleBackground = document.getElementById('particleBackground');
  if (particleBackground) {
    // Add floating particles
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: ${['var(--neon-purple)', 'var(--neon-pink)', 'var(--cyber-green)', 'var(--neon-blue)'][Math.floor(Math.random() * 4)]};
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: particleFloat ${3 + Math.random() * 6}s ease-in-out infinite alternate;
        opacity: ${0.3 + Math.random() * 0.4};
        box-shadow: 0 0 10px currentColor;
      `;
      particleBackground.appendChild(particle);
    }
  }
}

function startStatCounters() {
  setTimeout(() => {
    document.querySelectorAll('.stat-number').forEach(counter => {
      const target = parseInt(counter.dataset.target);
      if (target) {
        animateCounter(counter, 0, target, 2000);
      }
    });
  }, 500);
}

function animateCounter(element, start, end, duration) {
  const range = end - start;
  const stepTime = Math.abs(Math.floor(duration / range));
  let current = start;
  const timer = setInterval(() => {
    current += Math.ceil(range / 100);
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = current.toLocaleString();
  }, stepTime);
}

function initTypewriter() {
  setTimeout(() => {
    const typewriter = document.querySelector('.typewriter');
    if (typewriter) {
      const text = typewriter.dataset.text;
      typewriter.textContent = '';
      let i = 0;
      const timer = setInterval(() => {
        typewriter.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
          clearInterval(timer);
          // Add blinking cursor effect
          setTimeout(() => {
            typewriter.style.borderRight = '3px solid var(--neon-purple)';
            typewriter.style.animation = 'blink 0.75s step-end infinite';
          }, 500);
        }
      }, 100);
    }
  }, 1000);
}

function setupFilterListeners() {
  const applyFilters = document.getElementById('applyFilters');
  const resetFilters = document.getElementById('resetHomeFilters');
  
  if (applyFilters) {
    applyFilters.addEventListener('click', () => {
      showToast('Filters applied successfully! 🎯', 'success');
      renderHomeFeed();
    });
  }
  
  if (resetFilters) {
    resetFilters.addEventListener('click', () => {
      document.querySelectorAll('select').forEach(select => select.value = '');
      showToast('Filters reset! Showing all content. 🔄', 'success');
      renderHomeFeed();
    });
  }
}

function setupHomeFilters() {
  const filters = ['contentTypeFilter', 'skillsFilter', 'employmentFilter', 'engagementFilter'];
  filters.forEach(filterId => {
    const filter = document.getElementById(filterId);
    if (filter) {
      filter.addEventListener('change', () => {
        showToast('Filter updated! 📊', 'success');
      });
    }
  });
}

function setupModalListeners() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.querySelector('.modal-close');
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function toggleView(view) {
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-view="${view}"]`)?.classList.add('active');
  
  const container = document.getElementById('competitionsContainer');
  if (container) {
    container.style.gridTemplateColumns = view === 'list' ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))';
  }
  
  showToast(`Switched to ${view} view! 👁️`, 'success');
}

function updateNotificationBadge() {
  const badge = document.getElementById('notificationBadge');
  if (badge) {
    const unreadCount = appData.notifications.filter(n => !n.read).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'block' : 'none';
  }
}

// ACTION FUNCTIONS
function toggleLike(postId) {
  const post = appData.feedPosts.find(p => p.id === postId);
  if (post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderHomeFeed();
    showToast(post.liked ? 'Post liked! ❤️' : 'Like removed', 'success');
  }
}

function toggleSave(postId) {
  const post = appData.feedPosts.find(p => p.id === postId);
  if (post) {
    post.saved = !post.saved;
    renderHomeFeed();
    showToast(post.saved ? 'Post saved! 💾' : 'Post unsaved', 'success');
  }
}

function openMediaModal(src, caption) {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  
  if (modal && modalBody) {
    modalBody.innerHTML = `
      <img src="${src}" alt="${caption}" style="width: 100%; max-height: 60vh; object-fit: contain; border-radius: var(--radius-base); border: 1px solid var(--glass-border);">
      <h3 style="margin-top: var(--space-16); color: var(--color-gray-200);">${caption}</h3>
      <div style="margin-top: var(--space-16); display: flex; gap: var(--space-12); flex-wrap: wrap;">
        <button class="btn btn--primary cyber-btn" onclick="likeMedia()">❤️ Like</button>
        <button class="btn btn--outline" onclick="saveMedia()">💾 Save</button>
        <button class="btn btn--outline" onclick="shareMedia()">📤 Share</button>
        <button class="btn btn--outline" onclick="remixMedia()">🔄 Remix</button>
      </div>
    `;
    modal.classList.remove('hidden');
  }
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  container.appendChild(toast);
  
  // Show toast
  setTimeout(() => toast.classList.add('show'), 100);
  
  // Hide and remove toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => container.removeChild(toast), 300);
  }, 4000);
}

// All the action functions
function joinCompetition(id) { showToast('🎉 Successfully joined the competition! Good luck!', 'success'); }
function joinCollaboration(id) { showToast('🤝 Welcome to the collaboration! Check your messages for next steps.', 'success'); }
function joinProject(id) { showToast('🚀 You\'re now part of this incredible project!', 'success'); }
function acceptConnection(userId) { 
  const notification = appData.notifications.find(n => n.userId === userId || n.id === userId);
  if (notification) {
    notification.read = true;
    renderNotifications();
    updateNotificationBadge();
  }
  showToast('✅ Connection request accepted!', 'success'); 
}
function declineConnection(userId) { 
  const notification = appData.notifications.find(n => n.userId === userId || n.id === userId);
  if (notification) {
    notification.read = true;
    renderNotifications();
    updateNotificationBadge();
  }
  showToast('❌ Connection request declined.', 'success'); 
}
function markAsRead(id) {
  const notification = appData.notifications.find(n => n.id === id);
  if (notification) {
    notification.read = true;
    renderNotifications();
    updateNotificationBadge();
  }
  showToast('Marked as read ✓', 'success');
}
function createPost() { showToast('🎨 Opening post creator...', 'success'); }
function startCollaboration() { showToast('🤝 Starting new collaboration...', 'success'); }
function launchCompetition() { showToast('🏆 Launching competition setup...', 'success'); }
function editProfile() { showToast('✏️ Opening profile editor...', 'success'); }
function shareProfile() { showToast('📤 Profile link copied to clipboard!', 'success'); }
function exportPortfolio() { showToast('📁 Exporting portfolio...', 'success'); }
function filterByTag(tag) { showToast(`🏷️ Filtering by #${tag}`, 'success'); }
function createRemix(id) { showToast('🔄 Opening remix studio...', 'success'); }
function collaborate(id) { showToast('🤝 Opening collaboration request...', 'success'); }
function openComments(id) { showToast('💬 Loading comments...', 'success'); }
function remixProject(id) { showToast('🔄 Creating remix...', 'success'); }
function commentOnProject(id) { showToast('💬 Adding comment...', 'success'); }
function saveProject(id) { showToast('💾 Project saved!', 'success'); }
function viewCompetitionDetails(id) { showToast('📋 Loading competition details...', 'success'); }
function startRemix(id) { showToast('🔄 Starting remix project...', 'success'); }
function saveRemix(id) { showToast('💾 Remix saved!', 'success'); }
function likeRemix(id) { showToast('❤️ Remix liked!', 'success'); }
function viewOriginal(id) { showToast('👁️ Viewing original work...', 'success'); }
function likeMedia() { showToast('❤️ Media liked!', 'success'); }
function saveMedia() { showToast('💾 Media saved!', 'success'); }
function shareMedia() { showToast('📤 Media shared!', 'success'); }
function remixMedia() { showToast('🔄 Starting remix...', 'success'); }
function joinSpotlight() { showToast('🚀 Welcome to the Spotlight arena!', 'success'); }
function watchLive() { showToast('🔴 Connecting to live stream...', 'success'); }
function applyExploreFilters() { showToast('🎯 Explore filters applied!', 'success'); }
function viewProfile(id) { showToast('👤 Loading user profile...', 'success'); }
function viewOpportunity(id) { showToast('🎯 Loading opportunity details...', 'success'); }