# Siddhant Gupta - Freelance Portfolio Website

A modern, professional website for Siddhant Gupta, built to attract high-quality clients and showcase expertise in full-stack development.

## 🚀 Quick Start

This is a static website that can be deployed immediately to any web hosting service.

### Local Development

1. **Clone or download the project**
2. **Open `index.html` in your browser** - that's it!

For a local server (optional):
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have it)
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📁 Project Structure

```
fa/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🌐 Deployment

Live domain: **https://codecrafterz.com** (see `CNAME`).

### GitHub Pages (current)
1. Repo Settings → Pages → Deploy from branch `main` / root
2. Custom domain: `codecrafterz.com`, Enforce HTTPS
3. GoDaddy DNS: apex `A` records to GitHub Pages IPs
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153)
   and `www` CNAME to `siddhantgupta385.github.io`

### 2. Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the project folder
3. Your site is live instantly with a custom URL

### 3. Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import from GitHub or upload files
3. Automatic deployment with custom domain support

### 4. Firebase Hosting (Free)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### 5. Any Web Host
Upload all files to your web hosting provider's public folder (usually `public_html` or `www`)

## ✨ Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Performance Optimized**: Fast loading with minimal dependencies
- **SEO Ready**: Proper meta tags and semantic HTML
- **Contact Form**: Integrated mailto functionality
- **Client Testimonials**: Real feedback from completed projects
- **Skills Showcase**: Comprehensive technical expertise display
- **Portfolio Section**: Highlighting successful projects

## 🛠 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox/Grid
- **Vanilla JavaScript**: No frameworks, lightweight and fast
- **Font Awesome**: Professional icons
- **Google Fonts**: Typography (Inter)

## 📧 Contact Configuration

The contact form is configured to send emails to `siddhantgupta385@gmail.com`. To change this:

1. Open `script.js`
2. Find the line with `mailto:siddhantgupta385@gmail.com`
3. Replace with your email address

## 🎨 Customization

### Colors
Main colors are defined in `styles.css`:
- Primary: `#2563eb` (Blue)
- Accent: `#ffd700` (Gold)
- Background: `#f8fafc` (Light Gray)

### Content
- Edit `index.html` to update text content
- Modify testimonials, services, and portfolio items
- Update contact information

### Styling
- All styles are in `styles.css`
- Mobile-first responsive design
- CSS Grid and Flexbox for layouts

## 📊 Analytics (Optional)

To add Google Analytics:

1. Get your GA tracking code
2. Add before closing `</head>` tag in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Mobile Optimization

- Touch-friendly navigation
- Optimized images and fonts
- Fast loading on mobile networks
- Responsive breakpoints at 768px and 480px

## 🚀 Performance

- No external dependencies except fonts and icons
- Optimized images and animations
- Minimal JavaScript for fast loading
- CSS and JS are minification-ready

## 📈 SEO Features

- Semantic HTML structure
- Meta descriptions and titles
- Schema.org markup ready
- Social media meta tags ready
- Fast loading speed

## 🤝 Contributing

This is a client website project. For updates:

1. Test changes locally
2. Ensure responsive design works
3. Verify all links and forms work
4. Deploy to staging before production

## 📞 Support

For technical support or customization requests, contact siddhantgupta385@gmail.com

---

**Built with ❤️ by Siddhant Gupta** 