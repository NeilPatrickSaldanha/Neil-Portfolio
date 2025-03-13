import React from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  min-height: 100vh;
  padding-top: 80px; /* Account for navbar */
  background-color: ${props => props.theme.colors.background};
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 3px solid rgba(58, 134, 255, 0.2);
  border-radius: 50%;
  border-top: 3px solid ${props => props.theme.colors.primary};
  animation: ${spin} 1s linear infinite;
  margin-bottom: 20px;
`;

const LoadingText = styled.div`
  font-family: ${props => props.theme.fonts.code};
  color: ${props => props.theme.colors.secondary};
  animation: ${pulse} 1.5s ease-in-out infinite;
  font-size: 1rem;
  
  &::after {
    content: '...';
    animation: ${pulse} 1.5s ease-in-out infinite;
  }
`;

const LoadingSpinner = () => {
  return (
    <LoadingContainer>
      <Spinner />
      <LoadingText>Loading content</LoadingText>
    </LoadingContainer>
  );
};

export default LoadingSpinner;