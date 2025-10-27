// Sample data for books
const booksData = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 5.99,
        genre: "Fiction",
        available: true
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 6.99,
        genre: "Fiction",
        available: true
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: 7.99,
        genre: "Science Fiction",
        available: false
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: 4.99,
        genre: "Romance",
        available: true
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        price: 6.49,
        genre: "Fiction",
        available: true
    },
    {
        id: 6,
        title: "Moby Dick",
        author: "Herman Melville",
        price: 8.99,
        genre: "Fiction",
        available: true
    }
];

// Sample users
const users = [
    {
        id: 1,
        email: "john.doe@example.com",
        firstName: "John",
        lastName: "Doe",
        role: "customer"
    },
    {
        id: 2,
        email: "admin@rentbook.com",
        firstName: "Admin",
        lastName: "User",
        role: "admin"
    }
];

// Sample rentals
let rentals = [
    {
        id: 1,
        bookId: 3,
        bookTitle: "1984",
        author: "George Orwell",
        rentalDate: "2023-12-01",
        returnDate: "2023-12-15",
        status: "active",
        amount: 119.84
    }
];

// Local Storage Keys
const STORAGE_KEY_USER = 'rentbook_user';
const STORAGE_KEY_RENTALS = 'rentbook_rentals';
const STORAGE_KEY_BOOKS = 'rentbook_books';

// Initialize data from localStorage
function initData() {
    const savedBooks = localStorage.getItem(STORAGE_KEY_BOOKS);
    const savedRentals = localStorage.getItem(STORAGE_KEY_RENTALS);
    
    if (savedBooks) {
        booksData.splice(0, booksData.length, ...JSON.parse(savedBooks));
    } else {
        localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(booksData));
    }
    
    if (savedRentals) {
        rentals = JSON.parse(savedRentals);
    }
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem(STORAGE_KEY_USER);
    return userStr ? JSON.parse(userStr) : null;
}

// Set current user
function setCurrentUser(user) {
    if (user) {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
        localStorage.removeItem(STORAGE_KEY_USER);
    }
}

// Update user info in header
function updateUserInfo() {
    const user = getCurrentUser();
    const userInfoDiv = document.getElementById('userInfo');
    const userNameSpan = document.getElementById('userName');
    
    if (user && userInfoDiv && userNameSpan) {
        userInfoDiv.style.display = 'flex';
        userNameSpan.textContent = `${user.firstName} ${user.lastName}`;
    } else if (userInfoDiv) {
        userInfoDiv.style.display = 'none';
    }
}

// Logout function
function logout() {
    setCurrentUser(null);
    window.location.href = 'index.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initData();
    updateUserInfo();
});
