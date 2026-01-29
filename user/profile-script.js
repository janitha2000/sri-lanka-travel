// User Profile Functions
function saveProfile() {
    const name = document.getElementById('inputName').value;
    const email = document.getElementById('inputEmail').value;
    const phone = document.getElementById('inputPhone').value;
    const type = document.getElementById('inputType').value;
    
    // Update display name
    document.getElementById('userName').textContent = name;
    
    // Save to localStorage (in real app, save to backend)
    const userData = {
        name, email, phone, type,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(userData));
    alert('Profile updated successfully!');
}

function loadSavedPlaces() {
    const savedPlaces = JSON.parse(localStorage.getItem('savedPlaces') || '[]');
    const container = document.getElementById('savedPlaces');
    
    if (savedPlaces.length === 0) {
        container.innerHTML = `
            <p class="text-gray-600 text-center py-4">
                No saved places yet. Start exploring and save your favorites!
            </p>
        `;
        return;
    }
    
    container.innerHTML = savedPlaces.map(place => `
        <div class="flex items-center justify-between p-3 border rounded-lg">
            <div>
                <p class="font-semibold">${place.name}</p>
                <p class="text-sm text-gray-600">${place.city} • ${place.category}</p>
            </div>
            <button onclick="removeSavedPlace(${place.id})" class="text-red-500 hover:text-red-700">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function loadMyReviews() {
    const reviews = JSON.parse(localStorage.getItem('userReviews') || '[]');
    const container = document.getElementById('myReviews');
    
    if (reviews.length === 0) {
        container.innerHTML = `
            <p class="text-gray-600 text-center py-4">
                No reviews yet. Share your experiences with others!
            </p>
        `;
        return;
    }
    
    container.innerHTML = reviews.map(review => `
        <div class="border rounded-lg p-4">
            <div class="flex justify-between items-start mb-2">
                <h4 class="font-bold">${review.place}</h4>
                <div class="star-rating text-yellow-500">
                    ${generateStars(review.rating)}
                </div>
            </div>
            <p class="text-gray-600 mb-2">${review.comment}</p>
            <p class="text-sm text-gray-500">${formatDate(review.date)}</p>
        </div>
    `).join('');
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

function removeSavedPlace(id) {
    let savedPlaces = JSON.parse(localStorage.getItem('savedPlaces') || '[]');
    savedPlaces = savedPlaces.filter(place => place.id !== id);
    localStorage.setItem('savedPlaces', JSON.stringify(savedPlaces));
    loadSavedPlaces();
}

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load user profile
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        document.getElementById('inputName').value = profile.name || '';
        document.getElementById('inputEmail').value = profile.email || '';
        document.getElementById('inputPhone').value = profile.phone || '';
        document.getElementById('inputType').value = profile.type || 'local';
        document.getElementById('userName').textContent = profile.name || 'User';
    }
    
    // Load saved places and reviews
    loadSavedPlaces();
    loadMyReviews();
    
    // Add sample data if empty (for demo)
    if (!localStorage.getItem('savedPlaces')) {
        const samplePlaces = [
            { id: 1, name: "Galle Face Hotel High Tea", city: "Colombo", category: "High Tea" },
            { id: 2, name: "Yala National Park Safari", city: "Hambantota", category: "Dayout Packages" }
        ];
        localStorage.setItem('savedPlaces', JSON.stringify(samplePlaces));
        loadSavedPlaces();
    }
    
    if (!localStorage.getItem('userReviews')) {
        const sampleReviews = [
            { 
                id: 1, 
                place: "Hambantota Beach Resort", 
                rating: 5, 
                comment: "Amazing seafood buffet with beautiful ocean views!",
                date: new Date().toISOString()
            }
        ];
        localStorage.setItem('userReviews', JSON.stringify(sampleReviews));
        loadMyReviews();
    }
});