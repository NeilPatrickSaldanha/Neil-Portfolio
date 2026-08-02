import React, { useEffect, useContext } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import ProjectShowcase from '../components/ProjectShowcase';
import ParticleBackground from '../components/ParticleBackground';
import { ThemeContext } from '../context/ThemeContext';

const PageContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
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
  background: ${props => props.theme.name === 'light'
    ? '#D1E8FA'
    : props.theme.colors.background
  };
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

const LatestProjectSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  margin-bottom: 60px;
  position: relative;
  z-index: 2;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  margin-bottom: 3rem;
  position: relative;
  z-index: 3;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #2196F3, #1976D2);
    border-radius: 2px;
  }
`;

const LatestProjectCard = styled(motion.div)`
  background: ${props => props.theme.name === 'light' ? 'white' : props.theme.colors.cardBackground || '#1e293b'};
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  min-height: 500px;
  position: relative;
  z-index: 3;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectImageSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8E44AD 100%);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 2rem;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, 
      rgba(102, 126, 234, 0.9) 0%, 
      rgba(118, 75, 162, 0.9) 50%, 
      rgba(142, 68, 173, 0.9) 100%
    );
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  }
`;

const ProjectVisualTop = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
  margin-bottom: 2rem;
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const glow = keyframes`
  0%, 100% { filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2)) drop-shadow(0 0 20px rgba(102, 126, 234, 0.3)); }
  50% { filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2)) drop-shadow(0 0 30px rgba(102, 126, 234, 0.6)); }
`;

const ProjectIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  animation: ${float} 3s ease-in-out infinite, ${glow} 2s ease-in-out infinite;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const LiveIndicator = styled.div`
  background: #10B981;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const CapabilitiesSection = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const CapabilitiesTitle = styled.h3`
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 1.5rem;
  opacity: 0.9;
`;

const CapabilitiesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  width: 100%;
  flex: 1;
`;

const CapabilityCard = styled.div`
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  padding: 1.5rem;
  color: white;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-height: 100px;
  
  &:hover {
    transform: translateY(-5px) scale(1.02);
    background: rgba(255, 255, 255, 0.18);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const CapabilityIndicator = styled.div`
  width: 4px;
  height: 30px;
  background: linear-gradient(to bottom, #00D4FF, #5B73FF);
  border-radius: 2px;
  margin-bottom: 1rem;
`;

const CapabilityTitle = styled.div`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  line-height: 1.2;
`;

const CapabilityDescription = styled.div`
  font-size: 0.8rem;
  opacity: 0.85;
  line-height: 1.3;
`;

const ProjectContent = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: ${props => props.theme.name === 'light' ? 'white' : props.theme.colors.cardBackground || '#1e293b'};
`;

const ProjectTitle = styled.h3`
  font-size: 2.2rem;
  font-weight: bold;
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ProjectSubtitle = styled.p`
  color: ${props => props.theme.name === 'light' ? '#666' : '#cbd5e1'};
  font-size: 1.1rem;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.a`
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 4px 15px rgba(33, 150, 243, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(33, 150, 243, 0.4);
  }
`;

const TechStack = styled.div`
  background: ${props => props.theme.name === 'light' ? '#f8f9fa' : 'rgba(59, 130, 246, 0.1)'};
  padding: 1rem;
  border-radius: 12px;
  border-left: 4px solid #2196F3;
  
  strong {
    color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
    font-size: 0.9rem;
  }
  
  span {
    color: ${props => props.theme.name === 'light' ? '#666' : '#cbd5e1'};
    font-size: 0.9rem;
  }
`;

const ProjectsPage = () => {
  const { isDarkMode } = useContext(ThemeContext);
  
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
        
        <LatestProjectSection>
          <SectionTitle>Latest Project</SectionTitle>
          
          <LatestProjectCard
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ProjectImageSection>
              <ProjectVisualTop>
                <ProjectIcon>📊</ProjectIcon>
                <LiveIndicator>
                  COMING SOON
                </LiveIndicator>
              </ProjectVisualTop>
              
              <CapabilitiesSection>
                <CapabilitiesTitle>LinkedIn AI Analytics</CapabilitiesTitle>
                <CapabilitiesGrid>
                  <CapabilityCard>
                    <CapabilityIndicator />
                    <CapabilityTitle>Content Analysis</CapabilityTitle>
                    <CapabilityDescription>AI-powered analysis of post performance potential using advanced NLP</CapabilityDescription>
                  </CapabilityCard>
                  
                  <CapabilityCard>
                    <CapabilityIndicator />
                    <CapabilityTitle>Optimal Timing</CapabilityTitle>
                    <CapabilityDescription>Machine learning algorithms predict best posting times for maximum engagement</CapabilityDescription>
                  </CapabilityCard>
                  
                  <CapabilityCard>
                    <CapabilityIndicator />
                    <CapabilityTitle>Hashtag Intelligence</CapabilityTitle>
                    <CapabilityDescription>Smart hashtag recommendations based on trending topics and audience analysis</CapabilityDescription>
                  </CapabilityCard>
                  
                  <CapabilityCard>
                    <CapabilityIndicator />
                    <CapabilityTitle>Engagement Prediction</CapabilityTitle>
                    <CapabilityDescription>Predictive analytics forecast likes, comments, and shares before publishing</CapabilityDescription>
                  </CapabilityCard>
                </CapabilitiesGrid>
              </CapabilitiesSection>
            </ProjectImageSection>
            
            <ProjectContent>
              <ProjectTitle>
                LinkedIn Content Performance Predictor
              </ProjectTitle>
              
              <ProjectSubtitle>
                I'm building an intelligent LinkedIn content optimization platform that combines my expertise in n8n automation 
                workflows with Relevance AI's powerful analysis capabilities. This tool will analyze your draft posts, predict 
                engagement levels, suggest optimal posting times, and recommend trending hashtags - all before you hit publish. 
                The system uses advanced NLP to understand content sentiment, topic relevance, and audience preferences, making 
                it perfect for professionals looking to maximize their LinkedIn presence and job search success.
              </ProjectSubtitle>
              
              <ButtonGroup>
                <PrimaryButton href="#coming-soon">
                  🚀 Notify Me When Ready
                </PrimaryButton>
              </ButtonGroup>
              
              <TechStack>
                <div>
                  <strong>Tech Stack:</strong>{' '}
                  <span>Relevance AI • n8n Automation • LinkedIn API • React • Machine Learning • NLP Analytics • Predictive Modeling</span>
                </div>
              </TechStack>
            </ProjectContent>
          </LatestProjectCard>
        </LatestProjectSection>
        
        <ProjectShowcase />
      </ContentSection>
    </PageContainer>
  );
};

export default ProjectsPage;