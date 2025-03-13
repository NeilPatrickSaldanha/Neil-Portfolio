import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaServer, FaMobileAlt, FaLayerGroup, FaTools } from 'react-icons/fa';

const AboutSection = styled.section`
  padding: 100px 0;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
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

const AboutContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    flex-direction: column;
  }
`;

const AboutText = styled(motion.div)`
  flex: 1;
  padding-right: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding-right: 0;
    margin-bottom: 2rem;
  }
`;

const AboutParagraph = styled.p`
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  line-height: 1.7;
  color: rgba(224, 225, 221, 0.9);
`;

const Highlight = styled.span`
  color: ${props => props.color || props.theme.colors.secondary};
  font-weight: 600;
`;

const CodeComment = styled.div`
  font-family: ${props => props.theme.fonts.code};
  color: ${props => props.theme.colors.success};
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  padding-left: 1rem;
  border-left: 2px solid ${props => props.theme.colors.accent};
  
  &::before {
    content: '//';
    margin-right: 0.5rem;
  }
`;

const SkillsContainer = styled(motion.div)`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
`;

const SkillCard = styled(motion.div)`
  background-color: ${props => props.theme.colors.background};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  transition: ${props => props.theme.transition};
  border: 1px solid rgba(76, 201, 240, 0.1);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: ${props => props.theme.gradients.primary};
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(76, 201, 240, 0.3);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 30%;
    height: 30%;
    background-image: radial-gradient(circle, rgba(76, 201, 240, 0.1) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::after {
    opacity: 1;
  }
`;

const IconContainer = styled.div`
  font-size: 2rem;
  color: ${props => props.theme.colors.accent};
  margin-bottom: 1rem;
  
  background: ${props => props.theme.colors.darkAccent};
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px rgba(76, 201, 240, 0.2);
`;

const SkillTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.8rem;
  color: ${props => props.theme.colors.light};
  display: flex;
  align-items: center;
  
  &::after {
    content: '';
    display: inline-block;
    width: 15px;
    height: 2px;
    background: ${props => props.theme.colors.accent};
    margin-left: 0.5rem;
  }
`;

const SkillDescription = styled.p`
  font-size: 0.9rem;
  color: rgba(224, 225, 221, 0.7);
  line-height: 1.6;
`;

const SkillLevel = styled.div`
  margin-top: 1rem;
  height: 4px;
  background-color: rgba(76, 201, 240, 0.1);
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${props => props.level || '80%'};
    background: ${props => props.theme.gradients.primary};
    border-radius: 4px;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
`;

const TechBadge = styled.div`
  background-color: rgba(76, 201, 240, 0.1);
  border-radius: 50px;
  padding: 0.6rem 1rem;
  font-size: 0.9rem;
  color: ${props => props.theme.colors.secondary};
  border: 1px solid rgba(76, 201, 240, 0.2);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.color || props.theme.colors.accent};
  }
  
  &:hover {
    background-color: rgba(76, 201, 240, 0.2);
    transform: translateY(-3px);
  }
  
  transition: ${props => props.theme.transition};
`;

const CodeBlock = styled.div`
  font-family: ${props => props.theme.fonts.code};
  background-color: rgba(13, 27, 42, 0.7);
  padding: 1rem;
  border-radius: ${props => props.theme.borderRadius};
  margin: 2rem 0;
  border-left: 3px solid ${props => props.theme.colors.accent};
  
  .code-line {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 0.5rem;
    color: rgba(224, 225, 221, 0.8);
    display: flex;
  }
  
  .line-number {
    color: rgba(224, 225, 221, 0.4);
    margin-right: 1rem;
    user-select: none;
  }
  
  .keyword {
    color: ${props => props.theme.colors.accent};
  }
  
  .method {
    color: ${props => props.theme.colors.secondary};
  }
  
  .variable {
    color: ${props => props.theme.colors.primary};
  }
  
  .string {
    color: ${props => props.theme.colors.success};
  }
  
  .comment {
    color: rgba(224, 225, 221, 0.5);
  }
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </SectionTitle>
        
        <AboutContent>
          <AboutText
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AboutParagraph>
              Hello! I'm <Highlight>Neil Patrick Saldanha</Highlight>, a Software Development & Network Engineering student at Sheridan College in Oakville, Ontario. I'm passionate about creating innovative solutions through technology and enjoy tackling complex problems with elegant code.
            </AboutParagraph>
            
            <CodeComment>
              Passionate about technology and helping others
            </CodeComment>
            
            <AboutParagraph>
              My journey in tech combines both education and hands-on experience. I've worked as a <Highlight>Full Stack Developer</Highlight> at Samskrita Bharati, where I developed interactive language learning games and educational tools. I'm also the founder of <Highlight>DaNiPatStore</Highlight>, an Etsy marketplace where I manage all aspects of the e-commerce business.
            </AboutParagraph>
            
            <AboutParagraph>
              I'm fascinated by multilingual applications and have developed projects like <Highlight>Trilingual Word Match Game</Highlight> and <Highlight>Trilingual Word Search Game</Highlight>. Beyond coding, I'm actively involved in my community through the Knights of Columbus, where I lead outreach initiatives and support local charitable programs.
            </AboutParagraph>
            
            <CodeBlock>
              <div className="code-line">
                <span className="line-number">01</span>
                <span>
                  <span className="keyword">const</span> <span className="variable">aboutNeil</span> = {'{'} 
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">02</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">name</span>: <span className="string">"Neil Patrick Saldanha"</span>,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">03</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">education</span>: <span className="string">"Software Development & Network Engineering at Sheridan College"</span>,
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">04</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">skills</span>: [<span className="string">"JavaScript"</span>, <span className="string">"Python"</span>, <span className="string">"HTML/CSS"</span>, <span className="string">"React"</span>, <span className="string">"Angular"</span>],
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">05</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">interests</span>: [<span className="string">"Web Development"</span>, <span className="string">"Language Learning"</span>, <span className="string">"Community Service"</span>]
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">06</span>
                <span>
                  &nbsp;&nbsp;<span className="method">highlightQuality</span>() {'{'} <span className="keyword">return</span> <span className="string">"Problem-solving and team collaboration"</span> {'}'}
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">07</span>
                <span>
                  {'}'} <span className="comment">// Passionate about building innovative solutions</span>
                </span>
              </div>
            </CodeBlock>
            
            <TechStack>
              <TechBadge><FaCode /> JavaScript</TechBadge>
              <TechBadge><FaCode /> Python</TechBadge>
              <TechBadge><FaCode /> HTML & CSS</TechBadge>
              <TechBadge><FaCode /> Angular</TechBadge>
              <TechBadge><FaCode /> MySQL</TechBadge>
              <TechBadge><FaCode /> Git</TechBadge>
            </TechStack>
          </AboutText>
          
          <SkillsContainer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <IconContainer>
                <FaCode />
              </IconContainer>
              <SkillTitle>Frontend Development</SkillTitle>
              <SkillDescription>
                Creating responsive and interactive user interfaces with modern frameworks, HTML, CSS, and JavaScript.
              </SkillDescription>
              <SkillLevel level="85%" />
            </SkillCard>
            
            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <IconContainer>
                <FaServer />
              </IconContainer>
              <SkillTitle>Backend Development</SkillTitle>
              <SkillDescription>
                Building robust server-side applications using Node.js, Express, and databases like MongoDB.
              </SkillDescription>
              <SkillLevel level="75%" />
            </SkillCard>
            
            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <IconContainer>
                <FaLaptopCode />
              </IconContainer>
              <SkillTitle>Software Engineering</SkillTitle>
              <SkillDescription>
                Applying best practices, design patterns, and clean code principles to create maintainable software.
              </SkillDescription>
              <SkillLevel level="80%" />
            </SkillCard>
            
            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.7 }}
            >
              <IconContainer>
                <FaMobileAlt />
              </IconContainer>
              <SkillTitle>Responsive Design</SkillTitle>
              <SkillDescription>
                Creating applications that work seamlessly across all devices and screen sizes.
              </SkillDescription>
              <SkillLevel level="90%" />
            </SkillCard>
          </SkillsContainer>
        </AboutContent>
      </Container>
    </AboutSection>
  );
};

export default About;