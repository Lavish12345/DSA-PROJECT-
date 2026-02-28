# Route Optimization Website

A modern, interactive React website showcasing the Route Optimization System DSA project featuring Dijkstra's Algorithm implementation.

## Features

- 🎨 Modern responsive design with gradient UI
- 🚀 Interactive Dijkstra's Algorithm demo
- 📚 Comprehensive documentation section
- 💻 Code snippets with copy functionality
- 📱 Mobile-friendly interface
- ⚡ Built with Vite for fast development

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with animations
- **Icons**: Lucide React
- **Package Manager**: npm

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Navigation bar
│   ├── Hero.jsx            # Hero section
│   ├── Features.jsx        # Features showcase
│   ├── DijkstraDemo.jsx    # Interactive demo
│   ├── Documentation.jsx   # Documentation section
│   ├── CodeSnippets.jsx    # Code examples
│   ├── Footer.jsx          # Footer
│   └── *.css               # Component styles
├── App.jsx                 # Main app component
├── App.css                 # App styles
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally

## Features

### Hero Section
- Eye-catching introduction
- Call-to-action buttons
- Key statistics display

### Features Section
- 6 key feature cards
- Hover animations
- Responsive grid layout

### Interactive Demo
- Live Dijkstra's Algorithm visualization
- Real-time distance calculation
- Path reconstruction display
- Algorithm statistics

### Documentation
- Comprehensive guides
- Algorithm explanation
- Test cases reference
- Interview preparation

### Code Snippets
- Key implementation highlights
- Copy-to-clipboard functionality
- Implementation ideas explanation

### Footer
- Quick links
- Social media
- Project information

## Responsive Design

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Color Scheme

- Primary: #4CAF50 (Green)
- Background: Gradient(#667eea → #764ba2)
- Accent: White with transparency
- Dark overlay: rgba(0, 0, 0, 0.x)

## Performance

- Vite provides fast HMR (Hot Module Replacement)
- Optimized production build with code splitting
- Lazy loading support
- Responsive images and assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## File Size

- HTML: ~2 KB
- CSS: ~40 KB (minified)
- JS: ~200 KB (minified, with React)

## Customization

### Colors
Edit CSS files to change the color scheme. Look for:
- `#4CAF50` - Primary color
- `#667eea` - Gradient start
- `#764ba2` - Gradient end

### Content
Update content in respective component files:
- `Hero.jsx` - Hero section text
- `Features.jsx` - Features list
- `DijkstraDemo.jsx` - Demo cities and edges
- `Documentation.jsx` - Documentation cards
- `CodeSnippets.jsx` - Code samples

## Deployment

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import project
2. Framework: React
3. Build: `npm run build`
4. Output: `dist`

### GitHub Pages
1. Build: `npm run build`
2. Push `dist` folder to `gh-pages` branch

## Performance Tips

- Enable gzip compression on server
- Use CDN for static assets
- Enable browser caching
- Minify CSS and JavaScript

## Accessible Features

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Mobile touch targets

## Future Enhancements

- [ ] Add dark/light theme toggle
- [ ] Implement user authentication
- [ ] Add blog section
- [ ] Community forum
- [ ] Algorithm comparison visualizer
- [ ] Real-time collaboration demo
- [ ] Video tutorials
- [ ] Performance tracking

## Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Dependencies issues
```bash
rm -rf node_modules
npm install
```

### Build fails
```bash
npm cache clean --force
npm install
npm run build
```

## Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
- Create an issue on GitHub
- Contact via email
- Check documentation

## Credits

- Route Optimization System (DSA Project)
- React & Vite community
- Icons by Lucide React

## Links

- [Route Optimizer DSA Project](../RouteOptimization/)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Dijkstra's Algorithm](../RouteOptimization/ALGORITHM_GUIDE.md)

---

**Version**: 1.0.0  
**Last Updated**: February 17, 2026  
**Status**: Production Ready ✅
