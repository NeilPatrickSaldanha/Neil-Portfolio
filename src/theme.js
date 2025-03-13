// Dark theme - Updated for pure black
export const darkTheme = {
  colors: {
    primary: '#3A86FF',        // Bright blue - energetic, technical
    secondary: '#4CC9F0',      // Light blue - modern, innovative
    dark: '#000000',           // Pure black - deep, professional
    light: '#F1F2F6',          // Light gray - clean, minimal
    background: '#000000',     // Pure black background
    text: '#E0E1DD',           // Off-white text - easier on eyes against dark background
    accent: '#8338EC',         // Purple - creative, problem-solving
    darkAccent: '#000000',     // Pure black for cards/sections (was #1B263B)
    success: '#06D6A0',        // Teal - positive, growth
    warning: '#FF9F1C',        // Orange - attention, alert
  },
  fonts: {
    main: "'Poppins', sans-serif",
    code: "'Fira Code', monospace", // Adding a code font for tech elements
  },
  breakpoints: {
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
  transition: '0.3s ease-in-out',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
  borderRadius: '8px',
  gradients: {
    primary: 'linear-gradient(135deg, #3A86FF 0%, #4CC9F0 100%)',
    accent: 'linear-gradient(135deg, #8338EC 0%, #3A86FF 100%)',
    dark: 'linear-gradient(135deg, #000000 0%, #000000 100%)',
  },
  name: 'dark'
};

// Light theme with original colors (not black)
export const lightTheme = {
  colors: {
    primary: '#3A86FF',
    secondary: '#4CC9F0',
    dark: '#0D1B2A',
    light: '#F1F2F6',
    background: '#0D1B2A',
    text: '#E0E1DD',
    accent: '#8338EC',
    darkAccent: '#1B263B',
    success: '#06D6A0',
    warning: '#FF9F1C',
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
    dark: 'linear-gradient(135deg, #0D1B2A 0%, #1B263B 100%)',
  },
  name: 'light'
};

// Export default theme (dark)
export const theme = darkTheme;