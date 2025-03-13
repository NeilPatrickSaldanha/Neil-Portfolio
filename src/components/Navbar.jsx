import React, { useState, useEffect, useCallback, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaCode } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const Nav = styled(motion.nav)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${props => props.theme.colors.background};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  box-shadow: ${props => props.scrolled ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none'};
  backdrop-filter: blur(10px);
  border-bottom: ${props => props.scrolled ? `1px solid ${props.theme.colors.primary}30` : 'none'};
  transition: all 1.2s ease;
`;

const Logo = styled(Link)`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 1.2s ease;
  
  .code-icon {
    font-size: 1.1rem;
    color: ${props => props.theme.colors.accent};
    transition: color 1.2s ease;
  }
  
  span.logo-text {
    background: ${props => props.theme.gradients.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    position: relative;
    white-space: nowrap;
    transition: all 1.2s ease;
    
    &::after {
      content: '</>';
      position: absolute;
      top: 0;
      right: -35px;
      font-size: 0.7rem;
      color: ${props => props.theme.colors.secondary};
      opacity: 0.7;
      transition: color 1.2s ease;
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    font-size: 1rem;
  }
`;

const MenuItems = styled.div`
  display: flex;
  transition: all 1.2s ease;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    position: fixed;
    top: 0;
    right: ${props => (props.isOpen ? '0' : '-100%')};
    width: 70%;
    height: 100vh;
    background-color: ${props => props.theme.colors.background};
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: all 0.5s ease;
    box-shadow: ${props => props.isOpen ? '-5px 0 15px rgba(0, 0, 0, 0.3)' : 'none'};
    backdrop-filter: blur(10px);
    z-index: 99;
  }
`;

const MenuItem = styled(Link)`
  margin: 0 1rem;
  font-weight: 500;
  color: ${props => props.active ? props.theme.colors.secondary : props.theme.colors.light};
  position: relative;
  transition: color 1.2s ease;
  
  &::before {
    content: '';
    position: absolute;
    width: ${props => (props.active ? '100%' : '0')};
    height: 2px;
    bottom: -5px;
    left: 0;
    background: ${props => props.theme.gradients.primary};
    transition: width 0.3s ease, background 1.2s ease;
  }
  
  &:hover::before {
    width: 100%;
  }
  
  &:hover {
    color: ${props => props.theme.colors.secondary};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    margin: 1.5rem 0;
    font-size: 1.2rem;
  }
`;

const MenuToggle = styled.div`
  display: none;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 999;
  color: ${props => props.theme.colors.light};
  transition: color 1.2s ease;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: block;
  }
`;

const NavbarGlow = styled.div`
  position: absolute;
  top: -50px;
  left: ${props => props.position || '10%'};
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, ${props => props.color || 'rgba(76, 201, 240, 0.15)'} 0%, transparent 70%);
  border-radius: 50%;
  z-index: -1;
  transition: background 1.2s ease;
`;

const NavIndicator = styled(motion.div)`
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 5px;
  height: 5px;
  background-color: ${props => props.theme.colors.accent};
  border-radius: 50%;
  box-shadow: 0 0 10px ${props => props.theme.colors.accent};
  transition: background-color 1.2s ease, box-shadow 1.2s ease;
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDarkMode } = useContext(ThemeContext);
  
  // Preload components for smoother navigation
  const preloadPage = useCallback((path) => {
    switch(path) {
      case '/about':
        import('../pages/AboutPage');
        break;
      case '/projects':
        import('../pages/ProjectsPage');
        break;
      case '/resume':
        import('../pages/ResumePage');
        break;
      case '/contact':
        import('../pages/ContactPage');
        break;
      default:
        import('../pages/Home');
    }
  }, []);
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  return (
    <Nav
      scrolled={scrolled}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <NavbarGlow position="20%" color={`rgba(76, 201, 240, ${isDarkMode ? '0.1' : '0.15'})`} />
      <NavbarGlow position="80%" color={`rgba(131, 56, 236, ${isDarkMode ? '0.1' : '0.15'})`} />
      
      <Logo to="/" onMouseEnter={() => preloadPage('/')}>
        <FaCode className="code-icon" />
        <span className="logo-text">Neil Patrick Saldanha</span>
      </Logo>
      
      <MenuToggle onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </MenuToggle>
      
      <MenuItems isOpen={isOpen}>
        <MenuItem 
          to="/" 
          active={location.pathname === '/'} 
          onMouseEnter={() => preloadPage('/')}
        >
          Home
          {location.pathname === '/' && (
            <NavIndicator
              layoutId="nav-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </MenuItem>
        <MenuItem 
          to="/about" 
          active={location.pathname === '/about'} 
          onMouseEnter={() => preloadPage('/about')}
        >
          About
          {location.pathname === '/about' && (
            <NavIndicator
              layoutId="nav-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </MenuItem>
        <MenuItem 
          to="/projects" 
          active={location.pathname === '/projects'} 
          onMouseEnter={() => preloadPage('/projects')}
        >
          Projects
          {location.pathname === '/projects' && (
            <NavIndicator
              layoutId="nav-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </MenuItem>
        <MenuItem 
          to="/resume" 
          active={location.pathname === '/resume'} 
          onMouseEnter={() => preloadPage('/resume')}
        >
          Resume
          {location.pathname === '/resume' && (
            <NavIndicator
              layoutId="nav-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </MenuItem>
        <MenuItem 
          to="/contact" 
          active={location.pathname === '/contact'} 
          onMouseEnter={() => preloadPage('/contact')}
        >
          Contact
          {location.pathname === '/contact' && (
            <NavIndicator
              layoutId="nav-indicator"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </MenuItem>
      </MenuItems>
    </Nav>
  );
};

export default Navbar;