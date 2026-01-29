// Admin Dashboard JavaScript

// Sample data for admin panel
let adminData = {
    posts: [
        {
            id: 1,
            title: "Weekend High Tea Special",
            business: "Galle Face Hotel",
            category: "hightea",
            city: "colombo",
            status: "published",
            createdBy: "business",
            createdAt: "2024-06-10T10:30:00",
            views: 245,
            likes: 45
        },
        {
            id: 2,
            title: "Seafood Buffet Promotion",
            business: "Hambantota Beach Resort",
            category: "buffet",
            city: "hambantota",
            status: "pending",
            createdBy: "business",
            createdAt: "2024-06-15T14:20:00",
            views: 0,
            likes: 0
        },
        {
            id: 3,
            title: "Best Beaches in Southern Coast",
            business: "Admin",
            category: "places",
            city: "all",
            status: "published",
            createdBy: "admin",
            createdAt: "2024-06-05T09:15:00",
            views: 567,
            likes: 89
        }
    ],
    businesses: [
        {
            id: 1,
            name: "Galle Face Hotel",
            type: "hotel",
            city: "colombo",
            status: "approved",
            registered: "2024-05-15",
            posts: 8,
            rating: 4.8
        },
        {
            id: 2,
            name: "Hambantota Beach Resort",
            type: "hotel",
            city: "hambantota",
            status: "approved",
            registered: "2024-06-01",
            posts: 3,
            rating: 4.5
        },
        {
            id: 3,
            name: "Wildlife Adventures Sri Lanka",
            type: "tour",
            city: "hambantota",
            status: "pending",
            registered: "2024-06-14",
            posts: 0,
            rating: 0
        }
    ],
    users: [
        {
            id: 1,
            name: "John Traveler",
            email: "john@example.com",
            type: "tourist",
            joined: "2024-05-20",
            savedPlaces: 12,
            reviews: 5
        },
        {
            id: 2,
            name: "Sarah Explorer",
            email: "sarah@example.com",
            type: "local",
            joined: "2024-06-05",
            savedPlaces: 8,
            reviews: 3
        }
    ],
    places: [
        {
            id: 1,
            name: "Yala National Park",
            city: "hambantota",
            category: "nature",
            description: "Famous for leopard sightings and diverse wildlife",
            bestTime: "November to April",
            fee: "LKR 1,500",
            featured: true
        },
        {
            id: 2,
            name: "Galle Fort",
            city: "galle",
            category: "historical",
            description: "UNESCO World Heritage site with colonial architecture",
            bestTime: "Year-round",
            fee: "Free",
            featured: true
        }
    ],
    analytics: {
        categoryStats: [
            { category: "hightea", count: 12, views: 1245 },
            { category: "buffet", count: 8, views: 985 },
            { category: "places", count: 15, views: 2345 },
            { category: "activities", count: 10, views: 1567 }
        ],
        cityStats: [
            { city: "colombo", posts: 25, businesses: 12 },
            { city: "hambantota", posts: 18, businesses: 8 },
            { city: "kandy", posts: 15, businesses: 6 }
        ]
    }
};

// Current state
let currentSection = 'dashboard';
let editItemId = null;
let editItemType = null;

// Initialize admin panel
function initAdminPanel() {
    // Load saved admin data or use sample
    const savedData = localStorage.getItem('adminData');
    if (savedData) {
        adminData = JSON.parse(savedData);
    } else {
        localStorage.setItem('adminData', JSON.stringify(adminData));
    }
    
    // Load admin name
    const adminName = localStorage.getItem('adminName') || 'Administrator';
    document.getElementById('adminName').textContent = adminName;
    document.getElementById('adminDisplayName').textContent = adminName;
    
    // Update dashboard stats
    updateDashboardStats();
    
    // Load initial section
    showSection('dashboard');
    
    // Update badges
    updateBadges();
}

// Show section function
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Remove active tab class
    document.querySelectorAll('[id^="tab-"]').forEach(tab => {
        tab.classList.remove('active-tab');
    });
    
    // Show selected section
    document.getElementById(sectionName + 'Section').classList.remove('hidden');
    
    // Set active tab
    document.getElementById('tab-' + sectionName).classList.add('active-tab');
    
    // Load section data
    loadSectionData(sectionName);
    
    currentSection = sectionName;
}

// Load section data
function loadSectionData(sectionName) {
    switch(sectionName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'posts':
            loadPosts();
            break;
        case 'businesses':
            loadBusinesses();
            break;
        case 'users':
            loadUsers();
            break;
        case 'places':
            loadPlaces();
            break;
        case 'analytics':
            loadAnalytics();
            break;
    }
}

// Update dashboard stats
function updateDashboardStats() {
    const totalPosts = adminData.posts.length;
    const activeBusinesses = adminData.businesses.filter(b => b.status === 'approved').length;
    const registeredUsers = adminData.users.length;
    const pendingApprovals = adminData.posts.filter(p => p.status === 'pending').length + 
                           adminData.businesses.filter(b => b.status === 'pending').length;
    
    document.getElementById('statTotalPosts').textContent = totalPosts;
    document.getElementById('statActiveBusinesses').textContent = activeBusinesses;
    document.getElementById('statRegisteredUsers').textContent = registeredUsers;
    document.getElementById('statPendingApprovals').textContent = pendingApprovals;
}

// Update badges
function updateBadges() {
    const pendingPosts = adminData.posts.filter(p => p.status === 'pending').length;
    const pendingBusinesses = adminData.businesses.filter(b => b.status === 'pending').length;
    
    const postsBadge = document.getElementById('pendingPostsBadge');
    const businessesBadge = document.getElementById('pendingBusinessesBadge');
    
    if (pendingPosts > 0) {
        postsBadge.textContent = pendingPosts;
        postsBadge.classList.remove('hidden');
    } else {
        postsBadge.classList.add('hidden');
    }
    
    if (pendingBusinesses > 0) {
        businessesBadge.textContent = pendingBusinesses;
        businessesBadge.classList.remove('hidden');
    } else {
        businessesBadge.classList.add('hidden');
    }
}

// Load dashboard
function loadDashboard() {
    updateDashboardStats();
    loadRecentActivity();
}

// Load recent activity
function loadRecentActivity() {
    const container = document.getElementById('recentActivity');
    
    // Combine all activities
    const activities = [];
    
    // Add recent posts
    adminData.posts.slice(0, 3).forEach(post => {
        activities.push({
            type: 'post',
            action: post.status === 'pending' ? 'needs approval' : 'published',
            title: post.title,
            by: post.business || 'Admin',
            time: post.createdAt,
            color: post.status === 'pending' ? 'yellow' : 'green'
        });
    });
    
    // Add recent businesses
    adminData.businesses.slice(0, 2).forEach(business => {
        activities.push({
            type: 'business',
            action: business.status === 'pending' ? 'registered (pending)' : 'approved',
            title: business.name,
            by: 'System',
            time: business.registered,
            color: business.status === 'pending' ? 'yellow' : 'blue'
        });
    });
    
    // Sort by time (newest first)
    activities.sort((a, b) => new Date(b.time) - new Date(a.time));
    
    container.innerHTML = activities.map(activity => `
        <div class="flex items-center p-4 border rounded-lg">
            <div class="bg-${activity.color}-100 p-3 rounded-lg mr-4">
                <i class="fas fa-${activity.type === 'post' ? 'newspaper' : 'building'} text-${activity.color}-600"></i>
            </div>
            <div class="flex-1">
                <p class="font-semibold">${activity.title}</p>
                <p class="text-sm text-gray-600">${activity.action} by ${activity.by}</p>
            </div>
            <div class="text-right">
                <p class="text-sm font-medium">${formatTimeAgo(activity.time)}</p>
                <p class="text-xs text-gray-500">${formatDate(activity.time)}</p>
            </div>
        </div>
    `).join('');
}

// Load posts
function loadPosts(filter = 'all') {
    const container = document.getElementById('postsContainer');
    let posts = adminData.posts;
    
    // Apply filter
    if (filter !== 'all') {
        posts = posts.filter(post => post.status === filter);
    }
    
    if (posts.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-newspaper text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No posts found</h3>
                <p class="text-gray-500">${filter === 'all' ? 'No posts available' : `No ${filter} posts`}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = posts.map(post => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-start justify-between">
                        <div>
                            <h3 class="font-bold text-lg">${post.title}</h3>
                            <div class="flex items-center mt-2 space-x-4">
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-building mr-1"></i>${post.business || 'Admin'}
                                </span>
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-map-marker-alt mr-1"></i>${post.city}
                                </span>
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-tag mr-1"></i>${getCategoryName(post.category)}
                                </span>
                            </div>
                        </div>
                        <span class="status-${post.status} px-3 py-1 rounded-full text-sm font-semibold">
                            ${post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                        </span>
                    </div>
                    
                    <div class="mt-4 flex items-center justify-between">
                        <div class="flex items-center space-x-4 text-sm text-gray-600">
                            <span>
                                <i class="fas fa-eye mr-1"></i>${post.views} views
                            </span>
                            <span>
                                <i class="fas fa-heart mr-1"></i>${post.likes} likes
                            </span>
                            <span>
                                <i class="fas fa-calendar-alt mr-1"></i>${formatDate(post.createdAt)}
                            </span>
                        </div>
                        
                        <div class="flex space-x-2">
                            ${post.status === 'pending' ? `
                                <button onclick="approvePost(${post.id})" class="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 text-sm">
                                    <i class="fas fa-check mr-1"></i>Approve
                                </button>
                                <button onclick="rejectPost(${post.id})" class="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 text-sm">
                                    <i class="fas fa-times mr-1"></i>Reject
                                </button>
                            ` : ''}
                            <button onclick="editPost(${post.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 text-sm">
                                <i class="fas fa-edit mr-1"></i>Edit
                            </button>
                            <button onclick="deletePost(${post.id})" class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 text-sm">
                                <i class="fas fa-trash mr-1"></i>Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter posts
function filterPosts() {
    const filter = document.getElementById('postFilter').value;
    loadPosts(filter);
}

// Refresh posts
function refreshPosts() {
    loadPosts(document.getElementById('postFilter').value);
}

// Load businesses
function loadBusinesses() {
    const container = document.getElementById('businessesContainer');
    const businesses = adminData.businesses;
    
    if (businesses.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-building text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No businesses found</h3>
                <p class="text-gray-500">No businesses registered yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = businesses.map(business => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-start justify-between">
                        <div>
                            <h3 class="font-bold text-lg">${business.name}</h3>
                            <div class="flex items-center mt-2 space-x-4">
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-briefcase mr-1"></i>${business.type.charAt(0).toUpperCase() + business.type.slice(1)}
                                </span>
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-map-marker-alt mr-1"></i>${business.city.charAt(0).toUpperCase() + business.city.slice(1)}
                                </span>
                                ${business.rating > 0 ? `
                                    <span class="text-sm text-gray-600">
                                        <i class="fas fa-star text-yellow-500 mr-1"></i>${business.rating}
                                    </span>
                                ` : ''}
                            </div>
                        </div>
                        <span class="status-${business.status} px-3 py-1 rounded-full text-sm font-semibold">
                            ${business.status.charAt(0).toUpperCase() + business.status.slice(1)}
                        </span>
                    </div>
                    
                    <div class="mt-4 flex items-center justify-between">
                        <div class="flex items-center space-x-4 text-sm text-gray-600">
                            <span>
                                <i class="fas fa-newspaper mr-1"></i>${business.posts} posts
                            </span>
                            <span>
                                <i class="fas fa-calendar-alt mr-1"></i>Registered: ${formatDate(business.registered)}
                            </span>
                        </div>
                        
                        <div class="flex space-x-2">
                            ${business.status === 'pending' ? `
                                <button onclick="approveBusiness(${business.id})" class="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 text-sm">
                                    <i class="fas fa-check mr-1"></i>Approve
                                </button>
                                <button onclick="rejectBusiness(${business.id})" class="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 text-sm">
                                    <i class="fas fa-times mr-1"></i>Reject
                                </button>
                            ` : ''}
                            <button onclick="viewBusiness(${business.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 text-sm">
                                <i class="fas fa-eye mr-1"></i>View
                            </button>
                            <button onclick="deleteBusiness(${business.id})" class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 text-sm">
                                <i class="fas fa-trash mr-1"></i>Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Search businesses
function searchBusinesses() {
    const searchTerm = document.getElementById('businessSearch').value.toLowerCase();
    const businesses = adminData.businesses.filter(business => 
        business.name.toLowerCase().includes(searchTerm) ||
        business.city.toLowerCase().includes(searchTerm) ||
        business.type.toLowerCase().includes(searchTerm)
    );
    
    const container = document.getElementById('businessesContainer');
    
    if (businesses.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-search text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No businesses found</h3>
                <p class="text-gray-500">Try a different search term</p>
            </div>
        `;
        return;
    }
    
    // Display filtered businesses (reuse the HTML generation from loadBusinesses)
    container.innerHTML = businesses.map(business => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div class="flex-1">
                    <div class="flex items-start justify-between">
                        <div>
                            <h3 class="font-bold text-lg">${business.name}</h3>
                            <div class="flex items-center mt-2 space-x-4">
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-briefcase mr-1"></i>${business.type.charAt(0).toUpperCase() + business.type.slice(1)}
                                </span>
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-map-marker-alt mr-1"></i>${business.city.charAt(0).toUpperCase() + business.city.slice(1)}
                                </span>
                            </div>
                        </div>
                        <span class="status-${business.status} px-3 py-1 rounded-full text-sm font-semibold">
                            ${business.status.charAt(0).toUpperCase() + business.status.slice(1)}
                        </span>
                    </div>
                    
                    <div class="mt-4 flex items-center justify-between">
                        <div class="text-sm text-gray-600">
                            <span>
                                <i class="fas fa-newspaper mr-1"></i>${business.posts} posts
                            </span>
                        </div>
                        
                        <div class="flex space-x-2">
                            ${business.status === 'pending' ? `
                                <button onclick="approveBusiness(${business.id})" class="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200">
                                    Approve
                                </button>
                            ` : ''}
                            <button onclick="viewBusiness(${business.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200">
                                View
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Refresh businesses
function refreshBusinesses() {
    document.getElementById('businessSearch').value = '';
    loadBusinesses();
}

// Load users
function loadUsers() {
    const container = document.getElementById('usersContainer');
    const users = adminData.users;
    
    if (users.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-users text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No users found</h3>
                <p class="text-gray-500">No users registered yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = users.map(user => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-blue-600"></i>
                    </div>
                    <div>
                        <h3 class="font-bold">${user.name}</h3>
                        <p class="text-sm text-gray-600">${user.email}</p>
                    </div>
                </div>
                
                <div class="flex items-center space-x-6">
                    <div class="text-right">
                        <p class="text-sm text-gray-600">Traveler Type</p>
                        <p class="font-semibold">${user.type.charAt(0).toUpperCase() + user.type.slice(1)}</p>
                    </div>
                    
                    <div class="text-right">
                        <p class="text-sm text-gray-600">Joined</p>
                        <p class="font-semibold">${formatDate(user.joined)}</p>
                    </div>
                    
                    <div class="text-right">
                        <p class="text-sm text-gray-600">Activity</p>
                        <p class="font-semibold">${user.savedPlaces} saved • ${user.reviews} reviews</p>
                    </div>
                    
                    <button onclick="viewUser(${user.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200">
                        View Profile
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Search users
function searchUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const users = adminData.users.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    
    const container = document.getElementById('usersContainer');
    
    if (users.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-search text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No users found</h3>
                <p class="text-gray-500">Try a different search term</p>
            </div>
        `;
        return;
    }
    
    // Display filtered users
    container.innerHTML = users.map(user => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                    <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-blue-600"></i>
                    </div>
                    <div>
                        <h3 class="font-bold">${user.name}</h3>
                        <p class="text-sm text-gray-600">${user.email}</p>
                    </div>
                </div>
                
                <div class="flex items-center space-x-4">
                    <span class="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                        ${user.type}
                    </span>
                    <button onclick="viewUser(${user.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200">
                        View
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Refresh users
function refreshUsers() {
    document.getElementById('userSearch').value = '';
    loadUsers();
}

// Load places
function loadPlaces() {
    const container = document.getElementById('placesContainer');
    const places = adminData.places;
    
    if (places.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-map-marker-alt text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No places found</h3>
                <p class="text-gray-500">Add your first place to get started</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = places.map(place => `
        <div class="bg-white rounded-xl shadow p-6">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <h3 class="font-bold text-lg">${place.name}</h3>
                            <div class="flex items-center mt-2 space-x-4">
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-map-marker-alt mr-1"></i>${place.city.charAt(0).toUpperCase() + place.city.slice(1)}
                                </span>
                                <span class="text-sm text-gray-600">
                                    <i class="fas fa-tag mr-1"></i>${place.category.charAt(0).toUpperCase() + place.category.slice(1)}
                                </span>
                                ${place.fee ? `
                                    <span class="text-sm text-gray-600">
                                        <i class="fas fa-ticket-alt mr-1"></i>${place.fee}
                                    </span>
                                ` : ''}
                            </div>
                        </div>
                        ${place.featured ? `
                            <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                                <i class="fas fa-star mr-1"></i>Featured
                            </span>
                        ` : ''}
                    </div>
                    
                    <p class="text-gray-600 mb-4">${place.description}</p>
                    
                    <div class="flex items-center justify-between">
                        <div class="text-sm text-gray-600">
                            <span>
                                <i class="fas fa-clock mr-1"></i>Best time: ${place.bestTime}
                            </span>
                        </div>
                        
                        <div class="flex space-x-2">
                            <button onclick="editPlace(${place.id})" class="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200">
                                <i class="fas fa-edit mr-1"></i>Edit
                            </button>
                            <button onclick="deletePlace(${place.id})" class="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200">
                                <i class="fas fa-trash mr-1"></i>Delete
                            </button>
                            <button onclick="toggleFeatured(${place.id})" class="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg hover:bg-yellow-200">
                                ${place.featured ? 'Unfeature' : 'Feature'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load analytics
function loadAnalytics() {
    // Category analytics
    const categoryContainer = document.getElementById('categoryAnalytics');
    categoryContainer.innerHTML = adminData.analytics.categoryStats.map(stat => `
        <div class="flex items-center justify-between">
            <div class="flex-1">
                <div class="flex justify-between mb-1">
                    <span class="font-medium">${getCategoryName(stat.category)}</span>
                    <span class="font-bold">${stat.views} views</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${(stat.views / 2500) * 100}%"></div>
                </div>
                <div class="flex justify-between mt-1 text-sm text-gray-600">
                    <span>${stat.count} posts</span>
                    <span>${Math.round((stat.views / 2500) * 100)}% of total</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // City analytics
    const cityContainer = document.getElementById('cityAnalytics');
    cityContainer.innerHTML = adminData.analytics.cityStats.map(stat => `
        <div class="flex items-center justify-between">
            <div class="flex-1">
                <div class="flex justify-between mb-1">
                    <span class="font-medium">${stat.city.charAt(0).toUpperCase() + stat.city.slice(1)}</span>
                    <span class="font-bold">${stat.posts} posts</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-600 h-2 rounded-full" style="width: ${(stat.posts / 30) * 100}%"></div>
                </div>
                <div class="flex justify-between mt-1 text-sm text-gray-600">
                    <span>${stat.businesses} businesses</span>
                    <span>${Math.round((stat.posts / 30) * 100)}% of total</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Recent signups
    const signupsContainer = document.getElementById('recentSignups');
    const recentUsers = adminData.users.slice(0, 5);
    signupsContainer.innerHTML = recentUsers.map(user => `
        <div class="flex items-center justify-between p-3 border rounded-lg">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i class="fas fa-user text-blue-600"></i>
                </div>
                <div>
                    <p class="font-semibold">${user.name}</p>
                    <p class="text-sm text-gray-600">${user.email}</p>
                </div>
            </div>
            <div class="text-right">
                <p class="text-sm font-medium">${formatDate(user.joined)}</p>
                <p class="text-xs text-gray-500">${user.type}</p>
            </div>
        </div>
    `).join('');
}

// Show create form
function showCreateForm(type) {
    // Hide all create forms
    document.getElementById('createPostForm').classList.add('hidden');
    document.getElementById('createPlaceForm').classList.add('hidden');
    
    // Show selected form
    document.getElementById('create' + type.charAt(0).toUpperCase() + type.slice(1) + 'Form').classList.remove('hidden');
}

// Hide create form
function hideCreateForm() {
    document.getElementById('createPostForm').classList.add('hidden');
    document.getElementById('createPlaceForm').classList.add('hidden');
}

// Create admin post
function createAdminPost() {
    const title = document.getElementById('adminPostTitle').value;
    const category = document.getElementById('adminPostCategory').value;
    const city = document.getElementById('adminPostCity').value;
    const description = document.getElementById('adminPostDescription').value;
    const business = document.getElementById('adminPostBusiness').value;
    const image = document.getElementById('adminPostImage').value;
    
    if (!title || !description) {
        alert('Please fill in required fields');
        return;
    }
    
    const newPost = {
        id: Date.now(),
        title,
        business: business || 'Admin',
        category,
        city,
        description,
        image,
        status: 'published',
        createdBy: 'admin',
        createdAt: new Date().toISOString(),
        views: 0,
        likes: 0
    };
    
    adminData.posts.unshift(newPost);
    saveAdminData();
    
    alert('Post published successfully!');
    
    // Reset form
    document.getElementById('adminPostTitle').value = '';
    document.getElementById('adminPostDescription').value = '';
    document.getElementById('adminPostBusiness').value = '';
    document.getElementById('adminPostImage').value = '';
    
    // Update stats
    updateDashboardStats();
    updateBadges();
}

// Create admin place
function createAdminPlace() {
    const name = document.getElementById('adminPlaceName').value;
    const city = document.getElementById('adminPlaceCity').value;
    const category = document.getElementById('adminPlaceCategory').value;
    const description = document.getElementById('adminPlaceDescription').value;
    const bestTime = document.getElementById('adminPlaceBestTime').value;
    const fee = document.getElementById('adminPlaceFee').value;
    const image = document.getElementById('adminPlaceImage').value;
    
    if (!name || !description) {
        alert('Please fill in required fields');
        return;
    }
    
    const newPlace = {
        id: Date.now(),
        name,
        city,
        category,
        description,
        bestTime,
        fee,
        image,
        featured: false
    };
    
    adminData.places.unshift(newPlace);
    saveAdminData();
    
    alert('Place added successfully!');
    
    // Reset form
    document.getElementById('adminPlaceName').value = '';
    document.getElementById('adminPlaceDescription').value = '';
    document.getElementById('adminPlaceBestTime').value = '';
    document.getElementById('adminPlaceFee').value = '';
    document.getElementById('adminPlaceImage').value = '';
}

// Open add place modal
function openAddPlaceModal() {
    document.getElementById('addPlaceModal').classList.remove('hidden');
}

// Close add place modal
function closeAddPlaceModal() {
    document.getElementById('addPlaceModal').classList.add('hidden');
}

// Open edit modal
function openEditModal(title, content) {
    document.getElementById('editModalTitle').textContent = title;
    document.getElementById('editModalContent').innerHTML = content;
    document.getElementById('editModal').classList.remove('hidden');
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
    editItemId = null;
    editItemType = null;
}

// Approve post
function approvePost(id) {
    const post = adminData.posts.find(p => p.id === id);
    if (post) {
        post.status = 'published';
        saveAdminData();
        loadPosts(document.getElementById('postFilter').value);
        updateDashboardStats();
        updateBadges();
        alert('Post approved successfully!');
    }
}

// Reject post
function rejectPost(id) {
    const post = adminData.posts.find(p => p.id === id);
    if (post) {
        post.status = 'rejected';
        saveAdminData();
        loadPosts(document.getElementById('postFilter').value);
        updateDashboardStats();
        updateBadges();
        alert('Post rejected!');
    }
}

// Edit post
function editPost(id) {
    const post = adminData.posts.find(p => p.id === id);
    if (post) {
        editItemId = id;
        editItemType = 'post';
        
        const content = `
            <div class="space-y-4">
                <div>
                    <label class="block text-gray-700 mb-2">Title</label>
                    <input type="text" id="editPostTitle" class="w-full p-3 border rounded-lg" value="${post.title}">
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">Category</label>
                        <select id="editPostCategory" class="w-full p-3 border rounded-lg">
                            <option value="hightea" ${post.category === 'hightea' ? 'selected' : ''}>High Tea</option>
                            <option value="buffet" ${post.category === 'buffet' ? 'selected' : ''}>Lunch/Dinner Buffet</option>
                            <option value="dayout" ${post.category === 'dayout' ? 'selected' : ''}>Dayout Packages</option>
                            <option value="offer" ${post.category === 'offer' ? 'selected' : ''}>Special Offer</option>
                            <option value="entertainment" ${post.category === 'entertainment' ? 'selected' : ''}>Live Entertainment</option>
                            <option value="parties" ${post.category === 'parties' ? 'selected' : ''}>Parties</option>
                            <option value="places" ${post.category === 'places' ? 'selected' : ''}>Places to Visit</option>
                            <option value="activities" ${post.category === 'activities' ? 'selected' : ''}>Activities to Do</option>
                            <option value="byob" ${post.category === 'byob' ? 'selected' : ''}>BYOB</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Status</label>
                        <select id="editPostStatus" class="w-full p-3 border rounded-lg">
                            <option value="published" ${post.status === 'published' ? 'selected' : ''}>Published</option>
                            <option value="pending" ${post.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="rejected" ${post.status === 'rejected' ? 'selected' : ''}>Rejected</option>
                        </select>
                    </div>
                </div>
                
                <div>
                    <label class="block text-gray-700 mb-2">Description</label>
                    <textarea id="editPostDescription" rows="4" class="w-full p-3 border rounded-lg">${post.description || ''}</textarea>
                </div>
                
                <div class="flex justify-end space-x-4">
                    <button onclick="closeEditModal()" class="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">
                        Cancel
                    </button>
                    <button onclick="saveEdit()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                        Save Changes
                    </button>
                </div>
            </div>
        `;
        
        openEditModal('Edit Post', content);
    }
}

// Delete post
function deletePost(id) {
    if (confirm('Are you sure you want to delete this post?')) {
        adminData.posts = adminData.posts.filter(p => p.id !== id);
        saveAdminData();
        loadPosts(document.getElementById('postFilter').value);
        updateDashboardStats();
        alert('Post deleted successfully!');
    }
}

// Approve business
function approveBusiness(id) {
    const business = adminData.businesses.find(b => b.id === id);
    if (business) {
        business.status = 'approved';
        saveAdminData();
        loadBusinesses();
        updateDashboardStats();
        updateBadges();
        alert('Business approved successfully!');
    }
}

// Reject business
function rejectBusiness(id) {
    const business = adminData.businesses.find(b => b.id === id);
    if (business) {
        business.status = 'rejected';
        saveAdminData();
        loadBusinesses();
        updateDashboardStats();
        updateBadges();
        alert('Business rejected!');
    }
}

// View business
function viewBusiness(id) {
    const business = adminData.businesses.find(b => b.id === id);
    if (business) {
        const content = `
            <div class="space-y-4">
                <div class="text-center">
                    <div class="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <i class="fas fa-building text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-xl font-bold">${business.name}</h3>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">Business Type</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${business.type.charAt(0).toUpperCase() + business.type.slice(1)}</p>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">City</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${business.city.charAt(0).toUpperCase() + business.city.slice(1)}</p>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Status</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${business.status.charAt(0).toUpperCase() + business.status.slice(1)}</p>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Registered Date</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${formatDate(business.registered)}</p>
                    </div>
                </div>
                
                <div>
                    <label class="block text-gray-700 mb-2">Posts Created</label>
                    <p class="p-3 bg-gray-50 rounded-lg">${business.posts} posts</p>
                </div>
                
                <div class="flex justify-end">
                    <button onclick="closeEditModal()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        openEditModal('Business Details', content);
    }
}

// Delete business
function deleteBusiness(id) {
    if (confirm('Are you sure you want to delete this business?')) {
        adminData.businesses = adminData.businesses.filter(b => b.id !== id);
        saveAdminData();
        loadBusinesses();
        updateDashboardStats();
        alert('Business deleted successfully!');
    }
}

// View user
function viewUser(id) {
    const user = adminData.users.find(u => u.id === id);
    if (user) {
        const content = `
            <div class="space-y-4">
                <div class="text-center">
                    <div class="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <i class="fas fa-user text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-xl font-bold">${user.name}</h3>
                    <p class="text-gray-600">${user.email}</p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">Traveler Type</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${user.type.charAt(0).toUpperCase() + user.type.slice(1)}</p>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Joined Date</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${formatDate(user.joined)}</p>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">Saved Places</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${user.savedPlaces} places</p>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Reviews Written</label>
                        <p class="p-3 bg-gray-50 rounded-lg">${user.reviews} reviews</p>
                    </div>
                </div>
                
                <div class="flex justify-end">
                    <button onclick="closeEditModal()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        openEditModal('User Profile', content);
    }
}

// Edit place
function editPlace(id) {
    const place = adminData.places.find(p => p.id === id);
    if (place) {
        editItemId = id;
        editItemType = 'place';
        
        const content = `
            <div class="space-y-4">
                <div>
                    <label class="block text-gray-700 mb-2">Place Name</label>
                    <input type="text" id="editPlaceName" class="w-full p-3 border rounded-lg" value="${place.name}">
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">City</label>
                        <select id="editPlaceCity" class="w-full p-3 border rounded-lg">
                            <option value="colombo" ${place.city === 'colombo' ? 'selected' : ''}>Colombo</option>
                            <option value="kandy" ${place.city === 'kandy' ? 'selected' : ''}>Kandy</option>
                            <option value="galle" ${place.city === 'galle' ? 'selected' : ''}>Galle</option>
                            <option value="hambantota" ${place.city === 'hambantota' ? 'selected' : ''}>Hambantota</option>
                            <option value="jaffna" ${place.city === 'jaffna' ? 'selected' : ''}>Jaffna</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Category</label>
                        <select id="editPlaceCategory" class="w-full p-3 border rounded-lg">
                            <option value="historical" ${place.category === 'historical' ? 'selected' : ''}>Historical</option>
                            <option value="beach" ${place.category === 'beach' ? 'selected' : ''}>Beach</option>
                            <option value="nature" ${place.category === 'nature' ? 'selected' : ''}>Nature</option>
                            <option value="religious" ${place.category === 'religious' ? 'selected' : ''}>Religious</option>
                            <option value="adventure" ${place.category === 'adventure' ? 'selected' : ''}>Adventure</option>
                        </select>
                    </div>
                </div>
                
                <div>
                    <label class="block text-gray-700 mb-2">Description</label>
                    <textarea id="editPlaceDescription" rows="4" class="w-full p-3 border rounded-lg">${place.description}</textarea>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-700 mb-2">Best Time to Visit</label>
                        <input type="text" id="editPlaceBestTime" class="w-full p-3 border rounded-lg" value="${place.bestTime}">
                    </div>
                    
                    <div>
                        <label class="block text-gray-700 mb-2">Entry Fee</label>
                        <input type="text" id="editPlaceFee" class="w-full p-3 border rounded-lg" value="${place.fee || ''}">
                    </div>
                </div>
                
                <div>
                    <label class="block text-gray-700 mb-2">Featured</label>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="editPlaceFeatured" class="sr-only peer" ${place.featured ? 'checked' : ''}>
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        <span class="ml-3 text-sm text-gray-600">Mark as featured place</span>
                    </label>
                </div>
                
                <div class="flex justify-end space-x-4">
                    <button onclick="closeEditModal()" class="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300">
                        Cancel
                    </button>
                    <button onclick="saveEdit()" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                        Save Changes
                    </button>
                </div>
            </div>
        `;
        
        openEditModal('Edit Place', content);
    }
}

// Delete place
function deletePlace(id) {
    if (confirm('Are you sure you want to delete this place?')) {
        adminData.places = adminData.places.filter(p => p.id !== id);
        saveAdminData();
        loadPlaces();
        alert('Place deleted successfully!');
    }
}

// Toggle featured status
function toggleFeatured(id) {
    const place = adminData.places.find(p => p.id === id);
    if (place) {
        place.featured = !place.featured;
        saveAdminData();
        loadPlaces();
        alert(`Place ${place.featured ? 'marked as featured' : 'unfeatured'}!`);
    }
}

// Save edit
function saveEdit() {
    if (editItemType === 'post') {
        const post = adminData.posts.find(p => p.id === editItemId);
        if (post) {
            post.title = document.getElementById('editPostTitle').value;
            post.category = document.getElementById('editPostCategory').value;
            post.status = document.getElementById('editPostStatus').value;
            post.description = document.getElementById('editPostDescription').value;
        }
    } else if (editItemType === 'place') {
        const place = adminData.places.find(p => p.id === editItemId);
        if (place) {
            place.name = document.getElementById('editPlaceName').value;
            place.city = document.getElementById('editPlaceCity').value;
            place.category = document.getElementById('editPlaceCategory').value;
            place.description = document.getElementById('editPlaceDescription').value;
            place.bestTime = document.getElementById('editPlaceBestTime').value;
            place.fee = document.getElementById('editPlaceFee').value;
            place.featured = document.getElementById('editPlaceFeatured').checked;
        }
    }
    
    saveAdminData();
    closeEditModal();
    
    // Reload current section
    loadSectionData(currentSection);
    
    alert('Changes saved successfully!');
}

// Approve all pending
function approveAllPending() {
    if (confirm('Are you sure you want to approve all pending items?')) {
        // Approve pending posts
        adminData.posts.forEach(post => {
            if (post.status === 'pending') {
                post.status = 'published';
            }
        });
        
        // Approve pending businesses
        adminData.businesses.forEach(business => {
            if (business.status === 'pending') {
                business.status = 'approved';
            }
        });
        
        saveAdminData();
        updateDashboardStats();
        updateBadges();
        
        if (currentSection === 'posts') {
            loadPosts();
        } else if (currentSection === 'businesses') {
            loadBusinesses();
        }
        
        alert('All pending items have been approved!');
    }
}

// Save admin settings
function saveAdminSettings() {
    const adminName = document.getElementById('adminAccountName').value;
    const adminEmail = document.getElementById('adminAccountEmail').value;
    
    // Save admin info
    localStorage.setItem('adminName', adminName);
    document.getElementById('adminName').textContent = adminName;
    document.getElementById('adminDisplayName').textContent = adminName;
    
    // Save other settings (in a real app, these would be saved to backend)
    const settings = {
        requireApproval: document.getElementById('requireApproval').checked,
        emailNotifications: document.getElementById('emailNotifications').checked,
        autoApproveBusinesses: document.getElementById('autoApproveBusinesses').checked
    };
    
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    
    alert('Settings saved successfully!');
}

// Save admin data
function saveAdminData() {
    localStorage.setItem('adminData', JSON.stringify(adminData));
}

// Helper functions
function getCategoryName(category) {
    const categories = {
        hightea: 'High Tea',
        buffet: 'Lunch/Dinner Buffet',
        dayout: 'Dayout Packages',
        offer: 'Special Offer',
        entertainment: 'Live Entertainment',
        parties: 'Parties',
        places: 'Places to Visit',
        activities: 'Activities to Do',
        byob: 'BYOB'
    };
    return categories[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) {
        return `${diffMins} mins ago`;
    } else if (diffHours < 24) {
        return `${diffHours} hours ago`;
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else {
        return formatDate(dateString);
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // In a real app, clear authentication tokens
        window.location.href = '../index.html';
    }
}

// Load settings on page load
function loadSettings() {
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        document.getElementById('requireApproval').checked = settings.requireApproval;
        document.getElementById('emailNotifications').checked = settings.emailNotifications;
        document.getElementById('autoApproveBusinesses').checked = settings.autoApproveBusinesses;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initAdminPanel();
    loadSettings();
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.add('hidden');
            }
        });
    });
});