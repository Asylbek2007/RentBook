// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('errorMessage');
    
    if (!emailInput || !errorMessage) return;
    
    const email = emailInput.value.trim();
    
    if (!email) {
        showError('Please enter your email');
        return;
    }
    
    // Find user
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showError('User not found. Please try one of the demo accounts.');
        return;
    }
    
    // Set current user
    setCurrentUser(user);
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Show error message
function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }
}

// Fill email field with demo account
function fillEmail(email) {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.value = email;
    }
}

// Initialize login page
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});
