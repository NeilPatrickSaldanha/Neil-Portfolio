import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from '../components/Hero';
import ParticleBackground from '../components/ParticleBackground';
import About from '../components/About';
import FeaturedProject from '../components/FeaturedProject';
import Projects from '../components/Projects';
import Timeline from '../components/Timeline';
import Contact from '../components/Contact';
import LinkedInAnalyzer from '../components/LinkedInAnalyzer';

const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background: ${props => props.theme.name === 'light'
    ? '#D1E8FA'
    : props.theme.colors.background
  };
  padding-top: 80px;
`;

const SectionContainer = styled(motion.div)`
  min-height: calc(100vh - 80px);
  width: 100%;
  overflow-y: auto;
  background: ${props => props.theme.name === 'light'
    ? '#D1E8FA'
    : 'transparent'
  };
  
  /* Enhanced scrollbar for section containers */
  &::-webkit-scrollbar {
    width: 10px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 100%)' 
      : 'linear-gradient(180deg, #0D1B2A 0%, #1B263B 100%)'
    };
    border-radius: 8px;
    margin: 5px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1976D2 0%, #1565C0 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #3A86FF 100%)'
    };
    border-radius: 8px;
    border: 1px solid ${props => props.theme.name === 'light' 
      ? '#E3F2FD' 
      : '#1B263B'
    };
    box-shadow: ${props => props.theme.name === 'light' 
      ? '0 2px 6px rgba(25, 118, 210, 0.2)' 
      : '0 2px 6px rgba(58, 134, 255, 0.2)'
    };
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.name === 'light' 
      ? 'linear-gradient(180deg, #1565C0 0%, #0D47A1 100%)' 
      : 'linear-gradient(180deg, #4CC9F0 0%, #2196F3 100%)'
    };
    box-shadow: ${props => props.theme.name === 'light' 
      ? '0 3px 8px rgba(25, 118, 210, 0.3)' 
      : '0 3px 8px rgba(58, 134, 255, 0.3)'
    };
  }
`;

const ProjectsSection = styled.div`
  background: ${props => props.theme.name === 'light'
    ? '#D1E8FA'
    : 'transparent'
  };
`;

const Home = () => {
  const [currentSection, setCurrentSection] = useState('home');
  
  useEffect(() => {
    // Listen for hash changes to navigate between sections
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash && ['home', 'about', 'projects', 'resume', 'contact'].includes(hash)) {
        setCurrentSection(hash);
      }
    };
    
    // Set initial section from URL hash
    handleHashChange();
    
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  // Listen for section changes from navbar
  useEffect(() => {
    const handleSectionChange = (event) => {
      setCurrentSection(event.detail.section);
    };
    
    window.addEventListener('sectionChange', handleSectionChange);
    
    return () => {
      window.removeEventListener('sectionChange', handleSectionChange);
    };
  }, []);

  const sectionVariants = {
    enter: {
      opacity: 0,
      scale: 0.95,
    },
    center: {
      opacity: 1,
      scale: 1,
    },
    exit: {
      opacity: 0,
      scale: 1.05,
    }
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return (
          <SectionContainer
            key="home"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <Hero>
              <ParticleBackground />
            </Hero>
          </SectionContainer>
        );
      
      case 'about':
        return (
          <SectionContainer
            key="about"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <About />
          </SectionContainer>
        );
      
      case 'projects':
        return (
          <SectionContainer
            key="projects"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <ProjectsSection>
              <FeaturedProject />
              <Projects />
            </ProjectsSection>
          </SectionContainer>
        );
      
      case 'resume':
        return (
          <SectionContainer
            key="resume"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <Timeline />
          </SectionContainer>
        );
      
      case 'contact':
        return (
          <SectionContainer
            key="contact"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <Contact />
          </SectionContainer>
        );
      
      default:
        return (
          <SectionContainer
            key="home"
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <Hero>
              <ParticleBackground />
            </Hero>
          </SectionContainer>
        );
    }
  };

  return (
    <PageContainer>
      <AnimatePresence mode="wait">
        {renderCurrentSection()}
      </AnimatePresence>
    </PageContainer>
  );
};

export default Home;