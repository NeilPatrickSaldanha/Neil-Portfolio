import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html, body {
    font-family: ${props => props.theme.fonts.main};
    background-color: ${props => props.theme.name === 'light' ? '#D1E8FA' : props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    line-height: 1.6;
    position: relative;
    min-height: 100vh;
    width: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  #root {
    position: relative;
    isolation: isolate;
    min-height: 100vh;
    width: 100%;
    overflow-y: auto;
    overflow-x: hidden;
    background-color: ${props => props.theme.name === 'light' ? '#D1E8FA' : 'inherit'};
    background-image: ${props => props.theme.name === 'light' 
      ? 'none' 
      : `radial-gradient(circle at 20% 30%, rgba(60, 201, 240, 0.03) 0%, transparent 25%),
         radial-gradient(circle at 80% 70%, rgba(131, 56, 236, 0.03) 0%, transparent 25%)`
    };
    
    &::before {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: ${props => props.theme.name === 'light' 
        ? 'none' 
        : `linear-gradient(to right, rgba(60, 201, 240, 0.03) 1px, transparent 1px),
           linear-gradient(to bottom, rgba(60, 201, 240, 0.03) 1px, transparent 1px)`
      };
      background-size: ${props => props.theme.name === 'light' ? 'auto' : '20px 20px'};
      z-index: -1;
    }
  }
  
  /* Custom Global Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }
  
  ::-webkit-scrollbar-track {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 100%)' 
      : 'linear-gradient(180deg, #0D1B2A 0%, #1B263B 100%)'
    };
    border-radius: 10px;
    border: 1px solid ${props => props.theme.name === 'light' 
      ? 'rgba(25, 118, 210, 0.1)' 
      : 'rgba(58, 134, 255, 0.1)'
    };
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1976D2 0%, #1565C0 50%, #0D47A1 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #3A86FF 50%, #1976D2 100%)'
    };
    border-radius: 10px;
    border: 2px solid ${props => props.theme.name === 'light' 
      ? '#E3F2FD' 
      : '#1B263B'
    };
    box-shadow: ${props => props.theme.name === 'light' 
      ? '0 2px 8px rgba(25, 118, 210, 0.3)' 
      : '0 2px 8px rgba(58, 134, 255, 0.3)'
    };
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1565C0 0%, #0D47A1 50%, #01579B 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #3A86FF 50%, #2196F3 100%)'
    };
    box-shadow: ${props => props.theme.name === 'light' 
      ? '0 4px 12px rgba(25, 118, 210, 0.4)' 
      : '0 4px 12px rgba(58, 134, 255, 0.4)'
    };
    transform: scale(1.05);
  }
  
  ::-webkit-scrollbar-thumb:active {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #0D47A1 0%, #01579B 100%)' 
      : 'linear-gradient(180deg, #2196F3 0%, #1976D2 100%)'
    };
  }
  
  ::-webkit-scrollbar-corner {
    background: ${props => props.theme.name === 'light' 
      ? '#E3F2FD' 
      : '#1B263B'
    };
  }
  
  a {
    text-decoration: none;
    color: ${props => props.theme.colors.primary};
    transition: ${props => props.theme.transition};
    
    &:hover {
      color: ${props => props.theme.colors.secondary};
    }
  }
  
  button {
    cursor: pointer;
    background: ${props => props.theme.gradients.primary};
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: ${props => props.theme.borderRadius};
    font-family: ${props => props.theme.fonts.main};
    transition: ${props => props.theme.transition};
    
    &:hover {
      box-shadow: 0 0 15px rgba(58, 134, 255, 0.5);
      transform: translateY(-2px);
    }
  }
  
  section {
    padding: 80px 0;
    background: transparent;
  }
  
  h1, h2, h3, h4, h5, h6 {
    margin-bottom: 1rem;
    font-weight: 600;
    color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  }
  
  p {
    margin-bottom: 1rem;
    color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : 'rgba(224, 225, 221, 0.9)'};
  }
  
  .container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  /* Custom scrollbar for specific scrollable content */
  .scrollable-content::-webkit-scrollbar {
    width: 10px;
  }
  
  .scrollable-content::-webkit-scrollbar-track {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 100%)' 
      : 'linear-gradient(180deg, #0D1B2A 0%, #1B263B 100%)'
    };
    border-radius: 8px;
  }
  
  .scrollable-content::-webkit-scrollbar-thumb {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1976D2 0%, #1565C0 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #3A86FF 100%)'
    };
    border-radius: 8px;
    border: 1px solid ${props => props.theme.name === 'light' 
      ? '#E3F2FD' 
      : '#1B263B'
    };
  }
  
  .scrollable-content::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1565C0 0%, #0D47A1 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #2196F3 100%)'
    };
  }
  
  /* Selection styling */
  ::selection {
    background: ${props => props.theme.colors.accent};
    color: ${props => props.theme.colors.light};
  }
  
  /* Code block styling for tech feel */
  code {
    font-family: ${props => props.theme.fonts.code};
    background-color: ${props => props.theme.name === 'light' ? 'rgba(13, 27, 42, 0.1)' : 'rgba(27, 38, 59, 0.7)'};
    color: ${props => props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary};
    padding: 0.2em 0.4em;
    border-radius: 4px;
    font-size: 0.9em;
  }
  
  /* Transition for theme toggle - simplified with longer duration */
  div, nav, section, footer, header, aside, main, article {
    transition: background-color 1.2s ease, 
                border-color 1.2s ease, 
                color 1.2s ease,
                box-shadow 1.2s ease;
  }
  
  /* App container styling */
  .App {
    min-height: 100vh;
    width: 100%;
    overflow-y: auto;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
  }
  
  /* Make main content area flexible to push footer to bottom */
  .App > div:not(nav):not(footer) {
    flex: 1;
  }
`;