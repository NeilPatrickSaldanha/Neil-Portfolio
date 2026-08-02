import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaDownload,
  FaRobot,
  FaBrain,
  FaPlug,
  FaComments,
  FaHandsHelping
} from 'react-icons/fa';

const TimelineSection = styled.section`
  padding: 100px 0;
  background: transparent;
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
`;

const TitleAndBreadcrumb = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    align-items: center;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.5rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
    
    @media (max-width: ${props => props.theme.breakpoints.md}) {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const Breadcrumb = styled.div`
  font-size: 1rem;
  color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.8)'};
  margin-top: 1rem;
`;

const DownloadButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.2rem 3rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border-radius: 25px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(58, 134, 255, 0.3);
  transition: all 0.3s ease;
  margin: 2rem 0;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(58, 134, 255, 0.4);
    color: white;
  }

  
  svg {
    transition: transform 0.3s ease;
  }
  
  &:hover svg {
    transform: scale(1.1);
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: 0.8rem 1.5rem;
    font-size: 0.9rem;
  }
`;

const ResumeContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  flex: 1;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ResumeColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const SectionSubTitle = styled.h3`
  font-size: 1.8rem;
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.primary};
margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;
  
  svg {
    font-size: 1.5rem;
    background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(58, 134, 255, 0.1)'};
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
  background-color: ${props => props.theme.name === 'light' ? 'white' : 'rgba(13, 27, 42, 0.5)'};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  margin-bottom: 1.5rem;
  border-left: 3px solid ${props => props.theme.colors.primary};
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, ${props => props.theme.name === 'light' ? '0.1' : '0.2'});
  }
`;

const ResumeItemHeader = styled.div`
  margin-bottom: 1rem;
`;

const ResumeItemTitle = styled.h4`
  font-size: 1.2rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.5rem;
`;

const ResumeItemSubtitle = styled.h5`
  font-size: 1rem;
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const ResumeItemOrgNote = styled.div`
  font-size: 0.75rem;
  color: ${props => props.theme.name === 'light' ? '#999999' : 'rgba(224, 225, 221, 0.5)'};
  margin-bottom: 0.5rem;
`;

const ResumeItemPeriod = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#666666' : 'rgba(224, 225, 221, 0.7)'};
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
  color: ${props => props.theme.name === 'light' ? '#333333' : 'rgba(224, 225, 221, 0.8)'};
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
margin-top: 0.15rem;
`;

const SkillCategory = styled.div`
margin-bottom: 1rem;
  background-color: ${props => props.theme.name === 'light' ? 'white' : 'rgba(13, 27, 42, 0.5)'};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  border-left: 3px solid ${props => props.theme.colors.accent};
`;

const SkillCategoryTitle = styled.h4`
  font-size: 1.2rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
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
  background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.1)' : 'rgba(76, 201, 240, 0.1)'};
  color: ${props => props.theme.name === 'light' ? '#006DA7' : props.theme.colors.secondary};
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.2)' : 'rgba(76, 201, 240, 0.2)'};
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.theme.name === 'light' ? 'rgba(58, 134, 255, 0.2)' : 'rgba(76, 201, 240, 0.2)'};
    transform: translateY(-2px);
  }
`;

const Timeline = () => {
  const educationData = [
    {
      id: 1,
      title: 'Diploma, Software Development & Network Engineering (Co-op)',
      subtitle: 'Sheridan College — Trafalgar Campus, Oakville, ON',
      period: 'Expected Graduation: August 2026',
      description: []
    }
  ];

  const experienceData = [
    {
      id: 1,
      title: 'AI Automation Developer',
      subtitle: 'SISales (Contract, Remote)',
      period: 'Sept. 2025 – Dec. 2025',
      description: [
        'Gathered business requirements from stakeholders and translated them into automated workflows using n8n',
        'Built and integrated multi-API workflows connecting lead generation, enrichment, and outreach systems',
        'Designed an AI-driven outreach agent ("Pod Hunter") combining data scraping with OpenAI-generated messaging to qualify prospects'
      ]
    },
    {
      id: 2,
      title: 'QA Automation Engineer',
      subtitle: 'Flynn Group of Companies (Co-op, Ontario)',
      period: 'Jan. 2026 – Apr. 2026',
      description: [
        'Validated tickets for internal applications to ensure requirements were met and issues were resolved correctly',
        'Learned and implemented test automation using Selenium with C#',
        'Performed smoke testing and participated in bug bashes for two software applications, identifying and reporting defects'
      ]
    },
    {
      id: 3,
      title: 'Frontend Developer',
      subtitle: 'Non-profit Organization (Sheridan Co-op)',
      org: 'Samskrita Bharti',
      period: 'May 2025 – Sept. 2025',
      description: [
        'Developed frontend components for a multiplayer Sanskrit Pictionary application using React',
        'Collaborated on a 12-person development team focused on user interface and user experience',
        'Built responsive design elements, interactive game interfaces, and real-time drawing features'
      ]
    },
    {
      id: 4,
      title: 'Full Stack Developer',
      subtitle: 'Non-profit Organization (Sheridan Co-op)',
      org: 'Samskrita Bharti',
      period: 'Sept. 2024 – Dec. 2024',
      description: [
        'Built interactive educational web applications using HTML, CSS, JavaScript, and React',
        'Worked in an agile process as part of a 4-person technical team',
        'Delivered production-ready educational tools meeting project deadlines and quality standards'
      ]
    },
  ];

  const volunteerData = [
    {
      id: 1,
      title: 'Community Volunteer',
      subtitle: 'Knights of Columbus & St. James Church, Oakville',
      period: 'Feb. 2024 – Present',
      description: [
        'Leading community outreach programs and planning for local charitable initiatives',
        'Coordinating volunteer schedules and managing event logistics for parish activities',
        'Assisting with food drives and community service projects to support local families in need'
      ]
    }
  ];

  const skillsData = [
    {
      category: 'Automation Platforms',
      icon: <FaRobot />,
      skills: ['n8n', 'Make.com', 'Relevance AI', 'VAPI']
    },
    {
      category: 'AI / LLM Tooling',
      icon: <FaBrain />,
      skills: ['OpenAI API', 'Prompt Engineering', 'RAG', 'Structured Output Design']
    },
    {
      category: 'Integration & Systems',
      icon: <FaPlug />,
      skills: ['REST APIs', 'Webhooks', 'JSON', 'SQL', 'Salesforce API / OAuth2', 'AWS S3']
    }
  ];

  const additionalSkillsData = [
    {
      category: 'Collaboration',
      icon: <FaComments />,
      skills: ['Slack', 'Google Sheets', 'Google Docs']
    },
    {
      category: 'Coding (Secondary)',
      icon: <FaCode />,
      skills: ['React', 'JavaScript', 'Python', 'C#', 'Java', 'SQL']
    }
  ];
  
  return (
    <TimelineSection id="timeline">
      <Container>
        <HeaderSection>
          <TitleAndBreadcrumb>
            <SectionTitle
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              My Resume
            </SectionTitle>
            
            <Breadcrumb>
              Home / Resume
            </Breadcrumb>
          </TitleAndBreadcrumb>
          
          </HeaderSection>
        
        <ResumeContent>
          <ResumeColumn>
            <SectionSubTitle>
              <FaGraduationCap /> Education
            </SectionSubTitle>
            
            {educationData.map((item, index) => (
              <ResumeItem
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>{item.title}</ResumeItemTitle>
                  <ResumeItemSubtitle>{item.subtitle}</ResumeItemSubtitle>
                  <ResumeItemPeriod>{item.period}</ResumeItemPeriod>
                </ResumeItemHeader>
                {item.description.length > 0 && (
                  <ResumeItemBody>
                    <ResumeItemList>
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ResumeItemList>
                  </ResumeItemBody>
                )}
              </ResumeItem>
            ))}

            <SectionSubTitle style={{ marginTop: '0.25rem' }}>
              <FaCode /> Core Technical Skills
            </SectionSubTitle>
            
            <SkillsContainer>
              {skillsData.map((category, index) => (
                <SkillCategory key={index}>
                  <SkillCategoryTitle>
                    {category.icon} {category.category}
                  </SkillCategoryTitle>
                  <SkillGroup>
                    {category.skills.map((skill, skillIndex) => (
                      <SkillTag key={skillIndex}>{skill}</SkillTag>
                    ))}
                  </SkillGroup>
                </SkillCategory>
              ))}
            </SkillsContainer>

            <SectionSubTitle style={{ marginTop: '0.25rem' }}>
              <FaComments /> Additional Skills
            </SectionSubTitle>

            <SkillsContainer>
              {additionalSkillsData.map((category, index) => (
                <SkillCategory key={index}>
                  <SkillCategoryTitle>
                    {category.icon} {category.category}
                  </SkillCategoryTitle>
                  <SkillGroup>
                    {category.skills.map((skill, skillIndex) => (
                      <SkillTag key={skillIndex}>{skill}</SkillTag>
                    ))}
                  </SkillGroup>
                </SkillCategory>
              ))}
            </SkillsContainer>

            <SectionSubTitle style={{ marginTop: '0.25rem' }}>
              <FaHandsHelping /> Volunteer Experience
            </SectionSubTitle>

            {volunteerData.map((item, index) => (
              <ResumeItem
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>{item.title}</ResumeItemTitle>
                  <ResumeItemSubtitle>{item.subtitle}</ResumeItemSubtitle>
                  <ResumeItemPeriod>{item.period}</ResumeItemPeriod>
                </ResumeItemHeader>
                {item.description.length > 0 && (
                  <ResumeItemBody>
                    <ResumeItemList>
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ResumeItemList>
                  </ResumeItemBody>
                )}
              </ResumeItem>
            ))}

          </ResumeColumn>

          <ResumeColumn>
            <SectionSubTitle>
              <FaBriefcase /> Professional Experience
            </SectionSubTitle>
            
            {experienceData.map((item, index) => (
              <ResumeItem
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ResumeItemHeader>
                  <ResumeItemTitle>{item.title}</ResumeItemTitle>
                  <ResumeItemSubtitle>{item.subtitle}</ResumeItemSubtitle>
                  {item.org && <ResumeItemOrgNote>{item.org}</ResumeItemOrgNote>}
                  <ResumeItemPeriod>{item.period}</ResumeItemPeriod>
                </ResumeItemHeader>

                {item.description.length > 0 && (
                  <ResumeItemBody>
                    <ResumeItemList>
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ResumeItemList>
                  </ResumeItemBody>
                )}
              </ResumeItem>
            ))}

            <DownloadButton
              href="NeilSaldanhaResume.pdf"
              target="_blank"
              download="NeilSaldanhaResume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <FaDownload /> Download Resume
            </DownloadButton>

          </ResumeColumn>

        </ResumeContent>
        
      </Container>
    </TimelineSection>
  );
};

export default Timeline;