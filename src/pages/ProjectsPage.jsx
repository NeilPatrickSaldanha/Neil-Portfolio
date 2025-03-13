import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Projects from '../components/Projects';
import InteractiveGallery from '../components/InteractiveGallery';
import FeaturedProject from '../components/FeaturedProject';

const PageContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
`;

const PageHeader = styled.div`
  background: linear-gradient(135deg, #3A86FF 0%, #1B263B 100%);
  color: ${props => props.theme.colors.light};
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
      radial-gradient(circle at 20% 30%, rgba(60, 201, 240, 0.1) 0%, transparent 25%),
      radial-gradient(circle at 80% 70%, rgba(131, 56, 236, 0.1) 0%, transparent 25%);
  }
`;

const PageTitle = styled(motion.h1)`
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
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

const SectionContainer = styled.div`
  margin-bottom: 60px;
`;

const ProjectsPage = () => {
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
          My Projects
        </PageTitle>
        <Breadcrumb>
          Home / Projects
        </Breadcrumb>
      </PageHeader>
      
      <SectionContainer>
        <InteractiveGallery />
      </SectionContainer>
      
      <SectionContainer>
        <FeaturedProject />
      </SectionContainer>
      
      <Projects />
    </PageContainer>
  );
};

export default ProjectsPage;