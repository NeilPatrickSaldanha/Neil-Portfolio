import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaExpand } from 'react-icons/fa';
import projects from '../data/projects';

const GalleryContainer = styled.div`
  width: 100%;
  margin: 3rem 0;
  position: relative;
`;

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  height: 450px;
  overflow: hidden;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
`;

const CarouselSlide = styled(motion.div)`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
`;

const ProjectPreview = styled.div`
  flex: 1;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      rgba(13, 27, 42, 0.1) 0%,
      rgba(13, 27, 42, 0.8) 100%
    );
    z-index: 1;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const ProjectInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 2rem;
  z-index: 2;
  color: white;
`;

const ProjectTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.colors.light};
`;

const ProjectDescription = styled.p`
  font-size: 1rem;
  margin-bottom: 1.2rem;
  max-width: 90%;
  color: rgba(255, 255, 255, 0.9);
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.2rem;
`;

const TechTag = styled.span`
  font-size: 0.8rem;
  background-color: rgba(76, 201, 240, 0.2);
  color: ${props => props.theme.colors.secondary};
  padding: 0.3rem 0.7rem;
  border-radius: 50px;
  display: inline-block;
  border: 1px solid rgba(76, 201, 240, 0.3);
`;

const CarouselButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.theme.colors.secondary};
    transform: translateY(-50%) scale(1.1);
  }
  
  &.left {
    left: 20px;
  }
  
  &.right {
    right: 20px;
  }
`;

const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border-radius: ${props => props.theme.borderRadius};
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  margin-right: 1rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

const ExpandButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(13, 27, 42, 0.8);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.theme.colors.primary};
    transform: scale(1.1);
  }
`;

const ThumbsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  gap: 1rem;
`;

const Thumbnail = styled.div`
  width: 100px;
  height: 60px;
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  cursor: pointer;
  border: 2px solid ${props => props.active ? props.theme.colors.primary : 'transparent'};
  opacity: ${props => props.active ? 1 : 0.6};
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    opacity: 1;
    transform: translateY(-3px);
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ProgressBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 4px;
  background-color: ${props => props.theme.colors.primary};
  z-index: 20;
  width: ${props => (props.progress || 0) * 100}%;
  transition: width 0.2s linear;
`;

// Image component to handle image errors
const ProjectImageWithFallback = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = React.useState(src || '/images/projects/placeholder.jpg');
  const [imgError, setImgError] = React.useState(false);
  
  const onError = () => {
    if (!imgError) {
      setImgSrc('/images/projects/placeholder.jpg');
      setImgError(true);
    }
  };
  
  return (
    <img src={imgSrc} alt={alt} onError={onError} />
  );
};

const InteractiveGallery = () => {
  const [[currentIndex, direction], setCurrentIndex] = useState([0, 0]);
  const [progress, setProgress] = useState(0);
  
  // Auto-advance slides
  React.useEffect(() => {
    const timer = setInterval(() => {
      const newProgress = progress + 0.01;
      if (newProgress >= 1) {
        handleNext();
        setProgress(0);
      } else {
        setProgress(newProgress);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, [progress]);
  
  const handleNext = () => {
    setProgress(0);
    setCurrentIndex(prev => {
      const nextIndex = (prev[0] + 1) % projects.length;
      return [nextIndex, 1];
    });
  };
  
  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex(prev => {
      const prevIndex = prev[0] === 0 ? projects.length - 1 : prev[0] - 1;
      return [prevIndex, -1];
    });
  };
  
  const handleThumbnailClick = (index) => {
    setProgress(0);
    setCurrentIndex([index, index > currentIndex ? 1 : -1]);
  };
  
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };
  
  return (
    <GalleryContainer>
      <CarouselContainer>
        <ProgressBar progress={progress} />
        <AnimatePresence initial={false} custom={direction}>
          <CarouselSlide
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'tween', duration: 0.5 }}
          >
            <ProjectPreview>
              <ProjectImageWithFallback 
                src={projects[currentIndex].image} 
                alt={projects[currentIndex].title}
              />
              <ProjectInfo>
                <ProjectTitle>{projects[currentIndex].title}</ProjectTitle>
                <ProjectDescription>{projects[currentIndex].description}</ProjectDescription>
                <TechStack>
                  {projects[currentIndex].technologies.map((tech, index) => (
                    <TechTag key={index}>{tech}</TechTag>
                  ))}
                </TechStack>
                <div>
                  <ProjectLink href={projects[currentIndex].githubLink} target="_blank" rel="noopener noreferrer">
                    View GitHub
                  </ProjectLink>
                  <ProjectLink href={projects[currentIndex].liveLink} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </ProjectLink>
                </div>
              </ProjectInfo>
              <ExpandButton>
                <FaExpand />
              </ExpandButton>
            </ProjectPreview>
          </CarouselSlide>
        </AnimatePresence>
        
        <CarouselButton className="left" onClick={handlePrev}>
          <FaArrowLeft />
        </CarouselButton>
        <CarouselButton className="right" onClick={handleNext}>
          <FaArrowRight />
        </CarouselButton>
      </CarouselContainer>
      
      <ThumbsContainer>
        {projects.map((project, index) => (
          <Thumbnail 
            key={index} 
            active={index === currentIndex}
            onClick={() => handleThumbnailClick(index)}
          >
            <ProjectImageWithFallback 
              src={project.image} 
              alt={`Thumbnail for ${project.title}`}
            />
          </Thumbnail>
        ))}
      </ThumbsContainer>
    </GalleryContainer>
  );
};

export default InteractiveGallery;