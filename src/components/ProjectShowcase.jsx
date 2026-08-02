import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode } from 'react-icons/fa';
import projects from '../data/projects';
import { ThemeContext } from '../context/ThemeContext';

const ShowcaseSection = styled.section`
  padding: 80px 0;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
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
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  margin-bottom: 2.5rem;
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? 'white' : 'rgba(13, 27, 42, 0.6)'};
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.boxShadow};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.3'});
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 0;
  padding-top: 56.25%; /* 16:9 aspect ratio */
  position: relative;
  overflow: hidden;
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
    filter: ${props => props.isDaniPat 
      ? (props.isDarkMode ? 'brightness(10)' : 'brightness(0)') 
      : 'none'};
  }
  
  ${ProjectCard}:hover & img {
    transform: scale(1.05);
  }
`;

const ProjectContent = styled.div`
  padding: 1.8rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  display: flex;
  align-items: center;
  gap: 0.6rem;
  
  svg {
    color: ${props => props.theme.colors.primary};
  }
`;

const ProjectDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.85)'};
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  font-size: 0.75rem;
  background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  color: ${props => props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary};
  padding: 0.3rem 0.8rem;
  border-radius: 50px;
  display: inline-block;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.2)' : 'rgba(76, 201, 240, 0.2)'};
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.colors.primary};
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    color: ${props => props.theme.colors.secondary};
    transform: translateY(-2px);
  }
  
  svg {
    font-size: 1.2rem;
  }
`;

const ProjectsShowcase = () => {
  const { isDarkMode } = useContext(ThemeContext);
  // Show all projects
  const showcaseProjects = projects;
  
  return (
    <ShowcaseSection>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Other Projects
        </SectionTitle>
        
        <ProjectsGrid>
          {showcaseProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <ProjectImage 
                isDaniPat={project.title === "DaNiPatStore"}
                isDarkMode={isDarkMode}
              >
                <img src={project.image || '/images/projects/placeholder.jpg'} alt={project.title} />
              </ProjectImage>
              
              <ProjectContent>
                <ProjectTitle>
                  <FaLaptopCode />
                  {project.title}
                </ProjectTitle>
                
                <ProjectDescription>{project.description}</ProjectDescription>
                
                <TechList>
                  {project.technologies && project.technologies.map((tech, idx) => (
                    <TechTag key={idx}>{tech}</TechTag>
                  ))}
                </TechList>
               </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ShowcaseSection>
  );
};

export default ProjectsShowcase;