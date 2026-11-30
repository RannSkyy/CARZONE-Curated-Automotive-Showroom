# 🚗 CARZONE — Curated Automotive Showroom

A modern bilingual automotive showroom web application built with TypeScript, Vite, and Tailwind CSS, offering an immersive experience for discovering, comparing, financing, and reserving premium vehicles through an elegant responsive interface.

---

# ✨ Features

## 🌍 Bilingual Support
- English (EN)
- Indonesian (ID)
- Instant language switching
- Full interface translation
- Persistent language preference via LocalStorage

## 💱 Multi-Currency
- USD ($)
- Indonesian Rupiah (Rp)
- Studio exchange rate conversion (1 USD = Rp16,000)
- Live price conversion
- Persistent currency preference

---

# 🚘 Vehicle Catalog

- 14 curated premium vehicles
- High-quality studio photography
- Responsive Grid & List layouts
- Real-time search
- Brand filtering
- Fuel type filtering
- Interactive price histogram
- Dual range price slider
- Price input fields
- Brand stock counters
- Reset filters

Supported brands include:

- BMW
- Mercedes-Benz
- Volkswagen
- Hyundai
- Toyota
- Mazda
- Nissan
- Chevrolet
- Peugeot
- Land Rover

---

# 🔍 Smart Filtering

### Search
- Model
- Brand
- Color

### Fuel Types
- Petrol
- Diesel
- Hybrid
- Plug-in Hybrid
- Electric
- Hydrogen
- LPG

### Sorting
- Popular
- Lowest Price
- Highest Price
- Fastest Acceleration
- Highest Top Speed

---

# 📄 Vehicle Details

Each vehicle includes:

- Studio images
- Full bilingual description
- Production year
- Mileage
- Transmission
- Drivetrain
- Exterior color
- Maximum torque
- 0–100 km/h acceleration
- Top speed

---

# 💳 Financing Calculator

Automatic monthly payment estimation featuring:

- 20% Down Payment
- 4.9% Annual Interest
- 48-Month Financing
- Live monthly installment calculation

---

# ❤️ Saved Garage

Users can:

- Save favorite vehicles
- Remove saved cars
- View total portfolio value
- Calculate combined monthly financing
- Request financing directly

---

# 📝 Customer Request Portal

Manage customer requests including:

- Test drive reservations
- Financing consultations
- Request history
- LocalStorage persistence

---

# 🏢 About Section

Showroom highlights include:

- 180-point diagnostic inspection
- 48-hour enclosed delivery
- 14-day exchange guarantee
- 4.9/5 customer satisfaction
- Three premium service pillars

---

# ⭐ Customer Testimonials

- Horizontal scrolling carousel
- Verified customer reviews
- Previous/Next navigation
- Expand All button
- Responsive grid layout

---

# ❓ FAQ

Interactive accordion covering:

- Vehicle availability
- Exchange guarantee
- Test drive booking
- Trade-in services
- Hybrid & EV battery inspection

---

# 📞 Contact & Test Drive

Complete reservation form with validation for:

- Full name
- Email address
- Phone number
- Visit date
- Vehicle selection
- Request type
- Additional notes

Includes:

- Success confirmation
- Local validation
- Dynamic vehicle pricing

---

# ⬆️ Back-to-Top

- Floating action button
- Smooth scrolling
- Automatically appears while scrolling

---

# 🎨 UI & Design

- Modern minimalist design
- Google Sans typography
- Soft gray background
- White content canvas
- Responsive layout
- RemixIcon icon library
- Premium automotive aesthetic

---

# 🎬 Animations

### Lenis
- Smooth scrolling
- Active navigation tracking
- Back-to-top behavior

### GSAP + ScrollTrigger
- Word-by-word title reveal
- Section entrance animations
- Horizontal testimonial scrolling

### Motion One
- Vehicle card animations
- Hover interactions
- Smooth transitions

---

# 🏗 Architecture

The application follows a modular architecture with reusable components and utility-driven development.

```
src/
│
├── components/
├── data/
├── i18n/
├── animations/
├── utils/
├── tests/
├── types/
├── hooks/
└── assets/
```

---

# 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| TypeScript | Programming Language |
| Vite | Build Tool |
| Tailwind CSS v4 | Styling |
| Motion One | UI Animations |
| GSAP | Scroll Animations |
| ScrollTrigger | Scroll-based Effects |
| Lenis | Smooth Scrolling |
| RemixIcon | Icons |
| LocalStorage | User Preferences |
| node:test | Unit Testing |

---

# 📱 Responsive Design

Optimized for:

- 📱 Mobile Phones
- 📲 Tablets
- 💻 Desktop
- 🖥 Large Displays

---

# 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/carzone.git
```

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run unit tests

```bash
npm test
```

---

# 🌟 Highlights

- Bilingual interface
- Multi-currency support
- Real-time filtering
- Financing calculator
- Saved Garage
- Customer Request Portal
- Smooth scrolling
- Premium animations
- Responsive design
- Modern automotive UI
- Modular architecture
- Type-safe development

---

# 📄 License

This project is intended for educational and portfolio purposes.
