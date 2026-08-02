import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaDesktop, FaServer, FaLaptopCode, FaRobot, FaArrowRight, FaDatabase, FaGraduationCap, FaUsers, FaCog, FaRocket } from 'react-icons/fa';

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
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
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
    color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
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
  border-left: 3px solid ${props => props.$getColor || props.theme.colors.primary};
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
  background: ${props => props.$bgColor || props.theme.gradients.primary};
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
  background-color: ${props => props.$bgColor || (props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)')};
  color: ${props => props.$textColor || (props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary)};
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
    width: ${props => props.$level};
    background: ${props => props.$skillColor || props.theme.gradients.primary};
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
  border-top: 3px solid ${props => props.$borderColor};
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.2'});
  }
`;

const TraitIcon = styled.div`
  font-size: 2rem;
  color: ${props => props.$iconColor};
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
              I'm a <Highlight>Software Development & Network Engineering</Highlight> co-op student at Sheridan College in Oakville, Ontario. I like using tech to solve real problems, and these days that mostly means building <Highlight>AI automation systems</Highlight> that handle work people used to do by hand.
            </AboutParagraph>
            
            <AboutParagraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              I've picked up just as much from hands-on work as I have in class. Most recently I was an <Highlight>AI Automation Developer</Highlight> at SISales, building n8n workflows that tie together lead generation, enrichment, and outreach, then a <Highlight>QA Automation Engineer</Highlight> co-op at Flynn Group of Companies, testing internal applications with Selenium and C#. Before that I was a Full Stack Developer at Samskrita Bharati, and I earlier handled an E-commerce business, <Highlight>DaNiPatStore</Highlight>, where I handle everything myself.
            </AboutParagraph>
            
            <AboutParagraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Lately I've been building things like an <Highlight>AI Lead Triage & Routing Engine</Highlight>, a <Highlight>Human-in-the-Loop Invoice Processing System</Highlight>, a production <Highlight>RAG Pipeline</Highlight> for document Q&A built in Python, and a 5-workflow <Highlight>Order-to-Cash Automation Suite</Highlight>. I've also built the <Highlight>EscapeSync SaaS Platform</Highlight>, a <Highlight>Speed Typing Test</Highlight>, and two Sanskrit learning games during my internship at Samskrita Bharti. Outside of coding, I'm active in my community through the <Highlight>Knights of Columbus</Highlight>, where I help lead outreach and support local charity programs.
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
                  &nbsp;&nbsp;<span className="variable">skills</span>: [<span className="string">"JavaScript"</span>, <span className="string">"React"</span>, <span className="string">"Python"</span>, <span className="string">"n8n"</span>, <span className="string">"AI Automation"</span>, <span className="string">"SaaS Development"</span>],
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
                  &nbsp;&nbsp;<span className="variable">workExperience</span>: {'{'} <span className="variable">recent</span>: <span className="string">"QA Automation Engineer at Flynn Group of Companies"</span> {'}'},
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
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaDesktop />
              </IconContainer>
              <SkillTitle>Frontend Development</SkillTitle>
              <SkillDescription>
                Building responsive, interactive interfaces with modern frameworks, HTML, CSS, and JavaScript.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">JavaScript</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">React</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">HTML & CSS</TechBadge>
              </TechStack>
              <SkillLevel $level="85%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 }}
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaServer />
              </IconContainer>
              <SkillTitle>Backend Development</SkillTitle>
              <SkillDescription>
                Building server-side apps with Node.js, Express, and databases like MongoDB.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Node.js</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Express</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">MongoDB</TechBadge>
              </TechStack>
              <SkillLevel $level="75%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.6 }}
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaLaptopCode />
              </IconContainer>
              <SkillTitle>Software Engineering</SkillTitle>
              <SkillDescription>
                Writing clean, maintainable code using solid design patterns and good habits I've picked up along the way.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Python</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Git</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">CI/CD</TechBadge>
              </TechStack>
              <SkillLevel $level="80%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>



            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.8 }}
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaRobot />
              </IconContainer>
              <SkillTitle>AI Automation</SkillTitle>
              <SkillDescription>
                Building automation workflows and AI systems using n8n, Make.com, and OpenAI APIs.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">n8n</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Make.com</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">OpenAI</TechBadge>
              </TechStack>
              <SkillLevel $level="82%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.9 }}
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaDatabase />
              </IconContainer>
              <SkillTitle>Database Management</SkillTitle>
              <SkillDescription>
                Designing efficient database structures using SQL and NoSQL.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">MySQL</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">MongoDB</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Firebase</TechBadge>
              </TechStack>
              <SkillLevel $level="75%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>

            <SkillCard
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 1.0 }}
              $getColor="#3B82F6"
            >
              <IconContainer $bgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)">
                <FaRocket />
              </IconContainer>
              <SkillTitle>SaaS Development</SkillTitle>
              <SkillDescription>
                Building full SaaS platforms, from authentication to database management to cloud services.
              </SkillDescription>
              <TechStack>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Supabase</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">SaaS</TechBadge>
                <TechBadge $bgColor="rgba(59, 130, 246, 0.1)" $textColor="#1D4ED8">Cloud Storage</TechBadge>
              </TechStack>
              <SkillLevel $level="85%" $skillColor="linear-gradient(135deg, #3B82F6, #1D4ED8)" />
            </SkillCard>
          </SkillsContainer>
        </AboutContent>

        <TraitsContainer>
          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.0 }}
            $borderColor="#3B82F6"
          >
            <TraitIcon $iconColor="#3B82F6">
              <FaGraduationCap />
            </TraitIcon>
            <TraitTitle>Continuous Learning</TraitTitle>
            <TraitDescription>
              I'm always learning, whether that's through online courses, docs, or just building something new. Staying curious matters a lot in tech since things change so fast.
            </TraitDescription>
          </TraitCard>

          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.1 }}
            $borderColor="#3B82F6"
          >
            <TraitIcon $iconColor="#3B82F6">
              <FaCog />
            </TraitIcon>
            <TraitTitle>Problem Solving</TraitTitle>
            <TraitDescription>
              I like breaking big problems down into smaller, manageable pieces. That's how I end up writing code that actually solves what the user needs.
            </TraitDescription>
          </TraitCard>

          <TraitCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.2 }}
            $borderColor="#3B82F6"
          >
            <TraitIcon $iconColor="#3B82F6">
              <FaUsers />
            </TraitIcon>
            <TraitTitle>Adaptability</TraitTitle>
            <TraitDescription>
              Tech moves fast, and I'm quick to pick up new tools, frameworks, and ways of doing things. That means I can pick whatever approach actually fits the project instead of forcing one tool to do everything.
            </TraitDescription>
          </TraitCard>
        </TraitsContainer>
      </Container>
    </AboutSection>
  );
};

export default About;