import React from 'react';
import styled from 'styled-components';
import ProjectsShowcase from './ProjectShowcase';
import LinkedInAnalyzer from './LinkedInAnalyzer';

const CombinedContainer = styled.div`
  background: transparent;
  min-height: 100vh;
  overflow-y: auto;
`;

const ProjectsWithLinkedIn = () => {
  return (
    <CombinedContainer>
      <div id="projects-section">
        <ProjectsShowcase />
      </div>
      <div id="linkedin-analyzer">
        <LinkedInAnalyzer />
      </div>
    </CombinedContainer>
  );
};

export default ProjectsWithLinkedIn;