import React, { useContext } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FaChartLine, FaBrain, FaRocket, FaLightbulb, FaHashtag, FaClock, FaExternalLinkAlt, FaUsers, FaDatabase, FaShieldAlt } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const FeaturedContainer = styled.section`
  padding: 80px 0;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
  overflow: hidden;
  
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
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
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

const FeaturedContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const FeaturedImageContainer = styled(motion.div)`
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.boxShadow};
  position: relative;
  width: 100%;
  height: 0;
  padding-top: 75%;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
`;

const ProjectVisual = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  padding: 2rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, 
      rgba(26, 26, 46, 0.9) 0%, 
      rgba(22, 33, 62, 0.9) 50%, 
      rgba(15, 52, 96, 0.9) 100%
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

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const glow = keyframes`
  0%, 100% { filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2)) drop-shadow(0 0 20px rgba(58, 134, 255, 0.3)); }
  50% { filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2)) drop-shadow(0 0 30px rgba(58, 134, 255, 0.6)); }
`;

const ProjectIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  animation: ${float} 3s ease-in-out infinite, ${glow} 2s ease-in-out infinite;
  cursor: pointer;
  transition: transform 0.3s ease;
  position: relative;
  z-index: 2;
  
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
  position: relative;
  z-index: 2;
  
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

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const SkillsTitle = styled.h4`
  font-size: 1.4rem;
  margin: 2rem 0 1rem;
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  background-color: ${props => props.theme.name === 'light' ? 'rgba(240, 248, 255, 0.8)' : 'rgba(13, 27, 42, 0.5)'};
  border-radius: ${props => props.theme.borderRadius};
  padding: 1rem;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  transition: ${props => props.theme.transition};
  
  &:hover {
    transform: translateY(-5px);
    border-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.3)' : 'rgba(76, 201, 240, 0.3)'};
    box-shadow: 0 5px 15px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.2'});
  }
`;

const SkillHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 0.8rem;
  
  svg {
    color: ${props => props.theme.colors.accent};
    font-size: 1.2rem;
  }
  
  h5 {
    margin: 0;
    font-size: 1rem;
    color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  }
`;

const SkillDescription = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.8)'};
  line-height: 1.5;
`;

const FeaturedInfo = styled(motion.div)`
  color: ${props => props.theme.name === 'light' ? '#333333' : props.theme.colors.light};
`;

const FeaturedTitle = styled.h3`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  
  span {
    color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.accent};
  }
`;

const FeaturedDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.9)'};
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? 'rgba(240, 248, 255, 0.8)' : 'rgba(13, 27, 42, 0.5)'};
  border-radius: ${props => props.theme.borderRadius};
  padding: 1.5rem;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  
  .icon {
    font-size: 2rem;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 1rem;
  }
  
  .value {
    font-size: 1.8rem;
    font-weight: 700;
    color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
    margin-bottom: 0.5rem;
  }
  
  .label {
    font-size: 0.9rem;
    color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
  }
`;

const ProjectButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem 2rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border-radius: ${props => props.theme.borderRadius};
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(58, 134, 255, 0.3);
  transition: all 0.3s ease;
  margin-top: 1rem;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(58, 134, 255, 0.4);
    color: white;
    cursor: pointer;
  }
  
  svg {
    transition: transform 0.3s ease;
  }
  
  &:hover svg {
    transform: translateX(5px);
  }
`;

const FeaturedProject = () => {
  const { isDarkMode } = useContext(ThemeContext);
  
  return (
    <FeaturedContainer>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Project
        </SectionTitle>
        
        <FeaturedContent>
          <LeftColumn>
            <FeaturedImageContainer
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ProjectVisual>
                <ProjectIcon>🏠</ProjectIcon>
                <LiveIndicator>
                  LIVE DEMO
                </LiveIndicator>
              </ProjectVisual>
            </FeaturedImageContainer>
            
            <SkillsTitle>Key SaaS Features</SkillsTitle>
            <SkillsGrid>
              <SkillCard>
                <SkillHeader>
                  <FaUsers />
                  <h5>User Authentication</h5>
                </SkillHeader>
                <SkillDescription>
                  Complete user management system with secure registration, login, and profile management.
                </SkillDescription>
              </SkillCard>
              
              <SkillCard>
                <SkillHeader>
                  <FaDatabase />
                  <h5>Real-time Database</h5>
                </SkillHeader>
                <SkillDescription>
                  Supabase integration for instant data updates, room management, and user interactions.
                </SkillDescription>
              </SkillCard>
              
              <SkillCard>
                <SkillHeader>
                  <FaHashtag />
                  <h5>Advanced Search & Filter</h5>
                </SkillHeader>
                <SkillDescription>
                  Intelligent search with real-time filtering by theme, location, difficulty, and more.
                </SkillDescription>
              </SkillCard>
              
              <SkillCard>
                <SkillHeader>
                  <FaClock />
                  <h5>Favorites System</h5>
                </SkillHeader>
                <SkillDescription>
                  Personal favorites management allowing users to save and organize their preferred rooms.
                </SkillDescription>
              </SkillCard>
              
              <SkillCard>
                <SkillHeader>
                  <FaShieldAlt />
                  <h5>Role-based Access</h5>
                </SkillHeader>
                <SkillDescription>
                  Secure permissions system where users can only edit and delete rooms they created.
                </SkillDescription>
              </SkillCard>
              
              <SkillCard>
                <SkillHeader>
                  <FaRocket />
                  <h5>File Upload & Storage</h5>
                </SkillHeader>
                <SkillDescription>
                  Integrated image upload system with cloud storage for escape room photos and assets.
                </SkillDescription>
              </SkillCard>
            </SkillsGrid>
          </LeftColumn>
          
          <FeaturedInfo
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <FeaturedTitle>
              <span>EscapeSync:</span> Complete SaaS Escape Room Platform
            </FeaturedTitle>
            
            <FeaturedDescription>
              I built EscapeSync as a comprehensive SaaS platform using modern software composing techniques with AI assistance. This project demonstrates full-stack development skills including user authentication, database management, real-time features, and cloud storage integration.
            </FeaturedDescription>
            
            <StatGrid>
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaBrain className="icon" />
                <div className="value">SaaS</div>
                <div className="label">Platform</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaUsers className="icon" />
                <div className="value">Multi</div>
                <div className="label">User System</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaDatabase className="icon" />
                <div className="value">Real-time</div>
                <div className="label">Database</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaRocket className="icon" />
                <div className="value">Cloud</div>
                <div className="label">Storage</div>
              </StatCard>
            </StatGrid>
            
            <FeaturedDescription>
              The platform includes sophisticated features like role-based permissions, favorites management, advanced search capabilities, file uploads, and responsive design. Built with React, Supabase, and modern development practices following software composing methodology.
            </FeaturedDescription>
            
            <ProjectButton
              href="https://68c087ab48700d790d81128d--capable-scone-230b8c.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              View Live Demo <FaExternalLinkAlt />
            </ProjectButton>
          </FeaturedInfo>
        </FeaturedContent>
      </Container>
    </FeaturedContainer>
  );
};

export default FeaturedProject;