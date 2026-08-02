import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaDesktop, FaServer, FaDatabase, FaCode, FaTools, FaMobileAlt } from 'react-icons/fa';

const SkillShowcaseSection = styled.section`
  padding: 80px 0;
  background-color: ${props => props.theme.colors.background};
  position: relative;
  min-height: 60vh;
  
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

const SectionDescription = styled(motion.p)`
  font-size: 1.1rem;
  color: rgba(224, 225, 221, 0.9);
  max-width: 800px;
  margin-bottom: 3rem;
`;

const CategoriesContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    gap: 0.5rem;
  }
`;

const CategoryButton = styled(motion.button)`
  background-color: ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.1)'};
  color: ${props => props.active ? 'white' : props.theme.colors.light};
  border: 1px solid ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.2)'};
  padding: 0.7rem 1.2rem;
  border-radius: ${props => props.theme.borderRadius};
  cursor: pointer;
  transition: ${props => props.theme.transition};
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    font-size: 1.2rem;
  }
  
  &:hover {
    background-color: ${props => props.active ? props.theme.colors.primary : 'rgba(76, 201, 240, 0.2)'};
    transform: translateY(-3px);
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: 0.9rem;
    padding: 0.6rem 1rem;
  }
`;

const SkillsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled(motion.div)`
  background-color: ${props => props.theme.colors.darkAccent};
  border-radius: ${props => props.theme.borderRadius};
  padding: 1.5rem;
  box-shadow: ${props => props.theme.boxShadow};
  border: 1px solid rgba(76, 201, 240, 0.1);
  transition: ${props => props.theme.transition};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    border-color: rgba(76, 201, 240, 0.3);
  }
`;

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
`;

const SkillName = styled.h3`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.light};
  margin: 0;
`;

const SkillLevel = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
`;

const ProgressContainer = styled.div`
  height: 8px;
  background-color: rgba(76, 201, 240, 0.1);
  border-radius: 4px;
  margin-bottom: 1rem;
  overflow: hidden;
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  background: ${props => props.theme.gradients.primary};
  border-radius: 4px;
  width: ${props => props.percentage}%;
`;

const SkillDescription = styled.p`
  font-size: 0.95rem;
  color: rgba(224, 225, 221, 0.8);
  margin: 1rem 0;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const SkillTag = styled.span`
  background-color: rgba(76, 201, 240, 0.1);
  color: ${props => props.theme.colors.secondary};
  padding: 0.3rem 0.6rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid rgba(76, 201, 240, 0.2);
`;

const EmptyStateMessage = styled.div`
  text-align: center;
  padding: 3rem;
  background-color: rgba(76, 201, 240, 0.05);
  border-radius: ${props => props.theme.borderRadius};
  color: ${props => props.theme.colors.light};
`;

const SkillsShowcase = () => {
  const skillCategories = [
    { id: 'all', name: 'All Skills', icon: <FaCode /> },
    { id: 'frontend', name: 'Frontend', icon: <FaDesktop /> },
    { id: 'backend', name: 'Backend', icon: <FaServer /> },
    { id: 'database', name: 'Database', icon: <FaDatabase /> },
    { id: 'tools', name: 'Tools', icon: <FaTools /> },
    { id: 'mobile', name: 'Mobile', icon: <FaMobileAlt /> }
  ];
  
  const skills = [
    {
      id: 1,
      name: 'JavaScript',
      level: 'Advanced',
      percentage: 85,
      category: 'frontend',
      description: 'Proficient in modern ES6+ JavaScript with experience in functional programming concepts.',
      tags: ['ES6+', 'Async/Await', 'DOM Manipulation']
    },
    {
      id: 2,
      name: 'React.js',
      level: 'Intermediate',
      percentage: 75,
      category: 'frontend',
      description: 'Experience building interactive UIs with hooks, context API, and state management.',
      tags: ['Hooks', 'Context API', 'Components']
    },
    {
      id: 3,
      name: 'HTML & CSS',
      level: 'Advanced',
      percentage: 90,
      category: 'frontend',
      description: 'Strong foundation in semantic HTML and modern CSS including Flexbox and Grid.',
      tags: ['Flexbox', 'CSS Grid', 'Responsive Design']
    },
    {
      id: 4,
      name: 'Node.js',
      level: 'Intermediate',
      percentage: 70,
      category: 'backend',
      description: 'Building RESTful APIs and server-side applications with Express and Node.',
      tags: ['Express', 'API Development', 'Middleware']
    },
    {
      id: 5,
      name: 'MongoDB',
      level: 'Intermediate',
      percentage: 65,
      category: 'database',
      description: 'Schema design, CRUD operations, and aggregation framework in MongoDB.',
      tags: ['Mongoose', 'CRUD', 'NoSQL']
    },
    {
      id: 6,
      name: 'MySQL',
      level: 'Intermediate',
      percentage: 75,
      category: 'database',
      description: 'Relational database design, SQL queries, and database optimization.',
      tags: ['SQL', 'Database Design', 'Queries']
    },
    {
      id: 7,
      name: 'Git & GitHub',
      level: 'Intermediate',
      percentage: 80,
      category: 'tools',
      description: 'Version control, branching strategies, and collaborative workflows.',
      tags: ['Version Control', 'CI/CD', 'Collaboration']
    },
    {
      id: 8,
      name: 'Responsive Design',
      level: 'Advanced',
      percentage: 90,
      category: 'frontend',
      description: 'Creating applications that work seamlessly across all devices and screen sizes.',
      tags: ['Mobile-First', 'Media Queries', 'Adaptability']
    },
    {
      id: 9,
      name: 'Python',
      level: 'Intermediate',
      percentage: 70,
      category: 'backend',
      description: 'Data analysis, automation scripts, and backend development with Flask.',
      tags: ['Flask', 'Data Processing', 'Scripting']
    },
    {
      id: 10,
      name: 'RESTful APIs',
      level: 'Intermediate',
      percentage: 75,
      category: 'backend',
      description: 'Designing and consuming RESTful APIs with proper status codes and methods.',
      tags: ['HTTP', 'CRUD Operations', 'Endpoint Design']
    },
    {
      id: 11,
      name: 'AWS Basics',
      level: 'Beginner',
      percentage: 55,
      category: 'tools',
      description: 'Working with S3, Lambda, and basic deployment on AWS services.',
      tags: ['S3', 'EC2', 'Lambda']
    },
    {
      id: 12,
      name: 'Mobile Development',
      level: 'Beginner',
      percentage: 60,
      category: 'mobile',
      description: 'Creating mobile applications using React Native for cross-platform development.',
      tags: ['React Native', 'Mobile UI', 'App Development']
    }
  ];
  
  const [activeCategory, setActiveCategory] = useState('all');
  
  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);
  
  return (
    <SkillShowcaseSection id="skills">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Technical Skills
        </SectionTitle>
        
        <SectionDescription
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          With a solid foundation in both frontend and backend technologies, I build responsive, 
          user-friendly applications with clean, maintainable code. Here's a breakdown of my technical expertise.
        </SectionDescription>
        
        <CategoriesContainer>
          {skillCategories.map((category) => (
            <CategoryButton
              key={category.id}
              active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.icon} {category.name}
            </CategoryButton>
          ))}
        </CategoriesContainer>
        
        {filteredSkills.length > 0 ? (
          <SkillsGrid
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {filteredSkills.map((skill, index) => (
              <SkillCard
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <SkillHeader>
                  <SkillName>{skill.name}</SkillName>
                  <SkillLevel>{skill.level}</SkillLevel>
                </SkillHeader>
                
                <ProgressContainer>
                  <ProgressBar 
                    percentage={skill.percentage}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 * index }}
                  />
                </ProgressContainer>
                
                <SkillDescription>{skill.description}</SkillDescription>
                
                <SkillTags>
                  {skill.tags.map((tag, tagIndex) => (
                    <SkillTag key={tagIndex}>{tag}</SkillTag>
                  ))}
                </SkillTags>
              </SkillCard>
            ))}
          </SkillsGrid>
        ) : (
          <EmptyStateMessage>
            No skills found in this category. Please select another category.
          </EmptyStateMessage>
        )}
      </Container>
    </SkillShowcaseSection>
  );
};

export default SkillsShowcase;