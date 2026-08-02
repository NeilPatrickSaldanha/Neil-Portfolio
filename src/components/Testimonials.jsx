import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaCode } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const TestimonialsSection = styled.section`
  padding: 80px 0;
  background: ${props => props.theme.name === 'light'
    ? 'linear-gradient(135deg, #D1E8FA 0%, #B2E1E8 100%)'
    : props.theme.colors.background /* Use the theme's background (black) in dark mode */
  };
  position: relative;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : props.theme.colors.light};
  margin-bottom: 0.5rem;
  text-align: center;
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

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.dark : 'rgba(224, 225, 221, 0.9)'};
  margin-bottom: 2rem;
  text-align: center;
`;

const TestimonialSlider = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  overflow: visible;
  min-height: 300px;
`;

const TestimonialCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? '#FFFFFF' : '#1E2A4A'};
  border-radius: ${props => props.theme.borderRadius};
  padding: 2.5rem;
  box-shadow: ${props => props.theme.boxShadow};
  position: relative;
  z-index: 1;
  margin: 2rem 0;
`;

const Decoration = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  opacity: 0.03;
  z-index: 0;
  
  &::before, &::after {
    content: '</>';
    position: absolute;
    font-family: 'Fira Code', monospace;
    font-size: 120px;
    color: ${props => props.theme.colors.primary};
  }
  
  &::before {
    top: 40px;
    left: 40px;
  }
  
  &::after {
    bottom: 40px;
    right: 40px;
    transform: rotate(180deg);
  }
`;

const TestimonialText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.testimonialText : props.theme.colors.light};
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 2;
  text-align: center;
`;

const TestimonialAuthor = styled.div`
  text-align: center;
  margin-bottom: 1rem;
`;

const AuthorName = styled.h4`
  font-size: 1.2rem;
  color: ${props => props.theme.name === 'light' ? props.theme.colors.testimonialHeading : props.theme.colors.secondary};
  margin-bottom: 0.3rem;
`;

const AuthorTitle = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#666666' : 'rgba(224, 225, 221, 0.7)'};
  font-style: italic;
`;

const NavigationContainer = styled.div`
  width: 100%;
  position: relative;
  padding: 0 30px;
`;

const NavigationButtons = styled.div`
  display: flex;
  justify-content: space-between;
  position: absolute;
  width: calc(100% + 80px);
  left: -40px;
  top: calc(50% - 40px); /* Moved up to be in the middle of the testimonial card */
  transform: translateY(-50%);
  z-index: 10;
`;

const NavButton = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.theme.gradients.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 5px 15px rgba(58, 134, 255, 0.4);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const PaginationDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const PaginationItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  
  .number {
    font-size: 14px;
    font-weight: ${props => props.active ? '700' : '400'};
    color: ${props => props.active 
      ? props.theme.colors.primary 
      : props.theme.name === 'light' ? '#666' : 'rgba(255, 255, 255, 0.6)'};
    margin-bottom: 5px;
    transition: all 0.3s ease;
  }
  
  .dot {
    width: ${props => props.active ? '12px' : '8px'};
    height: ${props => props.active ? '12px' : '8px'};
    border-radius: 50%;
    background-color: ${props => props.active 
      ? props.theme.colors.primary 
      : props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.3)' : 'rgba(76, 201, 240, 0.3)'};
    transition: all 0.3s ease;
  }
  
  &:hover .number {
    color: ${props => props.theme.colors.primary};
  }
  
  &:hover .dot {
    transform: scale(1.2);
    background-color: ${props => props.active 
      ? props.theme.colors.primary 
      : props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.5)' : 'rgba(76, 201, 240, 0.5)'};
  }
`;

// Use the testimonials data from the pasted code
const testimonials = [
  {
    id: 1,
    text: "Neil's technical skills are matched only by his enthusiasm and work ethic. During his time at our co-op program, he quickly became an indispensable team member, contributing valuable insights and solutions to every project he touched. His front-end work is particularly impressive.",
    author: "Ravi Kumar",
    title: "Tech Lead, Samskrita Bharati"
  },
  {
    id: 2,
    text: "Working with Neil was a pleasure. His ability to quickly grasp complex concepts and translate them into elegant code sets him apart. He demonstrates a rare combination of technical excellence and effective communication skills.",
    author: "Michelle Chen",
    title: "Senior Developer, WebTech Solutions"
  },
  {
    id: 3,
    text: "Neil consistently demonstrates a strong work ethic and attention to detail. His contributions to our team projects were instrumental in delivering high-quality results ahead of schedule. I've been particularly impressed by his ability to learn new technologies rapidly.",
    author: "James Wilson",
    title: "Project Manager, TechInnovate"
  },
  {
    id: 4,
    text: "As Neil's instructor, I've watched him tackle challenging assignments with determination and creativity. His projects consistently exceed expectations, and his willingness to help fellow students demonstrates his commitment to the broader developer community.",
    author: "Dr. Sophia Martinez",
    title: "Professor, Sheridan College"
  },
  {
    id: 5,
    text: "Neil brought a fresh perspective to our team. His problem-solving approach and innovative ideas have significantly improved our development process. He has a natural talent for identifying efficient solutions to complex problems.",
    author: "Alex Thompson",
    title: "CTO, StartUp Innovations"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const { isDarkMode } = useContext(ThemeContext);
  
  const testimonialVariants = {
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
  
  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };
  
  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
  };
  
  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };
  
  // Auto-slide testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <TestimonialsSection id="testimonials">
      <Container>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What People Say
          </SectionTitle>
          <SectionSubtitle>
            Feedback from mentors, colleagues, and instructors on my work and collaboration style.
          </SectionSubtitle>
        </div>
        
        <NavigationContainer>
          <TestimonialSlider>
            <NavigationButtons>
              <NavButton onClick={handlePrev} aria-label="Previous testimonial">
                <FaChevronLeft />
              </NavButton>
              <NavButton onClick={handleNext} aria-label="Next testimonial">
                <FaChevronRight />
              </NavButton>
            </NavigationButtons>
            
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={testimonialVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <TestimonialCard>
                <Decoration />
                <TestimonialText>
                  {testimonials[currentIndex].text}
                </TestimonialText>
                <TestimonialAuthor>
                  <AuthorName isDarkMode={isDarkMode}>
                    {testimonials[currentIndex].author}
                  </AuthorName>
                  <AuthorTitle>
                    {testimonials[currentIndex].title}
                  </AuthorTitle>
                </TestimonialAuthor>
              </TestimonialCard>
            </motion.div>
            
            <PaginationDots>
              {testimonials.map((_, index) => (
                <PaginationItem 
                  key={index} 
                  active={index === currentIndex} 
                  onClick={() => handleDotClick(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  <div className="number">{index + 1}</div>
                  <div className="dot"></div>
                </PaginationItem>
              ))}
            </PaginationDots>
          </TestimonialSlider>
        </NavigationContainer>
      </Container>
    </TestimonialsSection>
  );
};

export default Testimonials;