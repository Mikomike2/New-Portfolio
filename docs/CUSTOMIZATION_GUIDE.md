# 📚 Complete Customization Guide

## Step-by-Step Instructions for Personalizing Your Portfolio

### 🎯 Priority 1: Essential Information

#### 1. Update Your Name and Title
**File:** `index.html`

Find and replace:
```html
<!-- Line 36-38 -->
<h1 class="hero-title">
    Your Name Here
</h1>

<!-- Line 40-42 -->
<div class="hero-subtitle">
    <span class="typing-text">Your Title</span>
</div>
```

#### 2. Update Contact Email
**File:** `index.html`

Find and replace:
```html
<!-- Line ~330 -->
<a href="mailto:your.email@example.com">your.email@example.com</a>
```

Replace with your actual email address.

#### 3. Update Social Media Links
**File:** `index.html`

Find these lines and add your profiles:
```html
<!-- Hero Section Social Links (Line ~70) -->
<a href="https://linkedin.com/in/yourprofile" target="_blank">
<a href="https://github.com/yourprofile" target="_blank">
<a href="https://twitter.com/yourhandle" target="_blank">
```

Replace all `#` or placeholder URLs with your actual social media profiles.



### 🎨 Priority 2: Visual Branding

#### 1. Change Color Scheme
**File:** `style.css` (Lines 15-22)

```css
:root {
    /* Change these colors to match your brand */
    --primary-color: #6366f1;     /* Main brand color */
    --primary-dark: #4f46e5;      /* Darker shade */
    --primary-light: #818cf8;     /* Lighter shade */
    --secondary-color: #ec4899;   /* Accent color */
    --accent-color: #f59e0b;      /* Highlight color */
}
```

**Pro Tip:** Use [Coolors.co](https://coolors.co/) to generate a professional color palette.

#### 2. Replace Profile Images

**Images to replace:**
1. `mike2.png` - Hero section (main profile picture)
   - Recommended size: 500x500px
   - Format: PNG with transparent background (optional)

2. `mike3.jpg` - About section
   - Recommended size: 500x600px
   - Format: JPG
   - Should be professional but friendly

**Image Optimization Tips:**
- Use high-quality images
- Compress images using [TinyPNG](https://tinypng.com/)
- Maintain aspect ratio
- Use consistent style across all images

#### 3. Update Project Images

Replace `wr1.jpg` through `wr6.jpg` with screenshots of your actual projects:
- Recommended size: 800x600px
- Show the most impressive features
- Use mockups for better presentation ([Mockuphone](https://mockuphone.com/))



### ✍️ Priority 3: Content Updates

#### 1. About Section
**File:** `index.html` (Around line 150)

Replace the sample text with your own story:
```html
<p class="about-text">
    Write about your journey as a developer.
    What drives you? What makes you unique?
</p>
```

**Tips for writing:**
- Keep it authentic and personal
- Focus on what makes you unique
- Mention 2-3 key achievements
- Show passion for development
- Keep it concise (2-3 paragraphs max)

#### 2. Skills Section
**File:** `index.html` (Around line 190)

Update the skills to match your expertise:
```html
<div class="skill-item">
    <i class='bx bxl-react'></i>
    <span>React</span>
</div>
```

**To add more skills:**
1. Find icons at [Boxicons](https://boxicons.com/)
2. Copy the icon code
3. Add a new skill-item div
4. Update the text

**Example:**
```html
<div class="skill-item">
    <i class='bx bxl-python'></i>
    <span>Python</span>
</div>
```

#### 3. Projects Section
**File:** `index.html` (Around line 250)

For each project, update:
- Project image
- Technology tags
- Title
- Description
- Links (live demo and GitHub)

**Example:**
```html
<div class="project-card">
    <div class="project-image">
        <img src="your-project-image.jpg" alt="Project Name">
        <div class="project-overlay">
            <div class="project-actions">
                <a href="https://live-demo-url.com" class="action-btn">
                    <i class='bx bx-link-external'></i>
                </a>
                <a href="https://github.com/you/project" class="action-btn">
                    <i class='bx bxl-github'></i>
                </a>
            </div>
        </div>
    </div>
    <div class="project-content">
        <div class="project-tags">
            <span class="tag">Tech1</span>
            <span class="tag">Tech2</span>
        </div>
        <h3 class="project-title">Your Project Name</h3>
        <p class="project-description">
            Describe what the project does and your role in it
        </p>
    </div>
</div>
```



#### 4. Statistics Section
**File:** `index.html` (Around line 110)

Update the numbers to reflect your experience:
```html
<h3 class="stat-number" data-target="20">0</h3>
```

Change the `data-target` value to your actual numbers:
- Projects completed
- Happy clients
- Years of experience
- Code commits (check your GitHub)

#### 5. Testimonials
**File:** `index.html` (Around line 360)

**Option A:** Keep and customize with real testimonials
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="quote-icon">
            <i class='bx bxs-quote-alt-left'></i>
        </div>
        <div class="rating">
            <!-- 5 stars for rating -->
            <i class='bx bxs-star'></i>
            <i class='bx bxs-star'></i>
            <i class='bx bxs-star'></i>
            <i class='bx bxs-star'></i>
            <i class='bx bxs-star'></i>
        </div>
    </div>
    <p class="testimonial-text">
        "Add the testimonial quote here"
    </p>
    <div class="client-info">
        <div class="client-details">
            <h4 class="client-name">Client Name</h4>
            <span class="client-position">Position, Company</span>
        </div>
    </div>
</div>
```

**Option B:** Remove testimonials section entirely if you don't have them yet
- Delete the entire `<section class="testimonials">` block
- You can add it back later when you have real testimonials



### 📧 Priority 4: Contact Form Setup

#### Setting up Formspree (FREE)

1. **Go to [Formspree.io](https://formspree.io/)**
2. **Sign up for a free account**
3. **Create a new form**
4. **Copy your form endpoint** (looks like `https://formspree.io/f/xpwqjbwa`)
5. **Update your form action in `index.html`:**

```html
<!-- Find this line (around line 450) -->
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact-form">
```

Replace `YOUR_FORM_ID` with your actual form ID.

**That's it!** Your contact form will now send emails directly to your inbox.

**Testing:**
1. Fill out the form on your website
2. Submit it
3. Check your email
4. Click the confirmation link (first time only)
5. All future submissions come directly to your email

### 📄 Priority 5: Resume/CV

#### 1. Add Your Resume
Replace `Personal Portfolio.pdf` with your own resume file.

**Tips:**
- Keep the same filename OR update the link in navigation
- Make sure it's updated and professional
- File size should be under 2MB
- Use PDF format (most compatible)

#### 2. Update the Download Link
**File:** `index.html` (Line ~18)

```html
<a href="Your_Resume.pdf" download="Your_Name_CV" class="btn-resume">
    <i class='bx bx-download'></i>
    <span>Resume</span>
</a>
```



### 🔧 Advanced Customizations

#### 1. Change Fonts
**File:** `index.html` (Line ~14)

Currently using:
- Inter (body text)
- Space Grotesk (headings)

**To change:**
1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your fonts
3. Copy the `<link>` tag
4. Replace in the HTML
5. Update CSS variables:

```css
/* style.css */
:root {
    --font-primary: 'Your Font', sans-serif;
    --font-secondary: 'Your Heading Font', sans-serif;
}
```

#### 2. Add More Sections

**Example: Add a Blog Section**

```html
<!-- Add before contact section -->
<section class="blog" id="blog">
    <div class="container">
        <div class="section-header center">
            <span class="section-tag">Blog</span>
            <h2 class="section-title">
                Latest <span class="highlight">Articles</span>
            </h2>
        </div>
        
        <div class="blog-grid">
            <!-- Add blog cards here -->
        </div>
    </div>
</section>
```

Don't forget to:
1. Add navigation link
2. Add CSS styling
3. Update the mobile menu

#### 3. Change Animation Settings
**File:** `script.js` (Around line 190)

```javascript
const sr = ScrollReveal({
    origin: 'bottom',    // Change direction: top, bottom, left, right
    distance: '60px',    // Change distance
    duration: 1000,      // Change speed (milliseconds)
    delay: 200,          // Change delay
    easing: 'ease-in-out', // Change easing
    reset: false         // Set to true to re-animate on scroll up
});
```



### 🌐 SEO Optimization

#### 1. Update Meta Tags
**File:** `index.html` (Lines 5-12)

```html
<title>Your Name - Software Developer | Full Stack Engineer</title>
<meta name="description" content="Your unique value proposition here">
<meta name="keywords" content="Your, Keywords, Here, Separated, By, Commas">
<meta name="author" content="Your Name">

<!-- Open Graph for social media -->
<meta property="og:title" content="Your Name - Software Developer">
<meta property="og:description" content="Your portfolio description">
<meta property="og:image" content="link-to-your-preview-image.jpg">
<meta property="og:url" content="your-portfolio-url.com">
```

#### 2. Create a Sitemap
Create `sitemap.xml` in root folder:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourwebsite.com/</loc>
    <lastmod>2025-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

#### 3. Add robots.txt
Create `robots.txt` in root folder:

```
User-agent: *
Allow: /
Sitemap: https://yourwebsite.com/sitemap.xml
```

### 🚀 Performance Tips

#### 1. Optimize Images Before Upload
- Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
- Aim for under 200KB per image
- Use WebP format for best results

#### 2. Minify CSS and JavaScript (For Production)
- Use [CSS Minifier](https://cssminifier.com/)
- Use [JavaScript Minifier](https://javascript-minifier.com/)
- Or use build tools like Webpack/Vite

#### 3. Enable Caching
Add `.htaccess` file (for Apache servers):

```apache
# Enable caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
</IfModule>
```

