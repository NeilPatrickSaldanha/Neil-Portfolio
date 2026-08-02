// theme.js
export const darkTheme = {
  colors: {
    primary: '#3A86FF',        // Bright blue - energetic, technical
    secondary: '#4CC9F0',      // Light blue - modern, innovative
    dark: '#000000',           // Pure black - deep, professional
    light: '#F1F2F6',          // Light gray - clean, minimal
    background: '#000000',     // Pure black background
    text: '#E0E1DD',           // Off-white text - easier on eyes against dark background
    accent: '#7C3AED',         // Muted violet - used sparingly (code syntax, small flourishes only)
    darkAccent: '#000000',     // Pure black for cards/sections
    success: '#06D6A0',        // Teal - positive, growth
    warning: '#FF9F1C',        // Orange - attention, alert
    testimonialText: '#FFFFFF', // White text for testimonials
    testimonialHeading: '#4CC9F0', // Light blue for testimonial headings
  },
  fonts: {
    main: "'Archivo', sans-serif",
    heading: "'Space Grotesk', sans-serif",
    code: "'Fira Code', monospace",
  },
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
  transition: '0.3s ease-in-out',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
  borderRadius: '8px',
  gradients: {
    primary: 'linear-gradient(135deg, #3A86FF 0%, #4CC9F0 100%)',
    accent: 'linear-gradient(135deg, #3A86FF 0%, #7C3AED 100%)',
    dark: 'linear-gradient(135deg, #000000 0%, #121212 100%)',
  },
  name: 'dark'
};

export const lightTheme = {
  colors: {
    primary: '#005CEF',        // Darkened from #3A86FF to meet WCAG AA (4.5:1) on the light background
    secondary: '#006DA7',      // Darkened from #0077B6 to meet WCAG AA (4.5:1) on the light background
    dark: '#333333',           // Near black for strong contrast
    light: '#FFFFFF',          // White
    background: '#FAFAFA',     // Neutral off-white background
    text: '#333333',           // Dark text for light mode
    accent: '#6D28D9',         // Muted violet - used sparingly (code syntax, small flourishes only)
    darkAccent: '#F4F4F5',     // Neutral light gray for cards/sections
    success: '#047659',        // Darkened from #06AA80 to meet WCAG AA (4.5:1) on the light background
    warning: '#9C5500',        // Darkened from #E67E00 to meet WCAG AA (4.5:1) on the light background
    testimonialText: '#333333', // Dark text for testimonials
    testimonialHeading: '#006DA7', // Darkened from #0077B6 to meet WCAG AA (4.5:1) on the light background
  },
  fonts: {
    main: "'Archivo', sans-serif",
    heading: "'Space Grotesk', sans-serif",
    code: "'Fira Code', monospace",
  },
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
  transition: '0.3s ease-in-out',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  borderRadius: '8px',
  gradients: {
    primary: 'linear-gradient(135deg, #3A86FF 0%, #4CC9F0 100%)',
    accent: 'linear-gradient(135deg, #005CEF 0%, #6D28D9 100%)',
    dark: 'linear-gradient(135deg, #FAFAFA 0%, #F4F4F5 100%)',
  },
  name: 'light'
};

export const theme = darkTheme;