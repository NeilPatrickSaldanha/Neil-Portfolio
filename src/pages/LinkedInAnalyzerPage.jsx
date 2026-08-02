import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import LinkedInAnalyzer from '../components/LinkedInAnalyzer';

const PageContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
`;

const PageHeader = styled.div`
  background: ${props => `linear-gradient(to bottom, ${props.theme.colors.primary} 0%, ${props.theme.colors.background} 100%)`};
  transition: background 2s ease;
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

const LinkedInAnalyzerPage = () => {
  useEffect(() => {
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
          LinkedIn Content Analyzer
        </PageTitle>
        <PageSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          AI-powered analysis of your LinkedIn posts for engagement potential, hashtags, and optimal timing
        </PageSubtitle>
        <Breadcrumb>
          Home / Projects / LinkedIn Analyzer
        </Breadcrumb>
      </PageHeader>

      <LinkedInAnalyzer />
    </PageContainer>
  );
};

export default LinkedInAnalyzerPage;