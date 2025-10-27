// Display rentals
function displayRentals() {
    const rentalsList = document.getElementById('rentalsList');
    const emptyState = document.getElementById('emptyState');
    const user = getCurrentUser();
    
    if (!user) {
        if (rentalsList) rentalsList.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    const userRentals = rentals.filter(r => r.status !== 'returned');
    
    if (!rentalsList || !emptyState) return;
    
    if (userRentals.length === 0) {
        rentalsList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    rentalsList.innerHTML = '';
    
    userRentals.forEach(rental => {
        const rentalCard = document.createElement('div');
        rentalCard.className = 'rental-card';
        
        const statusClass = rental.status === 'active' ? 'status-active' : 'status-returned';
        
        rentalCard.innerHTML = `
            <div class="rental-header">
                <div class="rental-title">${rental.bookTitle}</div>
                <span class="rental-status ${statusClass}">${rental.status}</span>
            </div>
            <div class="rental-details">
                <div>
                    <strong>Author:</strong> ${rental.author}
                </div>
                <div>
                    <strong>Rental Date:</strong> ${rental.rentalDate}
                </div>
                <div>
                    <strong>Return Date:</strong> ${rental.returnDate}
                </div>
                <div>
                    <strong>Total Amount:</strong> $${rental.amount.toFixed(2)}
                </div>
            </div>
            <div class="rental-action">
                <button class="btn btn-primary" onclick="returnBook(${rental.id})">
                    Return Book
                </button>
            </div>
        `;
        
        rentalsList.appendChild(rentalCard);
    });
}

// Return a book
function returnBook(rentalId) {
    const rental = rentals.find(r => r.id === rentalId);
    
    if (!rental) {
        alert('Rental not found');
        return;
    }
    
    if (rental.status === 'returned') {
        alert('Book already returned');
        return;
    }
    
    // Update rental status
    rental.status = 'returned';
    
    // Update book availability
    const book = booksData.find(b => b.id === rental.bookId);
    if (book) {
        book.available = true;
    }
    
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(booksData));
    localStorage.setItem(STORAGE_KEY_RENTALS, JSON.stringify(rentals));
    
    alert('Book returned successfully!');
    
    // Refresh display
    displayRentals();
}

// Initialize rentals page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('rentalsList')) {
        displayRentals();
    }
});
