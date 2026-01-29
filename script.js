// Sample data for experiences
const experiences = [
    {
        id: 1,
        title: "Luxury High Tea at Galle Face Hotel",
        description: "Experience traditional Sri Lankan high tea with ocean views",
        category: "hightea",
        city: "colombo",
        date: "2024-06-15",
        business: "Galle Face Hotel",
        rating: 4.8,
        price: "LKR 2,500",
        image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&w=800"
    },
    {
        id: 2,
        title: "Seafood Buffet Dinner",
        description: "Fresh seafood buffet with live cooking stations",
        category: "buffet",
        city: "hambantota",
        date: "2024-06-20",
        business: "Hambantota Beach Resort",
        rating: 4.5,
        price: "LKR 3,500",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800"
    },
    {
        id: 3,
        title: "Yala National Park Safari Package",
        description: "Full-day safari with lunch and guide included",
        category: "dayout",
        city: "hambantota",
        date: "2024-06-18",
        business: "Wildlife Adventures Sri Lanka",
        rating: 4.9,
        price: "LKR 8,000",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800"
    },
    {
        id: 4,
        title: "Traditional Dance Show with Dinner",
        description: "Cultural dance performance with authentic Sri Lankan dinner",
        category: "entertainment",
        city: "kandy",
        date: "2024-06-22",
        business: "Kandy Cultural Center",
        rating: 4.7,
        price: "LKR 4,000",
        image: "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&w=800"
    },
    {
        id: 5,
        title: "Beach Party Saturday Night",
        description: "DJ night with beachfront party and fire dancers",
        category: "parties",
        city: "mirissa",
        date: "2024-06-25",
        business: "Mirissa Beach Club",
        rating: 4.6,
        price: "LKR 2,000 entry",
        image: "https://images.unsplash.com/photo-1519677100203-5f5a1c56b7b3?auto=format&fit=crop&w=800"
    },
    {
        id: 6,
        title: "Surfing Lessons for Beginners",
        description: "2-hour surfing lesson with equipment included",
        category: "activities",
        city: "hambantota",
        date: "2024-06-19",
        business: "Sri Lanka Surf School",
        rating: 4.8,
        price: "LKR 5,000",
        image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800"
    }
];

// DOM Elements
let currentFilter = {
    city: '',
    date: '',
    category: 'all'
};

// Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
}

function openSignupModal() {
    document.getElementById('signupModal').classList.remove('hidden');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.add('hidden');
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

// Search Functions
function searchExperiences() {
    const city = document.getElementById('citySelect').value;
    const date = document.getElementById('dateSelect').value;
    const category = document.getElementById('categorySelect').value;
    
    currentFilter = { city, date, category };
    filterExperiences();
}

function filterByCategory(category) {
    currentFilter.category = category;
    document.getElementById('categorySelect').value = category;
    filterExperiences();
}

function filterByCity(city) {
    currentFilter.city = city;
    document.getElementById('citySelect').value = city;
    filterExperiences();
}

function showAllCategories() {
    currentFilter.category = 'all';
    document.getElementById('categorySelect').value = 'all';
    filterExperiences();
}

function filterExperiences() {
    let filtered = experiences;
    
    // Apply city filter
    if (currentFilter.city) {
        filtered = filtered.filter(exp => exp.city === currentFilter.city);
    }
    
    // Apply date filter
    if (currentFilter.date) {
        filtered = filtered.filter(exp => exp.date === currentFilter.date);
    }
    
    // Apply category filter
    if (currentFilter.category !== 'all') {
        filtered = filtered.filter(exp => exp.category === currentFilter.category);
    }
    
    displayResults(filtered);
    
    // Update results title
    const resultsTitle = document.getElementById('resultsTitle');
    let title = 'Featured Experiences';
    
    if (currentFilter.city || currentFilter.category !== 'all') {
        title = 'Search Results';
        if (currentFilter.city) {
            title += ` in ${currentFilter.city.charAt(0).toUpperCase() + currentFilter.city.slice(1)}`;
        }
        if (currentFilter.category !== 'all') {
            const categoryNames = {
                hightea: 'High Tea',
                buffet: 'Buffet',
                dayout: 'Dayout Packages',
                offer: 'Special Offers',
                entertainment: 'Live Entertainment',
                parties: 'Parties',
                places: 'Places to Visit',
                activities: 'Activities',
                byob: 'BYOB'
            };
            title += ` - ${categoryNames[currentFilter.category]}`;
        }
    }
    
    resultsTitle.textContent = title;
}

function displayResults(experiencesArray) {
    const container = document.getElementById('resultsContainer');
    
    if (experiencesArray.length === 0) {
        container.innerHTML = `
            <div class="col-span-3 text-center py-12">
                <i class="fas fa-search text-5xl text-gray-400 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600">No experiences found</h3>
                <p class="text-gray-500">Try different search criteria</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = experiencesArray.map(exp => `
        <div class="experience-card bg-white rounded-xl shadow-lg overflow-hidden">
            <img src="${exp.image}" alt="${exp.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg">${exp.title}</h3>
                    <span class="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                        ${exp.price}
                    </span>
                </div>
                <p class="text-gray-600 mb-4">${exp.description}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="star-rating">
                            ${generateStars(exp.rating)}
                        </div>
                        <span class="ml-2 text-sm text-gray-600">${exp.rating}</span>
                    </div>
                    <span class="text-sm text-gray-500">${exp.business}</span>
                </div>
                <div class="mt-4 flex justify-between items-center">
                    <span class="text-sm text-gray-500">
                        <i class="fas fa-map-marker-alt mr-1"></i>
                        ${exp.city.charAt(0).toUpperCase() + exp.city.slice(1)}
                    </span>
                    <span class="text-sm text-gray-500">
                        <i class="fas fa-calendar-alt mr-1"></i>
                        ${formatDate(exp.date)}
                    </span>
                </div>
                <button onclick="viewExperience(${exp.id})" class="w-full mt-4 bg-blue-900 text-white p-3 rounded-lg hover:bg-blue-800 font-semibold">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// User Authentication Functions
function performLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // In a real application, you would make an API call here
    console.log('Login attempt:', { email, password });
    alert('Login functionality would connect to backend API');
    closeLoginModal();
}

function performSignup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const type = document.getElementById('signupType').value;
    
    if (!name || !email || !password) {
        alert('Please fill in all required fields');
        return;
    }
    
    // In a real application, you would make an API call here
    console.log('Signup attempt:', { name, email, password, type });
    
    if (type === 'business') {
        window.location.href = 'business/business-dashboard.html';
    } else {
        alert('Account created successfully!');
        closeSignupModal();
    }
}

function loginWithGoogle() {
    // In a real application, implement Google OAuth
    alert('Google login would be implemented with OAuth');
}

function loginWithPhone() {
    // In a real application, implement phone authentication
    alert('Phone authentication would be implemented');
}

function viewExperience(id) {
    // In a complete application, this would navigate to a detail page
    alert(`Viewing experience ${id} - This would show detailed information`);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dateSelect').min = today;
    
    // Load initial experiences
    filterExperiences();
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.add('hidden');
            }
        });
    });
});