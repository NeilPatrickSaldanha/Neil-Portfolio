import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaDesktop, FaServer, FaLaptopCode, FaMobileAlt, FaRobot, FaArrowRight, FaCode, FaDatabase, FaGraduationCap, FaUsers, FaCog, FaRocket } from 'react-icons/fa';

const AboutSection = styled.section`
  padding: 100px 0;
  background: transparent;
  position: relative;
  z-index: 1;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const AboutText = styled(motion.div)`
  display: flex;
  flex-direction: column;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 1rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    text-align: center;
    
    &::after {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const AboutParagraph = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.8)'};
  margin-bottom: 1.5rem;
`;

const Highlight = styled.span`
  color: ${props => props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary};
  font-weight: 600;
  position: relative;
`;

const CodeBlock = styled.div`
  font-family: ${props => props.theme.fonts.code};
  background-color: ${props => props.theme.name === 'light' ? 'rgba(13, 27, 42, 0.05)' : 'rgba(13, 27, 42, 0.7)'};
  padding: 1rem;
  border-radius: ${props => props.theme.borderRadius};
  margin: 2rem 0;
  border-left: 3px solid ${props => props.theme.colors.accent};
  
  .code-line {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 0.5rem;
    color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.8)'};
    display: flex;
  }
  
  .line-number {
    color: ${props => props.theme.name === 'light' ? '#999999' : 'rgba(255, 255, 255, 0.95)'};
    margin-right: 1rem;
    user-select: none;
  }
  
  .keyword {
    color: ${props => props.theme.colors.accent};
  }
  
  .method {
    color: ${props => props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary};
  }
  
  .variable {
    color: ${props => props.theme.colors.primary};
  }
  
  .string {
    color: ${props => props.theme.name === 'light' ? '#299b84ff' : props.theme.colors.success};
  }
  
  .comment {
    color: ${props => props.theme.name === 'light' ? '#ffffffff' : 'rgba(255, 255, 255, 1)'};
  }
`;

const ProjectButton = styled(motion.div)`
  margin-top: 2rem;
  
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: ${props => props.theme.gradients.primary};
    color: white;
    text-decoration: none;
    border-radius: ${props => props.theme.borderRadius};
    font-weight: 600;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(58, 134, 255, 0.4);
    }
  }
`;

const SkillsContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? 'white' : 'rgba(13, 27, 42, 0.5)'};
  padding: 2rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  border-left: 3px solid ${props => props.getColor || props.theme.colors.primary};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.2'});
  }
`;

const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background: ${props => props.bgColor || props.theme.gradients.primary};
  border-radius: 50%;
  margin-bottom: 1.5rem;
  
  svg {
    font-size: 1.5rem;
    color: white;
  }
`;

const SkillTitle = styled.h3`
  font-size: 1.3rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 1rem;
  font-weight: 600;
`;

const SkillDescription = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.name === 'light' ? '#666666' : 'rgba(224, 225, 221, 0.7)'};
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const TechBadge = styled.span`
  padding: 0.3rem 0.8rem;
  background-color: ${props => props.bgColor || (props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)')};
  color: ${props => props.textColor || (props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary)};
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  
  svg {
    font-size: 0.7rem;
  }
`;

const SkillLevel = styled.div`
  width: 100%;
  height: 6px;
  background-color: ${props => props.theme.name === 'light' ? '#E0E0E0' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 3px;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.level};
    background: ${props => props.skillColor || props.theme.gradients.primary};
    border-radius: 3px;
    transition: width 1s ease-in-out;
  }
`;

const TraitsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const TraitCard = styled(motion.div)`
  background-color: ${props => props.theme.name === 'light' ? 'white' : 'rgba(13, 27, 42, 0.5)'};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  text-align: center;
  border-top: 3px solid ${props => props.borderColor};
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.2'});
  }
`;

const TraitIcon = styled.div`
  font-size: 2rem;
  color: ${props => props.iconColor};
  margin-bottom: 1rem;
`;

const TraitTitle = styled.h4`
  font-size: 1.1rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const TraitDescription = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#666666' : 'rgba(224, 225, 221, 0.7)'};
  line-height: 1.5;
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <AboutContent>
          <AboutText>
            <SectionTitle
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              About Me
            </SectionTitle>
            
            <AboutParagraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              I'm a 2nd year student studying <Highlight>Software Development & Network Engineering</Highlight> at Sheridan College in Oakville, Ontario. I'm passionate about creating innovative solutions through technology and enjoy tackling complex problems with elegant code.
            </AboutParagraph>
            
            <AboutParagraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              My journey in tech combines both education and hands-on experience. I've worked as a <Highlight>Full Stack Developer</Highlight> at Samskrita Bharati for my first internship for 4 months, where I developed interactive language learning games and educational tools. I'm also the founder of <Highlight>DaNiPatStore</Highlight>, where I manage all aspects of my e-commerce business.
            </AboutParagraph>
            
            <AboutParagraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              I've developed projects like <Highlight>EscapeSync SaaS Platform</Highlight>, <Highlight>Speed Typing Test</Highlight>, <Highlight>Weather Forecast App</Highlight> and 2 Projects during my internship at Samskrita Bharti: <Highlight>Sanskrit Word Match Game</Highlight> and <Highlight>Sanskrit Word Search Game</Highlight>. Beyond coding, I'm actively involved in my community through the <Highlight>Knights of Columbus</Highlight>, where I lead outreach initiatives and support local charitable programs!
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
                  &nbsp;&nbsp;<span className="variable">skills</span>: [<span className="string">"JavaScript"</span>, <span className="string">"React"</span>, <span className="string">"Python"</span>, <span className="string">"SaaS Development"</span>, <span className="string">"AI Automation"</span>],
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">05</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">interests</span>: [<span className="string">"Web Development"</span>, <span className="string">"SaaS Platforms"</span>, <span className="string">"AI Automation"</span>, <span className="string">"Community Service"</span>],
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">06</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">workExperience</span>: {'{'} <span className="variable">current</span>: <span className="string">"Frontend Developer at Samskrita Bharati"</span> {'}'},
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">07</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">personalTraits</span>: [<span className="string">"Helpful"</span>, <span className="string">"Outspoken"</span>, <span className="string">"Responsible"</span>],
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">08</span>
                <span>
                  &nbsp;&nbsp;<span className="variable">hobbies</span>: [<span className="string">"Following Soccer Leagues"</span>, <span className="string">"Building SaaS Platforms"</span>],
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">09</span>
                <span>
                  &nbsp;&nbsp;<span className="method">highlightQuality</span>() {'{'} <span className="keyword">return</span> <span className="string">"Problem-solving and team collaboration"</span> {'}'},
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">10</span>
                <span>
                  &nbsp;&nbsp;<span className="method">workEthic</span>() {'{'} <span className="keyword">return</span> <span className="string">"Responsible and detail-oriented"</span> {'}'}
                </span>
              </div>
              <div className="code-line">
                <span className="line-number">11</span>
                <span>
                  {'}'};
                </span>
              </div>
            </CodeBlock>
              
            <ProjectButton
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/projects">
                View My Projects <FaArrowRight />
              </Link>
            </ProjectButton>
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
              getColor="#3B82F6"
            >
              <IconContainer bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaDesktop />
              </IconContainer>
              <SkillTitle>Frontend Development</SkillTitle>
              <SkillDescription>
                Creating responsive and interactive user interfaces with modern frameworks, HTML, CSS, and JavaScript.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(59, 130, 246, 0.1)" textColor="#1D4ED8">JavaScript</TechBadge>
                <TechBadge bgColor="rgba(59, 130, 246, 0.1)" textColor="#1D4ED8">React</TechBadge>
                <TechBadge bgColor="rgba(59, 130, 246, 0.1)" textColor="#1D4ED8">HTML & CSS</TechBadge>
              </TechStack>
              <SkillLevel level="85%" skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 }}
              getColor="#10B981"
            >
              <IconContainer bgColor="linear-gradient(135deg, #10B981, #059669)">
                <FaServer />
              </IconContainer>
              <SkillTitle>Backend Development</SkillTitle>
              <SkillDescription>
                Building robust server-side applications using Node.js, Express, and databases like MongoDB.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#059669">Node.js</TechBadge>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#059669">Express</TechBadge>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#059669">MongoDB</TechBadge>
              </TechStack>
              <SkillLevel level="75%" skillColor="linear-gradient(135deg, #10B981, #059669)" />
            </SkillCard>
            
            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 }}
              getColor="#8B5CF6"
            >
              <IconContainer bgColor="linear-gradient(135deg, #8B5CF6, #7C3AED)">
                <FaLaptopCode />
              </IconContainer>
              <SkillTitle>Software Engineering</SkillTitle>
              <SkillDescription>
                Applying best practices, design patterns, and clean code principles to create maintainable software.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(139, 92, 246, 0.1)" textColor="#7C3AED">Python</TechBadge>
                <TechBadge bgColor="rgba(139, 92, 246, 0.1)" textColor="#7C3AED">Git</TechBadge>
                <TechBadge bgColor="rgba(139, 92, 246, 0.1)" textColor="#7C3AED">CI/CD</TechBadge>
              </TechStack>
              <SkillLevel level="80%" skillColor="linear-gradient(135deg, #8B5CF6, #7C3AED)" />
            </SkillCard>
            
            

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.8 }}
              getColor="#EF4444"
            >
              <IconContainer bgColor="linear-gradient(135deg, #EF4444, #DC2626)">
                <FaRobot />
              </IconContainer>
              <SkillTitle>AI Automation</SkillTitle>
              <SkillDescription>
                Building intelligent workflows and automation systems using n8n, Make.com, and OpenAI APIs.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(239, 68, 68, 0.1)" textColor="#DC2626">n8n</TechBadge>
                <TechBadge bgColor="rgba(239, 68, 68, 0.1)" textColor="#DC2626">Make.com</TechBadge>
                <TechBadge bgColor="rgba(239, 68, 68, 0.1)" textColor="#DC2626">OpenAI</TechBadge>
              </TechStack>
              <SkillLevel level="82%" skillColor="linear-gradient(135deg, #EF4444, #DC2626)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.9 }}
              getColor="#06B6D4"
            >
              <IconContainer bgColor="linear-gradient(135deg, #06B6D4, #0891B2)">
                <FaDatabase />
              </IconContainer>
              <SkillTitle>Database Management</SkillTitle>
              <SkillDescription>
                Designing and implementing efficient database structures using SQL and NoSQL solutions.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(6, 182, 212, 0.1)" textColor="#0891B2">MySQL</TechBadge>
                <TechBadge bgColor="rgba(6, 182, 212, 0.1)" textColor="#0891B2">MongoDB</TechBadge>
                <TechBadge bgColor="rgba(6, 182, 212, 0.1)" textColor="#0891B2">Firebase</TechBadge>
              </TechStack>
              <SkillLevel level="75%" skillColor="linear-gradient(135deg, #06B6D4, #0891B2)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 1.0 }}
              getColor="#fc06cfff"
            >
              <IconContainer bgColor="linear-gradient(135deg, #fc06cfff, #fc06cfff)">
                <FaRocket />
              </IconContainer>
              <SkillTitle>SaaS Development</SkillTitle>
              <SkillDescription>
                Building complete Software-as-a-Service platforms with authentication, database management, and cloud services.
              </SkillDescription>
              <TechStack>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#fc06cfff">Supabase</TechBadge>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#fc06cfff">SaaS</TechBadge>
                <TechBadge bgColor="rgba(16, 185, 129, 0.1)" textColor="#fc06cfff">Cloud Storage</TechBadge>
              </TechStack>
              <SkillLevel level="85%" skillColor="linear-gradient(135deg, #fc06cfff, #ff00bbff)" />
            </SkillCard>
          </SkillsContainer>
        </AboutContent>

        <TraitsContainer>
          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.0 }}
            borderColor="#8B5CF6"
          >
            <TraitIcon iconColor="#8B5CF6">
              <FaGraduationCap />
            </TraitIcon>
            <TraitTitle>Continuous Learning</TraitTitle>
            <TraitDescription>
              I'm constantly expanding my knowledge through online courses, documentation, and project-based learning. I believe that staying curious and adaptable is essential in the ever-evolving tech landscape.
            </TraitDescription>
          </TraitCard>

          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.1 }}
            borderColor="#10B981"
          >
            <TraitIcon iconColor="#10B981">
              <FaCog />
            </TraitIcon>
            <TraitTitle>Problem Solving</TraitTitle>
            <TraitDescription>
              I enjoy breaking down complex problems into manageable solutions. My analytical approach helps me create efficient and effective code that addresses real user needs.
            </TraitDescription>
          </TraitCard>

          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.2 }}
            borderColor="#F59E0B"
          >
            <TraitIcon iconColor="#F59E0B">
              <FaUsers />
            </TraitIcon>
            <TraitTitle>Adaptability</TraitTitle>
            <TraitDescription>
              Technology evolves rapidly, and I pride myself on quickly adapting to new tools, frameworks, and methodologies. This flexibility allows me to choose the best approach for each unique project challenge.
            </TraitDescription>
          </TraitCard>
        </TraitsContainer>
      </Container>
    </AboutSection>
  );
};

export default About;