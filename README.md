# 🚀 Animated Portfolio Website

A modern, responsive, and highly animated portfolio website built with HTML5, CSS3, JavaScript, and enhanced with cutting-edge animations, 3D effects, and interactive elements.

## ✨ Features

### 🎨 Visual Effects
- **Custom Animated Cursor** - Interactive cursor with smooth following effect
- **Particle.js Background** - Dynamic animated particles with mouse interaction
- **3D Tilt Effects** - Project cards with 3D hover animations
- **Floating Elements** - Animated floating cards in hero section
- **Smooth Scroll Animations** - AOS (Animate On Scroll) library integration
- **Typewriter Effect** - Dynamic text typing animation for skills/roles
- **Glass Morphism** - Modern frosted glass navigation bar
- **Gradient Animations** - Animated gradient backgrounds and text

### 📱 Responsive Design
- **Mobile-First Approach** - Optimized for all device sizes
- **Hamburger Menu** - Animated mobile navigation
- **Flexible Grid Layouts** - CSS Grid and Flexbox for perfect layouts
- **Touch-Friendly** - Optimized for touch interactions

### 🎯 Interactive Elements
- **Dynamic Navigation** - Auto-highlighting active sections
- **Scroll Progress Indicator** - Visual scroll progress bar
- **Form Animations** - Animated contact form with validation
- **Counter Animations** - Animated statistics counters
- **Skill Level Bars** - Animated progress bars for technical skills
- **Project Hover Effects** - Interactive project showcases

### 🛠️ Technical Features
- **Vanilla JavaScript** - No framework dependencies for core functionality
- **CSS Custom Properties** - Modern CSS variables for theming
- **CSS Grid & Flexbox** - Modern layout techniques
- **Intersection Observer API** - Efficient scroll-based animations
- **Local Storage** - Theme and preference persistence
- **SEO Optimized** - Semantic HTML structure

## 🏗️ Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # Main stylesheet with animations
├── script.js          # JavaScript functionality
├── package.json       # Node.js dependencies
└── README.md          # Documentation
```

## 🚦 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for development server)

### Installation

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/amitshofficial/myportfolio.git
   cd myportfolio
   ```

2. **Install dependencies (optional)**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   # or
   npm run dev
   ```

4. **Open in browser**
   - If using development server: `http://localhost:3000`
   - Or simply open `index.html` in your browser

## 🎨 Customization

### Personal Information
Edit the following in `index.html`:
- Name and title in the hero section
- About me description
- Skills and technologies
- Project information
- Contact details

### Styling
Modify `styles.css`:
- Color scheme in CSS custom properties (`:root`)
- Animation durations and effects
- Layout and spacing
- Typography

### Animations
Customize animations in `script.js`:
- Typewriter text and speed
- Particle.js configuration
- Scroll animation triggers
- 3D effect parameters

## 🎭 Animation Showcase

### Hero Section Animations
- **Text Reveal Animation** - Sequential text appearance
- **Typewriter Effect** - Dynamic role/skill typing
- **Floating Cards** - Technology icons with physics
- **Profile Image Float** - Subtle floating animation
- **Scroll Indicator** - Animated mouse scroll guide

### Section Transitions
- **Fade In Up** - Elements slide up as they enter viewport
- **Counter Animation** - Numbers count up from zero
- **Skill Bars** - Progress bars animate to skill level
- **Card Hover Effects** - 3D rotation and scale effects

### Interactive Elements
- **Custom Cursor** - Follows mouse with easing
- **Navigation Highlighting** - Active section indication
- **Form Feedback** - Real-time validation and submission feedback
- **Scroll Progress** - Visual page progress indicator

## 🎯 Performance Features

- **Lazy Loading** - Images and animations load when needed
- **Debounced Scroll Events** - Optimized scroll performance
- **CSS Transforms** - GPU-accelerated animations
- **Intersection Observer** - Efficient viewport detection
- **Minimal Dependencies** - Lightweight external libraries

## 🌐 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ⚠️ Internet Explorer (not supported)

## 📊 Technologies Used

### Frontend Core
- **HTML5** - Semantic markup
- **CSS3** - Modern styling and animations
- **JavaScript ES6+** - Interactive functionality

### Animation Libraries
- **Particles.js** - Particle background effects
- **AOS (Animate On Scroll)** - Scroll-based animations

### Development Tools
- **Live Server** - Development server
- **HTTP Server** - Static file serving

### CSS Features
- **CSS Grid** - Modern layout system
- **Flexbox** - Flexible layouts
- **Custom Properties** - CSS variables
- **Transforms & Transitions** - Smooth animations
- **Media Queries** - Responsive design

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select source branch (usually `main` or `gh-pages`)

### Netlify
1. Connect GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `./`

### Vercel
1. Import project from GitHub
2. Configure build settings
3. Deploy automatically

## 🎨 Color Scheme

The portfolio uses a modern color palette:
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#ec4899` (Pink)
- **Accent**: `#f59e0b` (Amber)
- **Text**: `#1f2937` (Gray-800)
- **Background**: `#ffffff` (White)

## 🔧 Configuration

### Particles.js Settings
```javascript
// Customize particle behavior in script.js
particles: {
    number: { value: 80 },
    color: { value: '#ffffff' },
    shape: { type: 'circle' },
    // ... more settings
}
```

### Animation Timing
```css
/* Customize animation durations in styles.css */
:root {
    --animation-fast: 0.3s;
    --animation-normal: 0.6s;
    --animation-slow: 1s;
}
```

## 📝 Content Guidelines

### Images
- Use high-quality images (at least 300x300 for profile)
- Optimize for web (WebP format recommended)
- Include alt text for accessibility

### Text Content
- Keep descriptions concise and engaging
- Use action-oriented language
- Include relevant keywords for SEO

### Projects
- Showcase your best 3-6 projects
- Include live demos and source code links
- Highlight technologies used

## 🐛 Common Issues

### Performance
- **Slow animations**: Reduce particle count or animation complexity
- **Large images**: Compress and optimize images
- **Memory usage**: Limit concurrent animations

### Compatibility
- **Mobile scrolling**: Test touch interactions thoroughly
- **Older browsers**: Provide fallbacks for modern CSS features
- **Screen readers**: Ensure proper ARIA labels

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Particles.js** - For the amazing particle effects
- **AOS Library** - For smooth scroll animations
- **Font Awesome** - For the icon set
- **Google Fonts** - For the beautiful typography
- **Unsplash** - For placeholder images

## 📞 Support

If you have any questions or need help customizing the portfolio:
- Open an issue on GitHub
- Contact: amitshofficial@gmail.com
- Follow on Instagram: @amitshofficial

---

⭐ **Star this repository if it helped you create an amazing portfolio!**

Made with ❤️ and lots of ☕
