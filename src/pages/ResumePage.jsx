import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaDownload, FaGraduationCap, FaBriefcase, FaCode, FaUserAlt, FaTools } from 'react-icons/fa';

const PageContainer = styled.div`
  padding-top: 80px;
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
`;

const PageHeader = styled.div`
  background: ${props => props.theme.gradients.dark};
  color: ${props => props.theme.colors.light};
  padding: 60px 0 30px;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before, &::after {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    opacity: 0.1;
    z-index: 0;
  }
  
  &::before {
    background: radial-gradient(circle, ${props => props.theme.colors.primary}50 0%, transparent 70%);
    top: -150px;
    right: -50px;
  }
  
  &::after {
    background: radial-gradient(circle, ${props => props.theme.colors.accent}50 0%, transparent 70%);
    bottom: -150px;
    left: -50px;
  }
`;

const PageTitle = styled(motion.h1)`
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
`;

const Breadcrumb = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  position: relative;
  z-index: 1;
  
  a {
    color: white;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const ResumeSection = styled.section`
  padding: 60px 0;
  position: relative;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
`;

const ResumeContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  position: relative;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ResumeColumn = styled.div``;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;
  
  svg {
    font-size: 1.5rem;
    background-color: rgba(58, 134, 255, 0.1);
    padding: 8px;
    border-radius: 50%;
    box-shadow: 0 0 10px rgba(58, 134, 255, 0.2);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 50px;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
  }
`;

const ResumeItem = styled(motion.div)`
  background-color: ${props => props.theme.colors.darkAccent};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  margin-bottom: 1.5rem;
  border-left: 3px solid ${props => props.theme.colors.primary};
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  }
`;

const ResumeItemHeader = styled.div`
  margin-bottom: 1rem;
`;

const ResumeItemTitle = styled.h3`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.light};
  margin-bottom: 0.5rem;
`;

const ResumeItemSubtitle = styled.h4`
  font-size: 1rem;
  color: ${props => props.theme.colors.secondary};
  font-weight: 500;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  
  a {
    color: ${props => props.theme.colors.secondary};
    text-decoration: none;
    transition: color 0.3s ease;
    
    &:hover {
      color: ${props => props.theme.colors.primary};
    }
  }
`;

const ResumeItemPeriod = styled.div`
  font-size: 0.9rem;
  color: rgba(224, 225, 221, 0.7);
  font-style: italic;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 1px;
    background-color: ${props => props.theme.colors.primary};
  }
`;

const ResumeItemBody = styled.div`
  color: rgba(224, 225, 221, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;
`;

const ResumeItemList = styled.ul`
  padding-left: 1.2rem;
  margin-top: 0.8rem;
  
  li {
    margin-bottom: 0.7rem;
    position: relative;
    
    &::before {
      content: '→';
      color: ${props => props.theme.colors.primary};
      position: absolute;
      left: -1.2rem;
    }
  }
`;

const SkillsContainer = styled.div`
  margin-top: 2rem;
`;

const SkillCategory = styled.div`
  margin-bottom: 2rem;
  background-color: ${props => props.theme.colors.darkAccent};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  border-left: 3px solid ${props => props.theme.colors.accent};
`;

const SkillCategoryTitle = styled.h3`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.light};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: ${props => props.theme.colors.accent};
  }
`;

const SkillGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`;

const SkillTag = styled.span`
  padding: 0.5rem 1rem;
  background-color: rgba(76, 201, 240, 0.1);
  color: ${props => props.theme.colors.secondary};
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(76, 201, 240, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(76, 201, 240, 0.2);
    transform: translateY(-2px);
  }
`;

const DownloadButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  font-weight: 500;
  margin-top: 2rem;
  text-decoration: none;
  box-shadow: 0 4px 10px rgba(58, 134, 255, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 7px 15px rgba(58, 134, 255, 0.4);
    transform: translateY(-3px);
    color: white;
  }
`;

const ResumePage = () => {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <PageContainer>
      <PageHeader>
        <PageTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          My Resume
        </PageTitle>
        <Breadcrumb>
          Home / Resume
        </Breadcrumb>
      </PageHeader>
      
      <ResumeSection>
        <Container>
          <ResumeContent>
            <ResumeColumn>
              <SectionTitle>
                <FaGraduationCap /> Education
              </SectionTitle>
              
              <ResumeItem
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>Software Development & Network Engineering (Co-op)</ResumeItemTitle>
                  <ResumeItemSubtitle>Sheridan College, Oakville, ON</ResumeItemSubtitle>
                  <ResumeItemPeriod>May 2023 - Aug. 2026</ResumeItemPeriod>
                </ResumeItemHeader>
                <ResumeItemBody>
                  <p>Currently pursuing a degree in Software Development & Network Engineering with co-op experience.</p>
                  <ResumeItemList>
                    <li>Coursework: Data Structures & Algorithms, Mobile Development, IT Project Management</li>
                    <li>.NET, Database Design</li>
                    <li>Focused on developing practical skills in web and software development</li>
                  </ResumeItemList>
                </ResumeItemBody>
              </ResumeItem>
              
              <SectionTitle style={{ marginTop: '3rem' }}>
                <FaCode /> Skills
              </SectionTitle>
              
              <SkillsContainer>
                <SkillCategory>
                  <SkillCategoryTitle>
                    <FaCode /> Programming Languages
                  </SkillCategoryTitle>
                  <SkillGroup>
                    <SkillTag>JavaScript</SkillTag>
                    <SkillTag>Python</SkillTag>
                    <SkillTag>C</SkillTag>
                    <SkillTag>C#</SkillTag>
                    <SkillTag>HTML</SkillTag>
                    <SkillTag>CSS</SkillTag>
                    <SkillTag>MySQL</SkillTag>
                  </SkillGroup>
                </SkillCategory>
                
                <SkillCategory>
                  <SkillCategoryTitle>
                    <FaTools /> Frameworks & Tools
                  </SkillCategoryTitle>
                  <SkillGroup>
                    <SkillTag>Angular</SkillTag>
                    <SkillTag>React.js</SkillTag>
                    <SkillTag>VS Code</SkillTag>
                    <SkillTag>Jira</SkillTag>
                    <SkillTag>Git</SkillTag>
                    <SkillTag>AWS (Basic)</SkillTag>
                    <SkillTag>Ionic</SkillTag>
                  </SkillGroup>
                </SkillCategory>
                
                <SkillCategory>
                  <SkillCategoryTitle>
                    <FaUserAlt /> Software
                  </SkillCategoryTitle>
                  <SkillGroup>
                    <SkillTag>Microsoft Office Suite</SkillTag>
                    <SkillTag>Kali Linux</SkillTag>
                    <SkillTag>Sandbox</SkillTag>
                  </SkillGroup>
                </SkillCategory>
              </SkillsContainer>
            </ResumeColumn>
            
            <ResumeColumn>
              <SectionTitle>
                <FaBriefcase /> Experience
              </SectionTitle>
              
              <ResumeItem
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>Full Stack Developer</ResumeItemTitle>
                  <ResumeItemSubtitle>Samskrita Bharati Co-op</ResumeItemSubtitle>
                  <ResumeItemPeriod>Sept. 2024 - Dec. 2024</ResumeItemPeriod>
                </ResumeItemHeader>
                <ResumeItemBody>
                  <p>Worked as a Full Stack Developer focusing on educational tools and language learning applications.</p>
                  <ResumeItemList>
                    <li>Developed interactive language learning games using HTML, CSS, and JavaScript to enhance user engagement</li>
                    <li>Collaborated with a 4-person team to design and implement educational tools using React.js</li>
                    <li>Created intuitive user interfaces through iterative design and team brainstorming sessions</li>
                    <li>Streamlined project workflows to ensure timely delivery of high-quality educational applications</li>
                  </ResumeItemList>
                </ResumeItemBody>
              </ResumeItem>
              
              <ResumeItem
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>Founder & Business Owner</ResumeItemTitle>
                  <ResumeItemSubtitle>
                    <a href="https://www.etsy.com/shop/DaNiPatStore" target="_blank" rel="noopener noreferrer">
                      DaNiPatStore Etsy Marketplace
                    </a>
                  </ResumeItemSubtitle>
                  <ResumeItemPeriod>Mar. 2024 - Present</ResumeItemPeriod>
                </ResumeItemHeader>
                <ResumeItemBody>
                  <p>Established and manage an e-commerce business on the Etsy platform.</p>
                  <ResumeItemList>
                    <li>Established and manage an e-commerce business achieving 22,000+ views and 700+ visitors in two months</li>
                    <li>Generated 10+ sales through organic growth without external promotion</li>
                    <li>Manage end-to-end operations including product design, marketing, and customer service</li>
                    <li>Integrated third-party fulfillment systems to optimize order processing and delivery</li>
                  </ResumeItemList>
                </ResumeItemBody>
              </ResumeItem>
              
              <ResumeItem
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>Community Volunteer</ResumeItemTitle>
                  <ResumeItemSubtitle>Knights of Columbus, Oakville, ON</ResumeItemSubtitle>
                  <ResumeItemPeriod>Feb. 2024 - Present</ResumeItemPeriod>
                </ResumeItemHeader>
                <ResumeItemBody>
                  <p>Active volunteer in community service and charitable initiatives.</p>
                  <ResumeItemList>
                    <li>Lead community outreach initiatives and support local charitable programs</li>
                    <li>Assist in planning and executing community events and fundraising activities</li>
                    <li>Collaborate with team members to organize and implement service projects</li>
                    <li>Demonstrate leadership skills in coordinating volunteer efforts</li>
                  </ResumeItemList>
                </ResumeItemBody>
              </ResumeItem>
              
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <DownloadButton 
                  href="/resume.pdf" 
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaDownload /> Download Resume
                </DownloadButton>
              </div>
            </ResumeColumn>
          </ResumeContent>
        </Container>
      </ResumeSection>
    </PageContainer>
  );
};

export default ResumePage;