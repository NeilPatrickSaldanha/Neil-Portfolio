import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import ProjectShowcase from '../components/ProjectShowcase';
import ParticleBackground from '../components/ParticleBackground';

const PageContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
  position: relative;
`;

const PageHeader = styled.div`
  background: ${props => `linear-gradient(to bottom, ${props.theme.colors.primary} 0%, ${props.theme.colors.background} 100%)`};
  transition: background 2s ease;
  color: white;
  padding: 60px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  width: 100%;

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

const ContentSection = styled.div`
  background: ${props => props.theme.colors.background};
  position: relative;
  z-index: 1;
  padding: 40px 0;
  min-height: calc(100vh - 200px);
  overflow: hidden;
`;

const ParticleBackgroundWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
`;

const ProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const removeGalleryElements = () => {
      const thumbnailElements = document.querySelectorAll('.thumbnail-gallery, .gallery-navigation, .thumbs-container');
      thumbnailElements.forEach(element => {
        if (element && element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
    };

    removeGalleryElements();
    const timeoutId = setTimeout(removeGalleryElements, 500);

    return () => clearTimeout(timeoutId);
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

      <ContentSection>
        <ParticleBackgroundWrapper>
          <ParticleBackground />
        </ParticleBackgroundWrapper>

        <ProjectShowcase />
      </ContentSection>
    </PageContainer>
  );
};

export default ProjectsPage;
