# MyStore — E-commerce Frontend

A responsive e-commerce frontend project built with React and Bootstrap. MyStore provides a modern shopping interface where users can browse products, explore categories, manage a shopping cart, and interact with wishlist and demo authentication features.

## Features

- **Responsive Design** — Optimized layouts for desktop, tablet, and mobile devices.
- **Home Page** — Hero section and featured products.
- **Products Page** — Browse products and filter by category.
- **Categories Page** — Explore product categories with dynamic product counts.
- **Wishlist** — Add and remove products from your wishlist.
- **Shopping Cart** — Add, update, remove, and clear cart items.
- **Cart Persistence** — Preserve cart data using browser localStorage.
- **Stock Validation** — Prevent quantities from exceeding available stock.
- **Toast Notifications** — Provide feedback for user actions.
- **Register & Login** — Frontend demo forms with input validation.
- **Contact Page** — Contact form with custom validation.
- **Responsive Navigation** — Navigate between the main pages.

## Technologies Used

- React
- JavaScript (ES6+)
- Bootstrap 5
- React Router
- React Toastify
- Lucide React
- Vite
- HTML5
- CSS3

## Getting Started

Follow these steps to run MyStore locally.

### 1. Clone the Repository

```bash
git clone https://github.com/htoo31772-os/MyStore.git
```

### 2. Navigate to the Project Folder

```bash
cd MyStore
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 5. Build for Production

```bash
npm run build
```

### 6. Preview the Production Build

```bash
npm run preview
```

## Project Structure

```text
MyStore/
├── public/
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Demo Limitations

MyStore is a frontend-only project. It does not currently include a backend API or database.

- **Authentication:** Register and Login forms are frontend demonstrations. No real user registration, credential verification, or authentication is performed.
- **Shopping Cart:** Cart data is stored in browser localStorage.
- **Checkout & Payment:** Checkout and payment interfaces are demonstrations only. No real orders or payments are processed.
- **Contact Form:** Form submission is demonstrated on the frontend. Messages are not sent to a backend or email service.
- **Product Data:** Products and categories are managed using local JavaScript data.

## Future Development

A separate full-stack version of MyStore may be developed using React, Laravel, and MySQL. It will be maintained as a separate project.

## Author

**Maung Maung Htoo**

- GitHub: [htoo31772-os](https://github.com/htoo31772-os)
- Repository: [MyStore](https://github.com/htoo31772-os/MyStore)

---

**MyStore** — Shop Smarter, Live Better.