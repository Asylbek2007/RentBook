// Display all books
function displayBooks(books = booksData) {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;

    booksGrid.innerHTML = '';

    if (books.length === 0) {
        booksGrid.innerHTML = '<p>No books found.</p>';
        return;
    }

    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        
        const statusClass = book.available ? 'status-available' : 'status-rented';
        const statusText = book.available ? 'Available' : 'Rented';
        
        bookCard.innerHTML = `
            <div class="book-image">📚</div>
            <div class="book-details">
                <div class="book-title">${book.title}</div>
                <div class="book-author">by ${book.author}</div>
                <div class="book-price">$${book.price}/day</div>
                <span class="book-status ${statusClass}">${statusText}</span>
                <button class="btn-rent" onclick="rentBook(${book.id})" ${!book.available ? 'disabled' : ''}>
                    ${book.available ? 'Rent Book' : 'Unavailable'}
                </button>
            </div>
        `;
        
        booksGrid.appendChild(bookCard);
    });
}

// Filter books based on search and filters
function filterBooks() {
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const availabilityFilter = document.getElementById('availabilityFilter');
    
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    const selectedAvailability = availabilityFilter.value;
    
    let filteredBooks = booksData.filter(book => {
        const matchesSearch = !searchTerm || 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.genre.toLowerCase().includes(searchTerm);
        
        const matchesGenre = !selectedGenre || book.genre === selectedGenre;
        
        const matchesAvailability = !selectedAvailability ||
            (selectedAvailability === 'available' && book.available) ||
            (selectedAvailability === 'rented' && !book.available);
        
        return matchesSearch && matchesGenre && matchesAvailability;
    });
    
    displayBooks(filteredBooks);
}

// Rent a book
function rentBook(bookId) {
    const user = getCurrentUser();
    
    if (!user) {
        alert('Please login to rent books');
        window.location.href = 'login.html';
        return;
    }
    
    const book = booksData.find(b => b.id === bookId);
    
    if (!book || !book.available) {
        alert('This book is not available for rental');
        return;
    }
    
    // Calculate rental details (14 days default)
    const rentalDays = 14;
    const totalAmount = book.price * rentalDays;
    const rentalDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + rentalDays);
    
    // Create rental
    const newRental = {
        id: rentals.length + 1,
        bookId: book.id,
        bookTitle: book.title,
        author: book.author,
        rentalDate: rentalDate.toISOString().split('T')[0],
        returnDate: returnDate.toISOString().split('T')[0],
        status: 'active',
        amount: totalAmount
    };
    
    rentals.push(newRental);
    
    // Update book availability
    book.available = false;
    
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(booksData));
    localStorage.setItem(STORAGE_KEY_RENTALS, JSON.stringify(rentals));
    
    alert(`Book rented successfully! Total: $${totalAmount.toFixed(2)}`);
    
    // Refresh display
    displayBooks();
}

// Initialize books page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('booksGrid')) {
        displayBooks();
    }
});
