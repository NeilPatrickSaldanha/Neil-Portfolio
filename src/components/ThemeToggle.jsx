import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const ToggleButton = styled(motion.button)`
  position: fixed;
  bottom: 30px;
  left: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.theme.gradients.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  z-index: 99;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  }
`;

const IconWrapper = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const RippleEffect = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0;
  height: 0;
  border-radius: 50%;
  background: ${props => props.isDarkMode ? '#000000' : '#3A86FF'};
  z-index: -1;
`;

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  
  const handleThemeToggle = () => {
    toggleTheme();
  };

  return (
    <ToggleButton 
      onClick={handleThemeToggle}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait">
        <IconWrapper
          key={isDarkMode ? "moon" : "sun"}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          exit={{ opacity: 0, rotateY: -90 }}
          transition={{ duration: 0.3 }}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </IconWrapper>
      </AnimatePresence>
      
      <RippleEffect
        isDarkMode={isDarkMode}
        key={isDarkMode ? "to-dark" : "to-light"}
        initial={{ width: 0, height: 0, opacity: 1 }}
        animate={{ 
          width: 150, 
          height: 150, 
          opacity: 0 
        }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut" 
        }}
      />
    </ToggleButton>
  );
};

export default ThemeToggle;