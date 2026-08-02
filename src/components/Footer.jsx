import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaLinkedin, 
  FaGithub, 
  FaInstagram, 
  FaEnvelope, 
  FaArrowUp, 
  FaCode, 
  FaHeart, 
  FaPhoneAlt, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  padding: 3rem 0 1.5rem;
  position: relative;
  transition: all 1.2s ease;
  margin-top: auto;
  z-index: 100;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${props => props.theme.colors.primary}, transparent);
    transition: background 1.2s ease;
  }
`;

const FooterContent = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    position: relative;
    display: inline-block;
    color: ${props => props.theme.colors.text};
    transition: color 1.2s ease;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 0;
      width: 40%;
      height: 2px;
      background: ${props => props.theme.gradients.primary};
      transition: background 1.2s ease;
    }
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLink = styled.li`
  margin-bottom: 0.8rem;
  
  a {
    color: ${props => props.theme.colors.text};
    transition: all 1.2s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    &:hover {
      color: ${props => props.theme.colors.secondary};
      transform: translateX(5px);
    }
    
    svg {
      font-size: 0.8rem;
      color: ${props => props.theme.colors.primary};
      transition: color 1.2s ease;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: rgba(76, 201, 240, 0.1);
  color: ${props => props.theme.colors.text};
  transition: all 1.2s ease;
  border: 1px solid rgba(76, 201, 240, 0.2);
  
  &:hover {
    background-color: ${props => props.theme.colors.primary};
    transform: translateY(-3px);
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(76, 201, 240, 0.1);
  transition: border-color 1.2s ease;
  
  p {
    color: ${props => props.theme.colors.text};
    transition: color 1.2s ease;
  }
`;

const Copyright = styled.p`
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  svg.heart {
    color: ${props => props.theme.colors.accent};
    transition: color 1.2s ease;
  }
  
  svg.code {
    color: ${props => props.theme.colors.primary};
    transition: color 1.2s ease;
  }
  
  .highlight {
    color: ${props => props.theme.colors.secondary};
    font-weight: 500;
    transition: color 1.2s ease;
  }
`;

const ScrollToTop = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 45px;
  height: 45px;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(58, 134, 255, 0.4);
  opacity: ${props => (props.show ? 1 : 0)};
  transform: translateY(${props => (props.show ? 0 : 20)}px);
  visibility: ${props => (props.show ? 'visible' : 'hidden')};
  transition: all 0.3s ease, background 1.2s ease;
  z-index: 99;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ContactInfo = styled.div`
  background-color: rgba(76, 201, 240, 0.05);
  padding: 1rem;
  border-radius: ${props => props.theme.borderRadius};
  border: 1px solid rgba(76, 201, 240, 0.1);
  margin-top: 1rem;
  transition: background-color 1.2s ease, border-color 1.2s ease;
  
  p {
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    color: ${props => props.theme.colors.text};
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: color 1.2s ease;
    
    svg {
      color: ${props => props.theme.colors.secondary};
      transition: color 1.2s ease;
    }
  }
`;

const FooterLogo = styled.div`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 1.2s ease;
  
  .code-icon {
    font-size: 1.2rem;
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
      right: -40px;
      font-size: 0.8rem;
      color: ${props => props.theme.colors.secondary};
      opacity: 0.7;
      transition: color 1.2s ease;
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: 1.2rem;
  }
`;

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterLogo>
            <FaCode className="code-icon" />
            <span className="logo-text">Neil Patrick Saldanha</span>
          </FooterLogo>
          <p>Software Development & Network Engineering student at Sheridan College. I build web apps and AI automation that actually get used.</p>
          <SocialLinks>
            <SocialLink href="https://linkedin.com/in/neilpatsaldanha/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </SocialLink>
            <SocialLink href="https://github.com/NeilPatrickSaldanha" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </SocialLink>
            <SocialLink href="https://instagram.com/15._neil" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </SocialLink>
            <SocialLink href="mailto:neilpatsal@gmail.com">
              <FaEnvelope />
            </SocialLink>
          </SocialLinks>
        </FooterSection>
        
        <FooterSection>
          <h3>Quick Links</h3>
          <FooterLinks>
            <FooterLink>
              <Link to="/">
                <FaCode /> Home
              </Link>
            </FooterLink>
            <FooterLink>
              <Link to="/about">
                <FaCode /> About
              </Link>
            </FooterLink>
            <FooterLink>
              <Link to="/projects">
                <FaCode /> Projects
              </Link>
            </FooterLink>
            <FooterLink>
              <Link to="/resume">
                <FaCode /> Resume
              </Link>
            </FooterLink>
            <FooterLink>
              <Link to="/contact">
                <FaCode /> Contact
              </Link>
            </FooterLink>
          </FooterLinks>
        </FooterSection>
        
        <FooterSection>
          <h3>Contact Info</h3>
          <ContactInfo>
            <p>
              <FaEnvelope /> <strong>Email:</strong> neilpatsal@gmail.com
            </p>
            <p>
              <FaPhoneAlt /> <strong>Phone:</strong> +1 437-559-7528
            </p>
            <p>
              <FaMapMarkerAlt /> <strong>Location:</strong> Oakville, ON (Toronto area)
            </p>
          </ContactInfo>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <Copyright>
          &copy; {new Date().getFullYear()} <span className="highlight">Neil Patrick Saldanha</span> 
          <FaHeart className="heart" /> 
          Crafted with 
          <FaCode className="code" />
        </Copyright>
      </FooterBottom>
      
      <ScrollToTop show={showScrollTop} onClick={scrollToTop}>
        <FaArrowUp />
      </ScrollToTop>
    </FooterContainer>
  );
};

export default Footer;