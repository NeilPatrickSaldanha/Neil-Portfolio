import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Timeline from '../components/Timeline';

const PageContainer = styled.div`
  padding-top: 80px;
`;

const PageHeader = styled.div`
  background: ${props => props.theme.name === 'light'
    ? 'linear-gradient(135deg, #1E6FEA 0%, #0D87D3 100%)'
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

const PageSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const Breadcrumb = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  position: relative;
  z-index: 1;
  margin-top: 1rem;
  
  a {
    color: white;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ResumePage = () => {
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
          Resume & Experience
        </PageTitle>
        <PageSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Explore my professional journey, technical skills, and project portfolio
        </PageSubtitle>
        <Breadcrumb>
          Home / Resume
        </Breadcrumb>
      </PageHeader>
      
      <Timeline />
    </PageContainer>
  );
};

export default ResumePage;