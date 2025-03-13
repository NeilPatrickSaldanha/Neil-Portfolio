import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import About from '../components/About';

const PageContainer = styled.div`
  padding-top: 80px;
`;

const PageHeader = styled.div`
  background-color: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.light};
  padding: 60px 0;
  text-align: center;
  background-image: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.dark} 100%);
`;

const PageTitle = styled(motion.h1)`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Breadcrumb = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  
  a {
    color: white;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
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
      
      <About />
      
      {/* You could add additional sections specific to the About page here */}
    </PageContainer>
  );
};

export default AboutPage;