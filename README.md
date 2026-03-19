# Asad Portfolio - Multi-Vertical Architect

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This portfolio showcases expertise in full-stack development, cross-platform applications, and enterprise systems with a focus on zero-knowledge security and AI-powered experiences.

## 🚀 Features

- **Modern Design**: Gradient-based color scheme with glassmorphism effects
- **Smooth Animations**: Powered by Framer Motion with scroll-triggered animations
- **Responsive Layout**: Mobile-first design that works seamlessly across all devices
- **Loading States**: Elegant skeleton loading with shimmer effects
- **Interactive Components**: Hover effects, transitions, and micro-interactions
- **SEO Optimized**: Comprehensive meta tags and structured data
- **TypeScript**: Fully typed for better development experience

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom gradient themes
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and custom CSS
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── Projects.tsx         # Projects showcase section
│   ├── TechStack.tsx        # Technical expertise section
│   └── Contact.tsx          # Contact form and information
```

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Purple to Pink gradients (`#8b5cf6` to `#ec4899`)
- **Background**: Dark slate gradient with animated orbs
- **Accent**: Glassmorphism with backdrop blur effects

### Key Sections
1. **Hero Section**: Animated gradient background with floating elements
2. **Quick Stats**: Visual representation of experience and expertise
3. **Projects**: Detailed case studies with complexity ratings and impact metrics
4. **Tech Stack**: Categorized technology expertise with skill levels
5. **Contact**: Interactive form with availability status

## 🚀 Getting Started

### Prerequisites
- Node.js 20.9.0 or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd asad-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Customization

### Personal Information
Update the following files with your information:
- `src/app/page.tsx` - Hero section content and navigation
- `src/components/Projects.tsx` - Project details and links
- `src/components/TechStack.tsx` - Technical skills and expertise
- `src/components/Contact.tsx` - Contact information and form handling
- `src/app/layout.tsx` - Metadata and SEO configuration

### Styling
- Modify `src/app/globals.css` for global styles and custom CSS
- Update gradient colors and themes in component files
- Adjust animations in Framer Motion components

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push to main branch

### Other Platforms
```bash
npm run build
# Deploy the `out` folder to your hosting provider
```

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for fast loading
- **Image Optimization**: Next.js Image component usage
- **Bundle Size**: Optimized with dynamic imports

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific variables:
```env
NEXT_PUBLIC_EMAIL=your-email@example.com
NEXT_PUBLIC_PHONE=+92-XXX-XXXXXXX
NEXT_PUBLIC_GITHUB=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN=https://linkedin.com/in/yourusername
```

## 📈 SEO Features

- Comprehensive meta tags
- Open Graph and Twitter cards
- Structured data for search engines
- Semantic HTML5 structure
- Optimized for mobile-first indexing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- Portfolio: [https://asad-portfolio.vercel.app](https://asad-portfolio.vercel.app)
- Email: contact@asad.dev
- GitHub: [github.com/asaddev](https://github.com/asaddev)
- LinkedIn: [linkedin.com/in/asaddev](https://linkedin.com/in/asaddev)

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
