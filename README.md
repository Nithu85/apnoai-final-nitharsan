# Crust & Crumb – Artisan Bakery

A responsive, modern static business website crafted for **Crust & Crumb – Artisan Bakery** using semantic **HTML5**, mobile-first **CSS3**, and dependency-free **Vanilla JavaScript**.

Project name: `apnoai-final-nitharsan`

## Features

- **Editorial Artisan Design**: Warm cream and alabaster palette with caramel, terracotta, and deep roasted espresso accents paired with *Cormorant Garamond* and *Plus Jakarta Sans* typography.
- **Sticky Navigation & Mobile Drawer**: Smooth scroll-aware navbar with active section highlighting, `Order Now` inquiry CTA, and an accessible slide-over hamburger menu.
- **Full-Width Hero Section**: Editorial bakery photography with subtle settle animation, headline, description, dual action buttons, and key bakery highlights strip.
- **About Section**: Asymmetric two-column bakery story ("A Little Taste of Heaven") with craft pillars and bakery photography.
- **Our Specialties**: Four rich product cards (*Artisan Breads*, *Freshly Baked Croissants*, *Custom Celebration Cakes*, *Delicious Pastries*) with inquiry links that pre-select the contact form topic.
- **Why Choose Us**: Four core pillars (*Fresh Ingredients*, *Expert Bakers*, *Made with Love*, *Quality Guaranteed*) with crisp inline SVG icons.
- **Filterable Gallery & Lightbox**: Responsive photo grid with category filters (`All`, `Breads`, `Pastries`, `Cakes`, `Our Kitchen`) and a keyboard/swipe-enabled fullscreen lightbox modal.
- **Customer Reviews**: Three sample testimonials with star ratings and realistic Coimbatore-area customer profiles.
- **Contact & Map Section**: Business details, clickable phone link, direct WhatsApp button, embedded Google Maps placeholder for Coimbatore, Tamil Nadu, and a client-side validated demonstration form.
- **Scroll Reveal & Back-to-Top**: Performant `IntersectionObserver` reveal animations (respecting `prefers-reduced-motion`) and a smooth back-to-top button.

## Project Structure

```text
apnoai-final-nitharsan/
├── index.html        # Semantic HTML5 markup and accessible structure
├── style.css         # Mobile-first CSS3 design system and responsive layout
├── script.js         # Vanilla JS (menu, smooth scroll, lightbox, validation, reveal)
├── README.md         # Documentation and deployment instructions
└── images/           # Local optimized bakery photographs
    ├── hero-bakery.jpg
    ├── about-baker.jpg
    ├── specialty-breads.jpg
    ├── specialty-croissants.jpg
    ├── specialty-cakes.jpg
    ├── specialty-pastries.jpg
    ├── gallery-hearth.jpg
    ├── gallery-cinnamon-rolls.jpg
    ├── gallery-morning-table.jpg
    └── gallery-tarts-macarons.jpg
```

## Customizing Demonstration Details

All business info, prices, reviews, and contact details are easy to edit directly in `index.html`:

- **Business Name & Location**: Search for `Crust & Crumb` and `Coimbatore, Tamil Nadu`.
- **Phone & WhatsApp Link**: Replace `+91 93841 43656` and `919384143656` inside the `tel:` and `wa.me` links.
- **Business Hours**: Update `8:00 AM – 9:00 PM`.
- **Google Maps Embed**: Replace the `src` URL inside the `<iframe title="Crust & Crumb Artisan Bakery Location...">` element with your client's exact Google Maps embed URL.
- **Real Contact Form Submissions**: This static demo validates fields in the browser and **does not send messages**. To receive real inquiries, connect `#contact-form` to a form service such as [Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/), or your own backend API.
- **Reviews & Social Links**: Replace the sample customer reviews and social URLs (`instagram.com`, `facebook.com`, `youtube.com`) with your client's real links before going live.

## Running Locally

Open `index.html` directly in any browser, or run a lightweight local server:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Deploying to GitHub & Vercel

1. **Upload to GitHub**
   ```bash
   cd apnoai-final-nitharsan
   git init
   git add .
   git commit -m "Initial commit: Crust & Crumb Artisan Bakery website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/apnoai-final-nitharsan.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Sign in at [vercel.com](https://vercel.com/) and click **Add New → Project**.
   - Import the `apnoai-final-nitharsan` GitHub repository.
   - Leave Framework Preset as **Other** (no build command or output directory needed).
   - Click **Deploy** — Vercel will publish your static site automatically with HTTPS.

## Browser & Accessibility Notes

- Zero external JavaScript dependencies or CSS frameworks.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`).
- Skip-to-content link, `aria-expanded` mobile drawer state, `aria-modal` lightbox, inline validation error messages, and `prefers-reduced-motion` support.
