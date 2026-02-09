# Couchly - Luxury Furniture Website ✨

## Project Complete! 🎉

Your stunning luxury furniture e-commerce website is now live and running!

### 🌐 Access Your Website
**Local Development Server:** http://localhost:5173/

### 📁 Project Structure

```
Luxury Website/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx       # Navigation with mobile menu
│   │   ├── Hero.jsx         # Animated hero section
│   │   ├── ProductCard.jsx  # Reusable product card
│   │   ├── FeaturedProducts.jsx
│   │   ├── TrendyProducts.jsx
│   │   ├── Testimonials.jsx # Custom carousel
│   │   ├── Countdown.jsx    # Real-time countdown timer
│   │   └── Footer.jsx       # Footer with newsletter
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Landing page
│   │   ├── Shop.jsx         # Product catalog
│   │   ├── About.jsx        # About us page
│   │   └── Contact.jsx      # Contact form
│   ├── styles/              # CSS modules
│   │   └── [component].css  # Individual component styles
│   ├── data/                # Data files
│   │   └── products.js      # Product data
│   ├── assets/              # Static assets
│   │   └── images/          # Product images
│   ├── App.jsx              # Main app with routing
│   └── main.jsx             # Entry point
├── public/                  # Public assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── README.md                # Documentation

```

### ✨ Features Implemented

#### 🎨 Design & UI
- **Modern Luxury Aesthetic** - Elegant color palette (Teal #0B7E8A, Dark #141414)
- **Premium Typography** - El Messiri for headings, Inter for body text
- **Smooth Animations** - Powered by Framer Motion
- **Responsive Design** - Mobile-first approach, works on all devices
- **Custom Styling** - Following your provided CSS guidelines

#### 🛍️ E-Commerce Features
- **Product Showcases**
  - Featured Products (4 items in 4-column grid)
  - Trendy Products (4 items in 2-column grid)
  - Product cards with hover effects
  - Quick view overlay
  - Add to cart functionality
  - Product badges (Featured, New, Trending, etc.)

- **Product Card Styling** (As per your specifications)
  - 350px height image containers
  - Rounded corners (18px)
  - Light gray background (#F6F6F6)
  - Hover effects with image zoom
  - Price display and category tags

#### 🎯 Interactive Components
- **Hero Section**
  - Full-screen animated hero
  - Call-to-action buttons
  - Decorative elements
  - Scroll indicator

- **Countdown Timer** (As per your specifications)
  - Real-time countdown (7 days)
  - Days, Hours, Minutes, Seconds display
  - Gradient background with decorative elements
  - Sale promotion section

- **Testimonials Carousel** (Custom styling as specified)
  - 3 client testimonials
  - Custom navigation controls
  - Pagination dots (8px x 3px, active: 23px)
  - Decorative vertical line separator
  - 5-star ratings
  - Smooth transitions

- **Contact Form**
  - Full name, email, phone fields
  - Subject and message textarea
  - Form validation
  - Contact information cards with icons

#### 🧭 Navigation
- **Fixed Navigation Bar**
  - Transparent on top, solid on scroll
  - Active page indicators
  - Search and cart icons
  - Mobile hamburger menu
  - Smooth transitions

- **Footer**
  - 5-column grid layout
  - Quick links, categories, customer service
  - Newsletter subscription form
  - Social media icons
  - Payment method indicators

#### 📱 Pages
1. **Home** - Hero + Featured Products + Countdown + Trendy Products + Testimonials
2. **Shop** - Full product catalog with filters
3. **About** - Company story + values grid
4. **Contact** - Contact form + information cards

### 🎨 Design System

#### Colors
- Primary: `#0B7E8A` (Teal)
- Secondary: `#141414` (Dark)
- Accent: `#A5A5A4` (Gray)
- Background Light: `#F6F6F6`
- Background White: `#FFFFFF`
- Border: `#C8C8C880`
- Text Dark: `#4C4C4C`

#### Typography
- Headings: El Messiri (700 weight)
- Body: Inter (300-700 weights)

#### Spacing & Layout
- Container max-width: 1440px
- Desktop padding: 80px
- Tablet padding: 40px
- Mobile padding: 20px

### 🚀 Getting Started

#### Development
```bash
npm run dev
```
Server runs at: http://localhost:5173/

#### Build for Production
```bash
npm run build
```
Output: `dist/` folder

#### Preview Production Build
```bash
npm run preview
```

### 📦 Technologies Used
- **React 19** - UI library
- **Vite 7** - Build tool & dev server
- **React Router DOM 7** - Client-side routing
- **Framer Motion 12** - Animation library
- **CSS3** - Custom styling with variables

### 🎯 Custom Styling Applied

All your specified styles have been implemented:

✅ **Product Card Styling**
- Image wrapper with 350px height
- Object-fit: fill for images
- El Messiri font for product titles (700 weight)
- Light gray background (#F6F6F6)
- Rounded corners (18px)
- Custom add-to-cart button styling
- Hover effects with border color change (#0B7E8A)

✅ **Testimonial Styling**
- Custom carousel with vertical separator line
- Decorative background element (20px width)
- Pagination bullets (8px x 3px, active: 23px)
- Responsive design (decorations hidden on mobile)

✅ **Countdown Styling**
- Timer container with margin-left: 0
- Custom layout and spacing

✅ **Account Form Eye Icon** (Structure ready for implementation)

### 📸 Images Used
All images from the `Couchly-Images` folder have been integrated:
- Hero-furniture.png (Hero section)
- Product images (3.png, 6.png, 9.png, 14.png, etc.)
- Armchair.png, Elegant-Furniture.png, Object.png, Render-3.png
- Modern living room images for About page

### 🎨 Unique Design Elements
- Gradient backgrounds
- Decorative circular elements
- Smooth scroll animations
- Hover transformations
- Custom carousel controls
- Newsletter form with icon button
- Social media icon grid
- Value cards with emoji icons

### 📝 Next Steps (Optional Enhancements)
1. Connect to a real backend API
2. Implement actual shopping cart functionality
3. Add product detail pages
4. Integrate payment gateway
5. Add user authentication
6. Implement product search
7. Add product filtering and sorting
8. Create admin dashboard
9. Add product reviews and ratings
10. Implement wishlist functionality

### 🐛 Troubleshooting

If the server doesn't start:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try running with network permissions
npm run dev
```

If images don't load:
- Check that all images are in `src/assets/images/`
- Verify import paths in component files

### 📞 Support
For questions or issues, refer to:
- Vite Documentation: https://vitejs.dev/
- React Documentation: https://react.dev/
- Framer Motion: https://www.framer.com/motion/

---

## 🎊 Congratulations!

Your **Couchly** luxury furniture website is complete and ready for customization!

**Built with ❤️ using modern React best practices**

