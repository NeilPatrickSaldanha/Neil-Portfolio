import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedText from './AnimatedText';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 0;
  margin-top: -20px; /* Pulls content up closer to navbar */
  background: ${props => props.theme.colors.background};
`;

const HeroContent = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const TextContent = styled(motion.div)`
  position: relative;
  z-index: 2;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-row: 2;
  }
`;

const MainHeading = styled(motion.h1)`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: ${props => props.theme.name === 'light' 
    ? props.theme.colors.primary
    : props.theme.colors.secondary};
  margin-bottom: 0.5rem;
  line-height: 1.2;
  background: ${props => props.theme.gradients.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: ${props => props.theme.name === 'light' 
    ? '0 0 10px rgba(30, 111, 234, 0.3)'
    : '0 0 10px rgba(76, 201, 240, 0.3)'};
`;

const SubHeading = styled(motion.p)`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.secondary};
  margin-bottom: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  
  &::before {
    content: '';
    display: inline-block;
    width: 30px;
    height: 2px;
    background: ${props => props.theme.gradients.primary};
    margin-right: 10px;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    justify-content: center;
    
    &::before {
      display: none;
    }
  }
`;

const Description = styled(motion.p)`
  font-size: 1.1rem;
  margin: 1.5rem 0;
  max-width: 500px;
  color: ${props => props.theme.name === 'light' 
    ? props.theme.colors.text
    : 'rgba(224, 225, 221, 0.8)'};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    margin: 1.5rem auto;
  }
`;

const Highlight = styled.span`
  color: ${props => props.color || props.theme.colors.secondary};
  font-weight: 600;
`;

const CTAButton = styled(motion.button)`
  padding: 12px 24px;
  font-size: 1rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius};
  cursor: pointer;
  margin-right: 1rem;
  font-weight: 600;
  position: relative;
  overflow: hidden;
  box-shadow: ${props => props.theme.name === 'light'
    ? '0 4px 15px rgba(30, 111, 234, 0.3)'
    : '0 4px 15px rgba(58, 134, 255, 0.3)'};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: all 0.4s ease;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &.outlined {
    background: transparent;
    border: 2px solid ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.primary};
    box-shadow: none;
    
    &:hover {
      background: ${props => props.theme.name === 'light'
        ? 'rgba(30, 111, 234, 0.1)'
        : 'rgba(58, 134, 255, 0.1)'};
      box-shadow: ${props => props.theme.name === 'light'
        ? '0 0 15px rgba(30, 111, 234, 0.3)'
        : '0 0 15px rgba(58, 134, 255, 0.3)'};
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    margin: 0.5rem;
  }
`;

const ImageContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-row: 1;
    margin-top: 110px; /* Add more space at the top for mobile */
    padding-top: 30px; /* Additional padding to push image down */
  }
`;

const ProfileImageBorder = styled(motion.div)`
  width: 241px; /* Width for rectangle */
  height: 323px; /* Height for vertical rectangle */
  border-radius: 80px; /* Rounded rectangle instead of circle */
  background: ${props => props.theme.gradients.primary};
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    background: conic-gradient(
      ${props => props.theme.colors.primary},
      ${props => props.theme.colors.secondary},
      ${props => props.theme.colors.accent},
      ${props => props.theme.colors.secondary},
      ${props => props.theme.colors.primary}
    );
    border-radius: 23px; /* Slightly larger radius for border */
    z-index: -1;
  }
  
  
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    width: 200px;
    height: 280px;
  }
`;

const ProfileImage = styled(motion.div)`
  width: 230px; /* Slightly smaller than border */
  height: 310px; /* Slightly smaller than border */
  border-radius: 17px; /* Rounded rectangle */
  background-image: url('${require("../assets/profile.jpeg")}');
  background-size: cover;
  background-position: center center;
  border: 4px solid ${props => props.theme.colors.background};
  position: relative;
  z-index: 2;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    width: 190px;
    height: 270px;
  }
`;

const TypewriterText = styled.span`
  font-family: ${props => props.theme.fonts.code};
  color: ${props => props.theme.colors.success};
  font-size: 1.1rem;
  display: inline-block;
  
  &::after {
    content: '|';
    animation: blink 1s step-end infinite;
  }
  
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
`;

const ButtonContainer = styled(motion.div)`
  display: flex;
  margin-top: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: center;
  }
`;

const Hero = ({ children }) => {
  return (
    <HeroSection>
      {children}
      <HeroContent>
        <TextContent
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SubHeading
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginTop: '2rem' }}
          >
            My Portfolio
          </SubHeading>
          
          <MainHeading>
            Hey there, I'm Neil Patrick Saldanha!
          </MainHeading>
          
          <Description
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            I'm a <Highlight>Software Development & Network Engineering</Highlight> student at Sheridan College who loves crafting interactive web applications and building <Highlight>AI automation workflows</Highlight> that actually make life easier. When I'm not coding React apps, you'll find me creating smart automation systems with <Highlight>n8n, Make.com, and OpenAI APIs</Highlight> that handle the boring stuff so humans can focus on the fun parts!
          </Description>
          
          <TypewriterText>
            automateWorkflow() && buildCoolStuff();
          </TypewriterText>
          
          <ButtonContainer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link to="/projects">
              <CTAButton
                whileHover={{ translateY: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </CTAButton>
            </Link>
            <Link to="/about">
              <CTAButton
                className="outlined"
                whileHover={{ translateY: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                About Me
              </CTAButton>
            </Link>
          </ButtonContainer>
        </TextContent>
        
        <ImageContainer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <ProfileImageBorder>
            <ProfileImage
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </ProfileImageBorder>
        </ImageContainer>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;