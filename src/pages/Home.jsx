import React from 'react';
import styled from 'styled-components';
import Hero from '../components/Hero';
import ParticleBackground from '../components/ParticleBackground';

const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  background: ${props => props.theme.colors.background};
  padding-top: 80px;
`;

const Home = () => {
  return (
    <PageContainer>
      <Hero>
        <ParticleBackground />
      </Hero>
    </PageContainer>
  );
};

export default Home;