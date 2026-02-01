# Alex Render - 3D Generalist Portfolio Website

A modern, cinematic portfolio website designed for 3D artists and visual creators. Built with clean HTML, CSS, and JavaScript with smooth animations and responsive design.

## 🎨 Features

### Completed Features

- **Multi-page Structure**
  - Home page with hero section, featured work, skills, and client marquee
  - Portfolio page with filterable project grid (by category)
  - Project Detail template with dynamic content loading
  - Showreel page with video player and breakdown reels
  - About page with skills, timeline, and achievements
  - Contact page with form and FAQ accordion

- **Dark Cinematic Theme**
  - Deep dark backgrounds with purple accent colors
  - Gradient effects and glow animations
  - Cinematic typography with Space Grotesk and Inter fonts

- **Smooth Animations**
  - Custom cursor with follower effect
  - Page loader animation
  - Scroll-triggered reveal animations
  - Hover effects on cards and buttons
  - Parallax effects on hero shapes
  - Floating 3D cube in hero section
  - Particle effects in hero background

- **Interactive Elements**
  - Portfolio filter with category buttons
  - Image lightbox gallery with keyboard navigation
  - Video modal for showreel playback
  - FAQ accordion
  - Contact form with validation

- **Responsive Design**
  - Mobile-first approach
  - Hamburger menu for mobile navigation
  - Fluid typography and spacing
  - Optimized layouts for all screen sizes

## 📁 Project Structure

```
├── index.html              # Home page
├── portfolio.html          # Portfolio with filterable grid
├── project-detail.html     # Project detail template
├── showreel.html           # Showreel & breakdown videos
├── about.html              # About & skills page
├── contact.html            # Contact form & FAQ
├── css/
│   └── style.css           # Main stylesheet (52KB)
├── js/
│   ├── main.js             # Main JavaScript
│   └── project-detail.js   # Project data & dynamic loading
└── README.md               # Documentation
```

## 🔗 Page URLs & Entry Points

| Page | Path | Description |
|------|------|-------------|
| Home | `/index.html` | Landing page with hero and featured work |
| Portfolio | `/portfolio.html` | Filterable project grid |
| Project Detail | `/project-detail.html?project={id}` | Dynamic project pages |
| Showreel | `/showreel.html` | Video showreel and breakdowns |
| About | `/about.html` | Bio, skills, experience, awards |
| Contact | `/contact.html` | Contact form and FAQ |

### Project Detail URL Parameters

The project detail page loads content dynamically based on the `project` query parameter:

- `/project-detail.html?project=cyberpunk-city`
- `/project-detail.html?project=mech-warrior`
- `/project-detail.html?project=luxury-watch`
- `/project-detail.html?project=ancient-temple`
- `/project-detail.html?project=particle-storm`
- `/project-detail.html?project=alien-creature`
- `/project-detail.html?project=sports-car`
- `/project-detail.html?project=space-station`
- `/project-detail.html?project=fluid-simulation`
- `/project-detail.html?project=fantasy-knight`
- `/project-detail.html?project=headphones`
- `/project-detail.html?project=underwater-world`

## 🎨 Design System

### Colors

| Variable | Value | Usage |
|----------|-------|-------|
| `--color-bg` | `#0a0a0b` | Main background |
| `--color-surface` | `#18181b` | Cards, surfaces |
| `--color-accent` | `#8b5cf6` | Primary accent (purple) |
| `--color-text` | `#f4f4f5` | Primary text |
| `--color-text-secondary` | `#a1a1aa` | Secondary text |

### Typography

- **Headings**: Space Grotesk (weights: 300-700)
- **Body**: Inter (weights: 300-600)

### Spacing

- Section padding: `clamp(80px, 10vw, 150px)`
- Container max-width: `1400px`

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Custom properties, Flexbox, Grid, Animations
- **JavaScript** - ES6+, Intersection Observer API
- **Font Awesome 6** - Icons
- **Google Fonts** - Typography

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## ✨ Animation Features

1. **Loading Animation** - Animated logo with progress bar
2. **Custom Cursor** - Dot with smooth follower
3. **Hero Particles** - Floating animated particles
4. **3D Cube** - CSS 3D rotating cube
5. **Scroll Reveals** - Elements fade in on scroll
6. **Hover Effects** - Scale, glow, and color transitions
7. **Page Transitions** - Fade effect between pages
8. **Parallax** - Mouse-following hero shapes

## 🚀 Recommended Next Steps

1. **Backend Integration**
   - Connect contact form to email service (Formspree, EmailJS)
   - Implement actual video embedding with Vimeo/YouTube

2. **CMS Integration**
   - Move project data to a headless CMS (Contentful, Sanity)
   - Add dynamic content management

3. **Performance Optimization**
   - Implement lazy loading for images
   - Add image compression/WebP format
   - Enable service worker for offline support

4. **Additional Features**
   - Blog/News section
   - Dark/Light theme toggle
   - Multi-language support
   - Project filtering by tool/year

5. **Analytics & SEO**
   - Add meta tags and Open Graph
   - Implement Google Analytics
   - Create sitemap.xml

## 📄 License

This project is for portfolio demonstration purposes. Feel free to customize for your own use.

## 👤 Author

Created for Alex Render - 3D Generalist Portfolio

---

*Last updated: 2024*
