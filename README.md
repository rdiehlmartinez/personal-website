# Richard Diehl Martinez - Personal Website

A modern, responsive personal website built with Next.js 14, React, and TypeScript.

## 🚀 Features

- **Modern Stack**: Built with Next.js 14 App Router, React 18, and TypeScript
- **Responsive Design**: Beautiful layouts that work on all devices
- **Fast Performance**: Optimized with Next.js static generation and React components
- **Modern UI**: Clean, contemporary design with smooth animations and hover effects
- **SEO Optimized**: Proper metadata and semantic HTML for better search engine visibility
- **Self-Hosted Assets**: Profile photo and resume stored locally for faster loading and full control

## 📁 Project Structure

```
Website/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Header with social links
│   ├── Bio.tsx          # Biography section with Pico highlight
│   ├── Publications.tsx # Publications list
│   └── Footer.tsx       # Footer component
├── public/              # Static assets
│   ├── profile.jpg      # Profile photo
│   └── Resume.pdf       # Resume PDF
├── package.json         # Dependencies
├── next.config.js       # Next.js configuration
└── tsconfig.json        # TypeScript configuration
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The site will be available at `http://localhost:3000` (or `http://localhost:3001` if port 3000 is in use).

### Production

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 Customization

### Updating Content

- **Bio**: Edit `components/Bio.tsx`
  - Update text and links
  - Modify the Pico highlight section
- **Publications**: Modify the `publications` array in `components/Publications.tsx`
  - Add/remove publications
  - Each publication includes: title, authors, venue, venueType, description, link
- **Social Links**: Update links in `components/Header.tsx`
- **Pico Link**: Update the picolm.io link in the Bio component

### Styling

- **Colors & Theme**: Edit CSS variables in `app/globals.css` (`:root` section)
  - Primary colors: Black/white base with blue accent
  - Easy to customize for different color schemes
- **Component Styles**: All styles in `app/globals.css` for simplicity
- **Responsive Breakpoints**: Mobile-first design with breakpoints at 768px and 480px
- **Typography**: Consistent sizing and spacing throughout

### Metadata (SEO)

Update metadata in `app/layout.tsx`:
- Title
- Description
- Keywords
- Open Graph tags

### Updating Assets

To update the profile photo or resume:
1. Replace the files in the `public/` folder:
   - `public/profile.jpg` - Your profile photo (optimized: 120x120px works best)
   - `public/Resume.pdf` - Your resume PDF
2. The Next.js dev server will automatically detect changes
3. For production, rebuild with `npm run build`

## 🎨 Design Features

- **Minimal Design**: Clean black and white aesthetic with subtle accents
- **Typography-Focused**: Clear hierarchy with Inter font
- **Spacious Layout**: Generous whitespace for better readability
- **Pico Highlight**: Featured callout for the Pico framework
- **Simple Interactions**: Understated hover effects and transitions
- **Content-First**: Focus on research and publications

## 📦 Dependencies

- **next**: ^14.0.4 - React framework
- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - React DOM renderer
- **typescript**: ^5.3.3 - Type safety

## 🚀 Deployment

This Next.js app can be deployed to:

- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your git repository
- **AWS/Google Cloud**: Use Docker or serverless functions
- **Static Export**: `npm run build` and deploy the `out/` folder

## 📄 License

© 2024 Richard Diehl Martinez. All rights reserved.

