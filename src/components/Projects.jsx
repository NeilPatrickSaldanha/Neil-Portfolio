import React, { useContext, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode, FaRobot } from 'react-icons/fa';
import projects from '../data/projects';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const ProjectsSection = styled.section`
  padding: 100px 0;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
  overflow: hidden;
  min-height: 80vh;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${props => props.theme.colors.primary}, transparent);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${props => props.theme.colors.primary}, transparent);
  }
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60%;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
  }
`;

const ProjectsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
  
  min-height: 300px;
`;

const ProjectCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? 'white' : props.theme.colors.darkAccent};
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.boxShadow};
  transition: ${props => props.theme.transition};
  position: relative;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.4'});
    border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.3)' : 'rgba(76, 201, 240, 0.3)'};
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 0;
  padding-top: 56.25%;
  overflow: hidden;
  position: relative;
  background-color: ${props => props.theme.colors.darkAccent};
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(rgba(13, 27, 42, 0.2), rgba(13, 27, 42, 0.4));
    z-index: 1;
  }
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  ${ProjectCard}:hover & img {
    transform: scale(1.05);
  }
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.theme.colors.accent};
  }
`;

const ProjectDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : 'rgba(224, 225, 221, 0.8)'};
  margin-bottom: 1.2rem;
  line-height: 1.5;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 1.2rem;
  gap: 0.5rem;
`;

const TechTag = styled.span`
  font-size: 0.75rem;
  background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  color: ${props => props.theme.name === 'light' ? props.theme.colors.secondary : props.theme.colors.secondary};
  padding: 0.3rem 0.7rem;
  border-radius: 50px;
  display: inline-block;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.2)' : 'rgba(76, 201, 240, 0.2)'};
  
  &:hover {
    background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.2)' : 'rgba(76, 201, 240, 0.2)'};
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.colors.primary};
  font-size: 0.9rem;
  font-weight: 500;
  transition: ${props => props.theme.transition};
  cursor: pointer;
  
  &:hover {
    color: ${props => props.theme.colors.secondary};
    transform: translateY(-2px);
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const CodeBracket = styled.span`
  color: ${props => props.theme.colors.accent};
  font-family: ${props => props.theme.fonts.code};
  font-weight: normal;
  margin: 0 0.3rem;
`;

const ProjectCount = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#666666' : 'rgba(224, 225, 221, 0.6)'};
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  
  span {
    color: ${props => props.theme.colors.secondary};
    font-weight: 500;
  }
`;

// Chatbot Modal Styles
const ChatbotModal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
`;

const ChatbotContent = styled.div`
  background: ${props => props.theme.colors.background};
  border-radius: 20px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  text-align: center;
  border: 2px solid ${props => props.theme.colors.primary};
`;

const ChatbotTitle = styled.h3`
  color: #070ab9ff; /* Black color */
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const ChatbotDescription = styled.p`
  color: ${props => props.theme.colors.text};
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const ChatbotButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const ChatbotButton = styled.button`
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.primary {
    background: ${props => props.theme.gradients.primary};
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(58, 134, 255, 0.4);
    }
  }
  
  &.secondary {
    background: transparent;
    color: ${props => props.theme.colors.primary};
    border: 2px solid ${props => props.theme.colors.primary};
    
    &:hover {
      background: ${props => props.theme.colors.primary};
      color: white;
    }
  }
`;

const Projects = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [showChatbotModal, setShowChatbotModal] = useState(false);

  const handleLiveDemo = (project) => {
    if (project.isChatbot) {
      setShowChatbotModal(true);
    } else if (project.isInternal) {
      navigate(project.liveLink);
    } else {
      window.open(project.liveLink, '_blank', 'noopener noreferrer');
    }
  };

  const openChatbot = () => {
    setShowChatbotModal(false);
    // Add a small delay to ensure modal closes before chatbot opens
    setTimeout(() => {
      // Trigger chatbot to open (you'll need to implement this based on your chatbot component)
      window.dispatchEvent(new CustomEvent('openChatbot'));
    }, 300);
  };

  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <CodeBracket>&lt;</CodeBracket>
          My Projects
          <CodeBracket>/&gt;</CodeBracket>
        </SectionTitle>
        
        <ProjectCount>
          Showing <span>{projects.length}</span> projects
        </ProjectCount>
        
        <ProjectsContainer>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectImage>
                <img 
                  src={project.image || '/images/projects/placeholder.jpg'} 
                  alt={project.title} 
                />
              </ProjectImage>
              
              <ProjectContent>
                <ProjectTitle>
                  {project.isChatbot ? <FaRobot /> : <FaLaptopCode />}
                  {project.title}
                </ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                
                <TechStack>
                  {project.technologies.map((tech, techIndex) => (
                    <TechTag key={techIndex}>{tech}</TechTag>
                  ))}
                </TechStack>
                
               <ProjectLinks>
  {project.githubLink && (
    <ProjectLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
      <FaGithub /> GitHub
    </ProjectLink>
  )}
  <ProjectLink onClick={() => handleLiveDemo(project)}>
    <FaExternalLinkAlt /> Live Demo
  </ProjectLink>
</ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsContainer>
      </Container>

      {/* Chatbot Modal */}
      {showChatbotModal && (
        <ChatbotModal
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowChatbotModal(false)}
        >
          <ChatbotContent onClick={(e) => e.stopPropagation()}>
            <ChatbotTitle>🤖 AI Assistant Demo</ChatbotTitle>
            <ChatbotDescription>
              Experience my AI chatbot assistant! It can answer questions about my automation services, 
              technical expertise, and project portfolio. The chatbot uses advanced n8n workflows and 
              AI integration to provide intelligent responses.
            </ChatbotDescription>
            <ChatbotButtons>
              <ChatbotButton className="primary" onClick={openChatbot}>
                Open Chatbot
              </ChatbotButton>
              <ChatbotButton className="secondary" onClick={() => setShowChatbotModal(false)}>
                Close
              </ChatbotButton>
            </ChatbotButtons>
          </ChatbotContent>
        </ChatbotModal>
      )}
    </ProjectsSection>
  );
};

export default Projects;