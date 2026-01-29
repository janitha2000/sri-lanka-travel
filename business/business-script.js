// Business Dashboard Functions
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    document.getElementById(sectionName + 'Section').classList.remove('hidden');
    
    // Load data if needed
    if (sectionName === 'my-posts') {
        loadBusinessPosts();
    }
}

function saveProfile() {
    const name = document.getElementById('profileName').value;
    const type = document.getElementById('profileType').value;
    const address = document.getElementById('profileAddress').value;
    const city = document.getElementById('profileCity').value;
    const phone = document.getElementById('profilePhone').value;
    const email = document.getElementById('profileEmail').value;
    const description = document.getElementById('profileDescription').value;
    
    // Update display
    document.getElementById('businessName').textContent = name || 'Business Name';
    document.getElementById('businessType').textContent = getBusinessTypeLabel(type);
    
    // In a real app, save to backend
    const profileData = {
        name, type, address, city, phone, email, description
    };
    
    localStorage.setItem('businessProfile', JSON.stringify(profileData));
    alert('Profile saved successfully!');
}

function getBusinessTypeLabel(type) {
    const types = {
        hotel: 'Hotel',
        cafe: 'Café',
        event: 'Event Organizer',
        tour: 'Tour Guide',
        restaurant: 'Restaurant',
        other: 'Business'
    };
    return types[type] || 'Business';
}

function addService() {
    const newService = document.getElementById('newService').value.trim();
    if (newService) {
        const serviceTag = document.createElement('span');
        serviceTag.className = 'service-tag bg-blue-100 text-blue-800 px-3 py-1 rounded-full';
        serviceTag.textContent = newService;
        
        // Add remove button
        const removeBtn = document.createElement('button');
        removeBtn.innerHTML = '&times;';
        removeBtn.className = 'ml-2 text-red-500 hover:text-red-700';
        removeBtn.onclick = function() {
            serviceTag.remove();
        };
        
        serviceTag.appendChild(removeBtn);
        document.querySelector('.flex.flex-wrap.gap-2').insertBefore(serviceTag, document.getElementById('newService'));
        document.getElementById('newService').value = '';
    }
}

function publishPost() {
    const title = document.getElementById('postTitle').value;
    const category = document.getElementById('postCategory').value;
    const description = document.getElementById('postDescription').value;
    const price = document.getElementById('postPrice').value;
    const date = document.getElementById('postDate').value;
    const keywords = document.getElementById('postKeywords').value;
    
    if (!title || !description) {
        alert('Please fill in required fields');
        return;
    }
    
    const post = {
        id: Date.now(),
        title,
        category,
        description,
        price,
        date,
        keywords,
        status: 'published',
        createdAt: new Date().toISOString(),
        views: 0,
        likes: 0
    };
    
    // Save to localStorage (in real app, send to backend)
    let posts = JSON.parse(localStorage.getItem('businessPosts') || '[]');
    posts.unshift(post);
    localStorage.setItem('businessPosts', JSON.stringify(posts));
    
    alert('Post published successfully!');
    clearPostForm();
    showSection('my-posts');
}

function saveDraft() {
    alert('Draft saved!');
}

function clearPostForm() {
    document.getElementById('postTitle').value = '';
    document.getElementById('postDescription').value = '';
    document.getElementById('postPrice').value = '';
    document.getElementById('postDate').value = '';
    document.getElementById('postKeywords').value = '';
}

function loadBusinessPosts() {
    const posts = JSON.parse(localStorage.getItem('businessPosts') || '[]');
    const container = document.getElementById('postsContainer');
    
    if (posts.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-newspaper text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No posts yet</h3>
                <p class="text-gray-500 mb-6">Create your first post to get started</p>
                <button onclick="showSection('create-post')" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                    Create Post
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = posts.map(post => `
        <div class="border rounded-lg p-4 mb-4">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold text-lg">${post.title}</h3>
                    <p class="text-gray-600">${post.description.substring(0, 100)}...</p>
                    <div class="flex items-center mt-2 space-x-4">
                        <span class="text-sm text-gray-500">${formatDate(post.createdAt)}</span>
                        <span class="text-sm ${post.status === 'published' ? 'text-green-600' : 'text-yellow-600'}">
                            ${post.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                        <span class="text-sm text-gray-500">
                            <i class="fas fa-eye mr-1"></i>${post.views} views
                        </span>
                    </div>
                </div>
                <div class="flex space-x-2">
                    <button onclick="editPost(${post.id})" class="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                        Edit
                    </button>
                    <button onclick="deletePost(${post.id})" class="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function editPost(id) {
    alert(`Edit post ${id} - This would open editor`);
}

function deletePost(id) {
    if (confirm('Are you sure you want to delete this post?')) {
        let posts = JSON.parse(localStorage.getItem('businessPosts') || '[]');
        posts = posts.filter(post => post.id !== id);
        localStorage.setItem('businessPosts', JSON.stringify(posts));
        loadBusinessPosts();
    }
}

// Load profile on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedProfile = localStorage.getItem('businessProfile');
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        document.getElementById('profileName').value = profile.name || '';
        document.getElementById('profileType').value = profile.type || 'hotel';
        document.getElementById('profileAddress').value = profile.address || '';
        document.getElementById('profileCity').value = profile.city || 'colombo';
        document.getElementById('profilePhone').value = profile.phone || '';
        document.getElementById('profileEmail').value = profile.email || '';
        document.getElementById('profileDescription').value = profile.description || '';
        
        // Update display
        document.getElementById('businessName').textContent = profile.name || 'Business Name';
        document.getElementById('businessType').textContent = getBusinessTypeLabel(profile.type);
    }
    
    // Set minimum date for posts
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('postDate').min = today;
});