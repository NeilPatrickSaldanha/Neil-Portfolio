import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: ${props => props.theme.fonts.main};
    background-color: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    line-height: 1.6;
    position: relative;
    overflow-x: hidden;
    min-height: 100vh;
    transition: background-color 1.2s ease, color 1.2s ease;
  }
  
  /* Tech background with grid lines */
  #root {
    position: relative;
    isolation: isolate;
    background-image: 
      radial-gradient(circle at 20% 30%, rgba(60, 201, 240, 0.03) 0%, transparent 25%),
      radial-gradient(circle at 80% 70%, rgba(131, 56, 236, 0.03) 0%, transparent 25%);
    
    &::before {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        linear-gradient(to right, rgba(60, 201, 240, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(60, 201, 240, 0.03) 1px, transparent 1px);
      background-size: 20px 20px;
      z-index: -1;
    }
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
  }
  
  h1, h2, h3, h4, h5, h6 {
    margin-bottom: 1rem;
    font-weight: 600;
    color: ${props => props.theme.colors.light};
    transition: color 1.2s ease;
  }
  
  p {
    margin-bottom: 1rem;
    transition: color 1.2s ease;
  }
  
  .container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 10px;
  }
  
  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.darkAccent};
    transition: background-color 1.2s ease;
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.primary};
    border-radius: 5px;
    transition: background-color 1.2s ease;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.secondary};
  }
  
  /* Selection styling */
  ::selection {
    background: ${props => props.theme.colors.accent};
    color: ${props => props.theme.colors.light};
  }
  
  /* Code block styling for tech feel */
  code {
    font-family: ${props => props.theme.fonts.code};
    background-color: rgba(27, 38, 59, 0.7);
    color: ${props => props.theme.colors.secondary};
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
`;