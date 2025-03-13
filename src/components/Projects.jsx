import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaLaptopCode } from 'react-icons/fa';
import projects from '../data/projects';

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
  color: ${props => props.theme.colors.light};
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
  
  /* Add this to ensure content is visible even if few projects */
  min-height: 300px;
`;

const ProjectCard = styled(motion.div)`
  background-color: ${props => props.theme.colors.darkAccent};
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.boxShadow};
  transition: ${props => props.theme.transition};
  position: relative;
  border: 1px solid rgba(76, 201, 240, 0.1);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(76, 201, 240, 0.3);
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 0;
  padding-top: 25%; /* Reduced from 56.25% to show only titles */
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
    object-position: top; /* Show top part of image where title is */
    transition: transform 0.5s ease;
  }
  
  ${ProjectCard}:hover & img {
    transform: scale(1.05);
  }
`;

// Add a component to handle image errors
const ProjectImageWithFallback = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [imgError, setImgError] = React.useState(false);
  
  const onError = () => {
    if (!imgError) {
      setImgSrc('/images/projects/placeholder.jpg');
      setImgError(true);
    }
  };
  
  return (
    <ProjectImage>
      <img 
        src={imgSrc} 
        alt={alt} 
        onError={onError} 
      />
    </ProjectImage>
  );
};

const ProjectContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.colors.light};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.theme.colors.accent};
  }
`;

const ProjectDescription = styled.p`
  font-size: 0.95rem;
  color: rgba(224, 225, 221, 0.8);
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
  background-color: rgba(76, 201, 240, 0.1);
  color: ${props => props.theme.colors.secondary};
  padding: 0.3rem 0.7rem;
  border-radius: 50px;
  display: inline-block;
  border: 1px solid rgba(76, 201, 240, 0.2);
  
  &:hover {
    background-color: rgba(76, 201, 240, 0.2);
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
  
  &:hover {
    color: ${props => props.theme.colors.secondary};
    transform: translateY(-2px);
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const FilterButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    justify-content: center;
  }
`;

const FilterButton = styled.button`
  background-color: ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.1)'};
  color: ${props => props.active ? 'white' : props.theme.colors.light};
  border: 1px solid ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.2)'};
  padding: 0.5rem 1rem;
  border-radius: ${props => props.theme.borderRadius};
  cursor: pointer;
  transition: ${props => props.theme.transition};
  font-size: 0.9rem;
  
  &:hover {
    background-color: ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.2)'};
    transform: translateY(-2px);
  }
`;

const ProjectCount = styled.div`
  font-size: 0.9rem;
  color: rgba(224, 225, 221, 0.6);
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  
  span {
    color: ${props => props.theme.colors.secondary};
    font-weight: 500;
  }
`;

const CodeBracket = styled.span`
  color: ${props => props.theme.colors.accent};
  font-family: ${props => props.theme.fonts.code};
  font-weight: normal;
  margin: 0 0.3rem;
`;

const Projects = () => {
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
              <ProjectImageWithFallback 
                src={project.image} 
                alt={project.title} 
              />
              
              <ProjectContent>
                <ProjectTitle>
                  <FaLaptopCode />
                  {project.title}
                </ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                
                <TechStack>
                  {project.technologies.map((tech, techIndex) => (
                    <TechTag key={techIndex}>{tech}</TechTag>
                  ))}
                </TechStack>
                
                <ProjectLinks>
                  <ProjectLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    <FaGithub /> GitHub
                  </ProjectLink>
                  <ProjectLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt /> View Live
                  </ProjectLink>
                </ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsContainer>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;