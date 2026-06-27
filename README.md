# Silas Owiti Portfolio Website

Your professional portfolio website is ready to use! You have two versions to choose from.

---

## Option 1: HTML Version (Easiest - No Build Tools Needed)

### File: `silas-portfolio.html`

**This is the quickest way to deploy:**

1. **Download the file** and open it in your browser
2. **Share it online:**
   - Upload to any web hosting service (Netlify, Vercel, GitHub Pages, etc.)
   - Or simply email it to clients/contacts as a standalone file
   - Works perfectly offline too

**To deploy to Netlify (free, 2 minutes):**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/Google
3. Drag and drop `silas-portfolio.html` into the Netlify area
4. Get a live URL instantly
5. (Optional) Custom domain setup available

**To deploy to GitHub Pages (free):**
1. Create a GitHub account if you don't have one
2. Create a new repository named `portfolio`
3. Upload `silas-portfolio.html` and rename it to `index.html`
4. Go to Settings → Pages → Select main branch
5. Your site will be live at `yourname.github.io/portfolio`

---

## Option 2: React Version (Advanced - More Customization)

### File: `silas-portfolio-website.jsx`

**Use this if you want to:**
- Customize colors, fonts, and layout more deeply
- Add interactive features
- Deploy as part of a larger React app
- Host on modern platforms (Vercel, Netlify with Next.js)

**Setup (requires Node.js installed):**

```bash
# Create a new React app
npx create-react-app my-portfolio

# Copy the JSX file
# Replace src/App.js with silas-portfolio-website.jsx content

# Run locally
npm start

# Build for deployment
npm run build

# Deploy to Netlify or Vercel
```

---

## Quick Customization Guide

### Update Your Contact Info

**In HTML version:**
- Find these lines and update:
  - `silasnowitt@gmail.com` → your email
  - `+254 701 348 063` → your phone
  - Portfolio link → your portfolio URL

**In React version:**
- Same locations, just update the values in the JSX

### Change Colors

Main accent color is `#D4AF37` (gold). Find and replace to:
- `#FF6B6B` - Red
- `#4ECDC4` - Teal
- `#FFE66D` - Yellow
- `#95E1D3` - Mint

### Add/Remove Project Cards

**HTML version:**
Copy this block and modify the details:
```html
<div class="project-card">
    <p class="project-category">Category</p>
    <h3 class="project-title">Project Title</h3>
    <p class="project-client">Client Name</p>
    <p class="project-description">Description</p>
    <div class="skills-tags">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
    </div>
</div>
```

**React version:**
Add to the `projects` array.

---

## What's Included

✅ **Hero section** - Professional introduction with CTAs
✅ **Featured work** - 8 project cards showcasing your portfolio
✅ **Client logos** - Shows experience with premium brands
✅ **Skills section** - Organized by category (Creative Direction, Design, Tools, etc.)
✅ **About section** - Brief bio and design philosophy
✅ **Contact CTA** - Email and phone with prominent buttons
✅ **Responsive design** - Works beautifully on mobile, tablet, desktop
✅ **Dark theme** - Modern, professional aesthetic
✅ **Smooth interactions** - Hover effects and transitions

---

## SEO & Meta Tags (HTML Version)

To improve search visibility, update these in the `<head>`:

```html
<meta name="description" content="Art Director & Brand Designer with 10 years building brands across East Africa. Campaign strategy, branding, packaging design, 3D visualization.">
<meta name="keywords" content="art director, brand designer, campaign strategy, branding, packaging design, Nairobi">
```

---

## Deployment Services (Recommended)

### Netlify (Free)
- Upload HTML directly
- Free custom domain
- Automatic SSL certificate
- [Go to Netlify](https://netlify.com)

### Vercel (Free)
- Deploy React version easily
- Blazing fast performance
- GitHub integration
- [Go to Vercel](https://vercel.com)

### GitHub Pages (Free)
- Upload to GitHub repo
- No cost hosting
- Use custom domain
- [Setup Guide](https://pages.github.com)

### Your Own Domain
- GoDaddy, Namecheap, Google Domains for domain
- Pair with any hosting above
- Professional branding

---

## Next Steps

1. **Choose your version** (HTML = easiest, React = most flexible)
2. **Update contact info** with your details
3. **Add your portfolio images** (update the image references)
4. **Deploy** using one of the services above
5. **Share your URL** with clients, employers, agencies
6. **Keep it updated** with new work as you complete projects

---

## Technical Details

**HTML Version:**
- Single file, ~500 lines
- No dependencies
- Works in all modern browsers
- File size: ~45KB

**React Version:**
- Component-based architecture
- Easy to maintain and extend
- Requires build process
- Production bundle: ~50KB (gzipped)

---

## Questions or Need Help?

- **Want to change colors?** Find and replace the hex codes
- **Want different layout?** Update the grid columns in CSS
- **Want to add sections?** Copy existing section blocks and modify
- **Want animations?** The framework supports CSS animations and transitions

---

**Your portfolio is ready to impress.** 🎯

Deploy it today and start getting noticed by premium brands and agencies!
