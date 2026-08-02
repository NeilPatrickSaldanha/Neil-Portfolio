import React, { useContext, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode } from 'react-icons/fa';
import projects from '../data/projects';
import { ThemeContext } from '../context/ThemeContext';

const CATEGORIES = ['All', 'AI Automation', 'Web Apps', 'Games'];

const ShowcaseSection = styled.section`
  padding: 80px 0;
  background-color: ${props => props.theme.colors.background};
  position: relative;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2.5rem;
`;

const FilterButton = styled.button`
  padding: 0.6rem 1.4rem;
  border-radius: 50px;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(30, 111, 234, 0.3)' : 'rgba(76, 201, 240, 0.3)'};
  background: ${props => props.$active ? props.theme.gradients.primary : 'transparent'};
  color: ${props => props.$active ? 'white' : (props.theme.name === 'light' ? props.theme.colors.primary : props.theme.colors.light)};
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(58, 134, 255, 0.25);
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
    filter: ${props => props.$isDaniPat
      ? (props.$isDarkMode ? 'brightness(10)' : 'brightness(0)')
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

const ProjectTagline = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.primary : props.theme.colors.secondary};
  margin-bottom: 0.8rem;
  line-height: 1.4;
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
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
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
  const [activeCategory, setActiveCategory] = useState('All');

  const showcaseProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <ShowcaseSection>
      <Container>
        <FilterBar>
          {CATEGORIES.map(category => (
            <FilterButton
              key={category}
              $active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </FilterButton>
          ))}
        </FilterBar>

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
                $isDaniPat={project.title === "DaNiPatStore"}
                $isDarkMode={isDarkMode}
              >
                <img src={project.image || '/images/projects/placeholder.svg'} alt={project.title} />
              </ProjectImage>
              
              <ProjectContent>
                <ProjectTitle>
                  <FaLaptopCode />
                  {project.title}
                </ProjectTitle>
                
                {project.tagline && <ProjectTagline>{project.tagline}</ProjectTagline>}
                <ProjectDescription>{project.description}</ProjectDescription>
                
                <TechList>
                  {project.technologies && project.technologies.map((tech, idx) => (
                    <TechTag key={idx}>{tech}</TechTag>
                  ))}
                </TechList>

                {(project.githubLink || (project.liveLink && !project.isChatbot)) && (
                  <ProjectLinks>
                    {project.githubLink && (
                      <ProjectLink href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <FaGithub /> Code
                      </ProjectLink>
                    )}
                    {project.liveLink && !project.isChatbot && (
                      project.isInternal ? (
                        <ProjectLink as={Link} to={project.liveLink}>
                          <FaExternalLinkAlt /> View
                        </ProjectLink>
                      ) : (
                        <ProjectLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <FaExternalLinkAlt /> Live Demo
                        </ProjectLink>
                      )
                    )}
                  </ProjectLinks>
                )}
               </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ShowcaseSection>
  );
};

export default ProjectsShowcase;