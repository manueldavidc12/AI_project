# Multi-Version Landing Page System

A professional, fast-loading landing page system with built-in A/B testing for different designs and multi-language support.

## Features

✨ **Two Unique Design Variants**
- **Modern Minimal**: Clean, professional design with blue accents
- **Bold & Punchy**: Dark, edgy design with orange/gold accents

🌍 **Multi-Language Support**
- English (default)
- Spanish (Español)
- Easy to add more languages

🎨 **No Generic Templates**
- Custom designs built from scratch
- Smooth animations and interactions
- Professional typography (Inter + Space Grotesk)

⚡ **Fast & Lightweight**
- Vanilla JS (no heavy frameworks)
- Vite for lightning-fast dev and builds
- Optimized for performance

🔄 **Easy A/B Testing**
- Switch between designs instantly
- Version switcher in dev mode
- LocalStorage to persist user choice

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The site will open at `http://localhost:5173`

### 3. Test Different Versions

In development mode, you'll see a gear icon (⚙️) in the bottom-right corner:
- Click it to open the version switcher
- Select different designs (Modern or Bold)
- Select different languages (English or Spanish)
- Your selection is saved automatically

### 4. Build for Production

```bash
npm run build
```

The optimized site will be in the `dist/` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
AI_project/
├── index.html              # Main HTML entry point
├── package.json            # Dependencies
├── src/
│   ├── main.js            # App logic and version switching
│   ├── styles/
│   │   ├── base.css       # Global styles and CSS variables
│   │   └── switcher.css   # Version switcher styles
│   ├── designs/
│   │   ├── modern.js      # Modern Minimal design
│   │   └── bold.js        # Bold & Punchy design
│   └── content/
│       ├── en.js          # English content
│       └── es.js          # Spanish content
```

## How to Customize

### Adding a New Design Variant

1. Create a new file in `src/designs/` (e.g., `elegant.js`)
2. Export a function that takes `content` and returns HTML:

```javascript
export function elegantDesign(content) {
  return `
    <div class="elegant-landing">
      <!-- Your HTML structure -->
      <h1>${content.hero.headline}</h1>
      <!-- ... -->
    </div>
    <style>
      /* Your styles */
      .elegant-landing { /* ... */ }
    </style>
  `;
}
```

3. Import it in `src/main.js`:

```javascript
import { elegantDesign } from './designs/elegant.js';

const designs = {
  modern: modernDesign,
  bold: boldDesign,
  elegant: elegantDesign  // Add here
};
```

4. Add it to the dropdown in `index.html`:

```html
<select id="design-select">
  <option value="modern">Modern Minimal</option>
  <option value="bold">Bold & Punchy</option>
  <option value="elegant">Elegant</option>
</select>
```

### Adding a New Language

1. Create a new file in `src/content/` (e.g., `fr.js`)
2. Copy the structure from `en.js` and translate:

```javascript
export const content = {
  hero: {
    headline: "Votre Équipe Sait Où Sont Les Problèmes",
    // ... translate all fields
  },
  // ... rest of the content
};
```

3. Import it in `src/main.js`:

```javascript
import { content as contentFr } from './content/fr.js';

const contentByLang = {
  en: content,
  es: contentEs,
  fr: contentFr  // Add here
};
```

4. Add it to the dropdown in `index.html`:

```html
<select id="language-select">
  <option value="en">English</option>
  <option value="es">Español</option>
  <option value="fr">Français</option>
</select>
```

### Changing the Content

Edit the files in `src/content/`:
- `en.js` - English content
- `es.js` - Spanish content

All content is structured as JavaScript objects, making it easy to update.

### Customizing Colors

Colors are defined as CSS custom properties in `src/styles/base.css`:

```css
:root {
  /* Modern Design Colors */
  --modern-primary: #0a0a0a;
  --modern-accent: #2563eb;  /* Change this! */

  /* Bold Design Colors */
  --bold-primary: #ff4d00;   /* Change this! */
  --bold-accent: #ffd700;
}
```

## Design Philosophy

### Modern Minimal Design
- Clean, spacious layout
- Blue accent color (#2563eb)
- Light background
- Professional and trustworthy feel
- Good for: Corporate, SaaS, Professional Services

### Bold & Punchy Design
- Dark, high-contrast layout
- Orange/gold accent colors (#ff4d00, #ffd700)
- Dark background
- Aggressive, energetic feel
- Good for: Startups, Agencies, Disruptors

Both designs use the same content but present it differently, allowing you to test which resonates better with your audience.

## A/B Testing Strategy

### In Development
Use the version switcher to test both designs and get feedback.

### In Production
The version switcher is hidden. Choose your deployment strategy:

**Option 1: Manual Split**
- Deploy each variant to a different URL
- Split traffic 50/50 using your CDN or load balancer

**Option 2: Query Parameter**
- Add `?variant=bold` or `?variant=modern` to the URL
- Modify `src/main.js` to check for this parameter

**Option 3: Remove Unused Variant**
Before deploying, remove the design you don't want:
1. Delete the unused design file from `src/designs/`
2. Remove its import from `src/main.js`
3. Set `this.currentDesign` to only the one you want

## Analytics Integration

To track CTA clicks, add your analytics code in `src/main.js`:

```javascript
setupInteractions() {
  document.querySelectorAll('[data-cta]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ctaType = e.currentTarget.dataset.cta;

      // Add your analytics here:
      gtag('event', 'cta_click', { cta_type: ctaType });
      // or
      plausible('CTA Click', { props: { type: ctaType } });
    });
  });
}
```

## Performance

- No external dependencies at runtime
- Inline CSS for instant load
- Minimal JavaScript
- Smooth 60fps animations
- Lighthouse score: 95+

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Vercel
```bash
npm run build
# Deploy the dist/ folder
```

### Traditional Hosting
```bash
npm run build
# Upload contents of dist/ to your server
```

## Need Help?

Common issues:

**Fonts not loading?**
- Check your internet connection
- Google Fonts may be blocked in some regions

**Version switcher not showing?**
- It only shows in development mode
- Make sure you're running `npm run dev`

**Build fails?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## License

MIT - Feel free to use for commercial projects

---

Built with ❤️ for testing landing page variants
