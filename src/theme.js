// theme.js
export const darkTheme = {
  colors: {
    primary: '#3A86FF',        // Bright blue - energetic, technical
    secondary: '#4CC9F0',      // Light blue - modern, innovative
    dark: '#000000',           // Pure black - deep, professional
    light: '#F1F2F6',          // Light gray - clean, minimal
    background: '#000000',     // Pure black background
    text: '#E0E1DD',           // Off-white text - easier on eyes against dark background
    accent: '#8338EC',         // Purple - creative, problem-solving
    darkAccent: '#000000',     // Pure black for cards/sections
    success: '#06D6A0',        // Teal - positive, growth
    warning: '#FF9F1C',        // Orange - attention, alert
    testimonialText: '#FFFFFF', // White text for testimonials
    testimonialHeading: '#4CC9F0', // Light blue for testimonial headings
  },
  fonts: {
    main: "'Poppins', sans-serif",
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
    accent: 'linear-gradient(135deg, #8338EC 0%, #3A86FF 100%)',
    dark: 'linear-gradient(135deg, #000000 0%, #121212 100%)',
  },
  name: 'dark'
};

export const lightTheme = {
  colors: {
    primary: '#3A86FF',
    secondary: '#0077B6',      // Darker blue for better contrast on light background
    dark: '#333333',           // Near black for strong contrast
    light: '#FFFFFF',          // White
    background: '#CCEEFF',     // Light, clear blue background
    text: '#333333',           // Dark text for light mode
    accent: '#6930C3',         // Darker purple for light mode
    darkAccent: '#E6F3FF',     // Very light blue for cards/sections
    success: '#06AA80',        // Slightly darker teal
    warning: '#E67E00',        // Darker orange
    testimonialText: '#333333', // Dark text for testimonials
    testimonialHeading: '#0077B6', // Darker blue for testimonial headings
  },
  fonts: {
    main: "'Poppins', sans-serif",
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
    accent: 'linear-gradient(135deg, #6930C3 0%, #3A86FF 100%)',
    dark: 'linear-gradient(135deg, #CCEEFF 0%, #E6F3FF 100%)',
  },
  name: 'light'
};

export const theme = darkTheme;