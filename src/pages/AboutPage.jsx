// AboutPage.jsx
import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import About from '../components/About';
import Testimonials from '../components/Testimonials';

const PageContainer = styled.div`
  padding-top: 80px;
  position: relative;
`;

const PageHeader = styled.div`
  background: ${props => props.theme.name === 'light'
    ? 'linear-gradient(to bottom, #2196F3, #1976D2)'
    : 'linear-gradient(135deg, #3A86FF 0%, #1B263B 100%)'
  };
  color: white;
  padding: 60px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 25%),
      radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 25%);
  }
`;

const PageTitle = styled(motion.h1)`
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
  color: white;
`;

const Breadcrumb = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  position: relative;
  z-index: 1;
  
  a {
    color: white;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  background: ${props => props.theme.name === 'light'
    ? 'linear-gradient(135deg, #D1E8FA 0%, #B2E1E8 100%)' // Light blue to light teal gradient
    : props.theme.colors.background
  };
`;

const AboutPage = () => {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <PageContainer>
      <PageHeader>
        <PageTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </PageTitle>
        <Breadcrumb>
          Home / About
        </Breadcrumb>
      </PageHeader>
      
      <ContentWrapper>
        <About />
        <Testimonials />
      </ContentWrapper>
    </PageContainer>
  );
};

export default AboutPage;