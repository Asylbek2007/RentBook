# RentBook - Online Book Rental Platform

A modern, full-featured book rental platform built with pure HTML, CSS, and JavaScript (no frameworks required).

## 🚀 Features

- **Book Catalog**: Browse and search through a vast collection of books
- **User Authentication**: Simple login system with demo accounts
- **Book Rental**: Easy rental process with automatic tracking
- **Rental Management**: Track your rentals and return dates
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no frameworks needed!

## 📁 Project Structure

```
RentBook/
├── index.html          # Home page
├── books.html          # Books listing page
├── rentals.html        # User rentals page
├── login.html          # Login page
├── css/
│   └── style.css       # All styles
└── js/
    ├── main.js         # Main JavaScript (data & utilities)
    ├── books.js        # Books functionality
    ├── rentals.js      # Rentals functionality
    └── login.js        # Login functionality
```

## 🎯 How to Use

### Option 1: Simple HTTP Server (Recommended)

1. Open terminal in the RentBook directory
2. Run one of these commands:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if installed)
npx http-server -p 8000
```

3. Open your browser and visit: **http://localhost:8000**

### Option 2: Open Directly in Browser

Simply open `index.html` in your web browser. Note: Some features may require a local server.

## 🔑 Demo Accounts

The application includes demo accounts for testing:

- **Customer**: `john.doe@example.com`
- **Admin**: `admin@rentbook.com`

## 📱 Pages

- **Home** (`index.html`) - Landing page with features and statistics
- **Books** (`books.html`) - Browse and search books with filtering
- **My Rentals** (`rentals.html`) - Manage your book rentals
- **Login** (`login.html`) - User authentication

## ✨ Features

### Book Management
- View all available books
- Search by title, author, or genre
- Filter by availability and genre
- Rent books with automatic availability updates
- Track rental prices (per day)

### Rental System
- Create rentals with 14-day duration
- Track rental status (Active, Returned)
- Return books with automatic status updates
- Calculate rental fees based on book price and duration

### User Experience
- Clean, modern interface with gradient designs
- Fully responsive for mobile and desktop
- Smooth hover effects and animations
- LocalStorage for data persistence
- No backend required!

## 🎨 Design

The website features a modern, clean design with:
- Beautiful gradient color scheme (#0ea5e9 blue theme)
- Smooth transitions and hover effects
- Card-based layout for books and rentals
- Professional typography
- Mobile-responsive grid system

## 💾 Data Storage

All data is stored locally using browser's LocalStorage:
- Books data
- User authentication
- Rental history
- Book availability

Data persists across sessions but is browser-specific.

## 🛠️ Customization

### Adding More Books

Edit `js/main.js` and add to the `booksData` array:

```javascript
{
    id: 7,
    title: "Book Title",
    author: "Author Name",
    price: 6.99,
    genre: "Genre",<img width="1470" height="956" alt="Снимок экрана 2025-10-27 в 14 07 40" src="https://github.com/user-attachments/assets/67d40ef2-801b-4341-8160-b92737c78d0f" />

    available: true
}
```

### Changing Colors

Edit `css/style.css` and search for `#0ea5e9` to change the primary color.

### Adding Features

All JavaScript is in the `js/` directory with clear separation of concerns.

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork and modify this project for your own use!

---

**Enjoy renting books! 📚**




<img width="1470" height="956" alt="Снимок экрана 2025-10-27 в 14 07 35" src="https://github.com/user-attachments/assets/a6501ad4-bd18-4f1b-acbb-3344234c42f9" />
<img width="1470" height="956" alt="Снимок экрана 2025-10-27 в 14 07 29" src="https://github.com/user-attachments/assets/89d342c2-4150-4017-8817-8a1ba96351e4" />
<img width="1470" height="956" alt="Снимок экрана 2025-10-27 в 14 07 22" src="https://github.com/user-attachments/assets/1a6982c9-d295-4983-8120-ff6bd1139f29" />
