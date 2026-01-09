# Sayonara In One Frame

A nostalgic memory website with beautiful animations and background music.

> "Ketidaksengajaan yang berakhir meninggalkan kisah"

## 🌟 Features

- **Responsive Design** - Works beautifully on mobile and desktop
- **Background Music** - Ambient audio with toggle control
- **Smooth Animations** - Floating card and parallax effects
- **Glassmorphism UI** - Modern, elegant design

## 📁 Project Structure

```
sayonara-nextjs/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Interactive functionality
├── vercel.json         # Vercel deployment config
├── images/             # Image assets
│   ├── main-photo.png  # Main collage image
│   └── bg-*.jpeg       # Background grid images
└── audio/              # Audio files
    └── sayonara.mp3    # Background music
```

## 🚀 Deploy to Vercel

### Method 1: Via GitHub

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

### Method 2: Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

## 🛠️ Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 3000

# Using Node.js (if available)
npx serve
```

Then visit `http://localhost:3000`

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

Personal project - All rights reserved.
