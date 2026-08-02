import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const ToggleContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: ${props => props.navbar ? 'relative' : 'fixed'};
  bottom: ${props => props.navbar ? 'auto' : '30px'};
  left: ${props => props.navbar ? 'auto' : '30px'};
  z-index: ${props => props.navbar ? 'auto' : '99'};
`;

const ToggleButton = styled.button`
  width: ${props => props.navbar ? '35px' : '50px'};
  height: ${props => props.navbar ? '35px' : '50px'};
  border-radius: 50%;
  background: ${props => props.theme.gradients.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  box-shadow: ${props => props.theme.name === 'light' 
    ? '0 5px 15px rgba(30, 111, 234, 0.25)' 
    : '0 5px 15px rgba(0, 0, 0, 0.2)'
  };
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.name === 'light' 
      ? '0 8px 20px rgba(30, 111, 234, 0.3)' 
      : '0 8px 20px rgba(0, 0, 0, 0.3)'
    };
  }
`;

const ToggleLabel = styled.span`
  margin-top: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  color: ${props => props.theme.name === 'light' 
    ? props.theme.colors.dark 
    : props.theme.colors.light
  };
  background-color: ${props => props.theme.name === 'light' 
    ? 'rgba(232, 243, 255, 0.8)' 
    : 'rgba(13, 27, 42, 0.8)'
  };
  padding: 4px 10px;
  border-radius: 15px;
  box-shadow: ${props => props.theme.name === 'light' 
    ? '0 3px 10px rgba(0, 0, 0, 0.1)' 
    : '0 3px 10px rgba(0, 0, 0, 0.2)'
  };
`;

const IconWrapper = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  
  return (
    <ToggleContainer>
      <ToggleButton 
        onClick={toggleTheme}
        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        <AnimatePresence mode="wait">
          <IconWrapper
            key={isDarkMode ? "moon" : "sun"}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </IconWrapper>
        </AnimatePresence>
      </ToggleButton>
      <ToggleLabel>
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </ToggleLabel>
    </ToggleContainer>
  );
};

export default ThemeToggle;