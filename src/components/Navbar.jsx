import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaCode } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';



const Nav = styled(motion.nav)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.minimized ? '0.5rem 2rem' : '1rem 2rem'};
  background-color: ${props => props.theme.colors.background};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: ${props => props.scrolled ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none'};
  backdrop-filter: blur(10px);
  border-bottom: ${props => props.scrolled ? `1px solid ${props.theme.colors.primary}30` : 'none'};
  transition: all 0.3s ease;
  height: ${props => props.minimized ? '60px' : '80px'};
`;
// Add this styled component for the center toggle
const CenterThemeToggle = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%) scale(${props => props.minimized ? '0.8' : '1'});
  display: flex;
  align-items: center;
  z-index: 10;
  transition: all 0.3s ease;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    display: none;
  }
`;

const ToggleSwitch = styled.div`
  width: ${props => props.minimized ? '50px' : '60px'};
  height: ${props => props.minimized ? '25px' : '30px'};
  background: ${props => props.isDarkMode ? '#1565C0' : '#E3F2FD'};
  border-radius: 30px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.isDarkMode ? '#0D47A1' : '#1976D2'};
  box-shadow: 0 2px 8px rgba(13, 71, 161, 0.3);
  
  &:hover {
    box-shadow: 0 4px 12px rgba(13, 71, 161, 0.4);
    transform: translateY(-1px);
  }
`;

const ToggleCircle = styled.div`
  width: ${props => props.minimized ? '19px' : '24px'};
  height: ${props => props.minimized ? '19px' : '24px'};
  background: ${props => props.isDarkMode ? '#4FC3F7' : '#1976D2'};
  border-radius: 50%;
  position: absolute;
  top: 1px;
  left: ${props => props.isDarkMode ? (props.minimized ? '28px' : '33px') : '1px'};
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  border: 2px solid white;
`;

const ToggleLabel = styled.span`
  font-size: ${props => props.minimized ? '0.7rem' : '0.8rem'};
  font-weight: 500;
  color: ${props => props.theme.colors.text};
  margin: 0 0.5rem;
  transition: all 0.3s ease;
`;

const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.minimized ? '0.3rem' : '0.5rem'};
  transition: all 0.3s ease;
`;
const Logo = styled(Link)`
  font-size: ${props => props.minimized ? '1rem' : '1.2rem'};
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  .code-icon {
    font-size: ${props => props.minimized ? '0.9rem' : '1.1rem'};
    color: ${props => props.theme.colors.accent};
    transition: all 0.3s ease;
  }
  
  span.logo-text {
    background: ${props => props.theme.gradients.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    position: relative;
    white-space: nowrap;
    transition: all 0.3s ease;
    
    &::after {
      content: '</>';
      position: absolute;
      top: 0;
      right: ${props => props.minimized ? '-25px' : '-35px'};
      font-size: ${props => props.minimized ? '0.6rem' : '0.7rem'};
      color: ${props => props.theme.colors.secondary};
      opacity: 0.7;
      transition: all 0.3s ease;
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    font-size: ${props => props.minimized ? '0.9rem' : '1rem'};
  }
`;
const NavbarThemeToggle = styled.div`
  display: flex;
  align-items: center;
  margin: 0 1rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    order: -1; /* Shows before menu items on mobile */
    margin: 1rem 0;
  }
`;
const MenuItems = styled.div`
  display: flex;
  transition: all 1.2s ease;
  align-items: center;
  margin-left: auto; /* This pushes the menu items to the right */
  margin-right: 1rem; /* Small margin from the edge */
  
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
    z-index: 999;
    margin-left: 0;
    margin-right: 0;
  }
`;
const MenuItem = styled.button`
  margin: 0 ${props => props.minimized ? '0.5rem' : '0.8rem'};
  font-weight: 500;
  color: ${props => props.active ? props.theme.colors.secondary : props.theme.colors.text};
  position: relative;
  transition: all 0.3s ease;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: ${props => props.minimized ? '0.9rem' : '1rem'};
  padding: ${props => props.minimized ? '0.3rem 0' : '0.5rem 0'};
  
  &::before {
    content: '';
    position: absolute;
    width: ${props => (props.active ? '100%' : '0')};
    height: 2px;
    bottom: -5px;
    left: 0;
    background: ${props => props.theme.gradients.primary};
    transition: all 0.3s ease;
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
  font-size: ${props => props.minimized ? '1.3rem' : '1.5rem'};
  cursor: pointer;
  z-index: 1001;
  color: ${props => props.theme.colors.text};
  transition: all 0.3s ease;
  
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
  transition: all 0.3s ease;
  opacity: ${props => props.minimized ? '0.3' : '1'};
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
  transition: all 0.3s ease;
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const location = useLocation();
const { isDarkMode, toggleTheme } = useContext(ThemeContext);  const sections = [
    { id: 'home', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'projects', name: 'Projects' },
    { id: 'resume', name: 'Resume' },
    { id: 'contact', name: 'Contact' }
  ];
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  const navigateToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      window.location.hash = sectionId;
      window.dispatchEvent(new CustomEvent('sectionChange', {
        detail: { section: sectionId }
      }));
      setActiveSection(sectionId);
    }
    setIsOpen(false);
  };
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scrolled state
      setScrolled(currentScrollY > 50);
      
      // Set minimized state when scrolled down
      setMinimized(currentScrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash && sections.find(s => s.id === hash)) {
        setActiveSection(hash);
      } else {
        setActiveSection('home');
      }
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  useEffect(() => {
    if (location.pathname !== '/') {
      const routeToSection = {
        '/about': 'about',
        '/projects': 'projects',
        '/resume': 'resume',
        '/contact': 'contact'
      };
      const section = routeToSection[location.pathname] || 'home';
      setActiveSection(section);
      window.location.hash = section;
    }
  }, [location.pathname]);
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  return (
  <Nav>
    <Logo to="/" onClick={() => navigateToSection('home')} minimized={minimized}>
      <FaCode className="code-icon" />
      <span className="logo-text">Neil Patrick Saldanha</span>
    </Logo>
    
    {/* Add the center toggle switch */}
   <CenterThemeToggle minimized={minimized}>
  <ToggleContainer minimized={minimized}>
    <ToggleLabel minimized={minimized}>Light Mode</ToggleLabel>
    <ToggleSwitch isDarkMode={isDarkMode} onClick={toggleTheme} minimized={minimized}>
      <ToggleCircle isDarkMode={isDarkMode} minimized={minimized} />
    </ToggleSwitch>
    <ToggleLabel minimized={minimized}>Dark Mode</ToggleLabel>
  </ToggleContainer>
</CenterThemeToggle>
    
    <MenuToggle onClick={toggleMenu} minimized={minimized}>
      {isOpen ? <FaTimes /> : <FaBars />}
    </MenuToggle>
      
      <MenuItems isOpen={isOpen}>
  {sections.map((section) => (
    <MenuItem
      key={section.id}
      active={activeSection === section.id}
      onClick={() => navigateToSection(section.id)}
      minimized={minimized}
    >
      {section.name}
      {activeSection === section.id && (
        <NavIndicator
          layoutId="nav-indicator"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </MenuItem>
  ))}
</MenuItems>;
</Nav>
  );
};

export default Navbar;