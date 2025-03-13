import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const DecorativeContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
  overflow: hidden;
`;

const NeonLine = styled(motion.div)`
  position: absolute;
  background: ${props => props.gradient || props.theme.gradients.primary};
  height: ${props => props.height || '2px'};
  width: ${props => props.width || '150px'};
  opacity: ${props => props.opacity || 0.4};
  border-radius: 4px;
  filter: blur(${props => props.blur || '1px'});
  box-shadow: 0 0 10px ${props => props.shadowColor || props.theme.colors.primary};
  z-index: -1;
  transition: background 1.2s ease, box-shadow 1.2s ease, filter 1.2s ease;
`;

const CircuitNode = styled(motion.div)`
  position: absolute;
  width: ${props => props.size || '6px'};
  height: ${props => props.size || '6px'};
  background-color: ${props => props.color || props.theme.colors.primary};
  border-radius: 50%;
  opacity: ${props => props.opacity || 0.7};
  box-shadow: 0 0 8px ${props => props.color || props.theme.colors.primary};
  z-index: -1;
  transition: background-color 1.2s ease, box-shadow 1.2s ease;
`;

const GridSection = styled(motion.div)`
  position: absolute;
  width: ${props => props.width || '200px'};
  height: ${props => props.height || '200px'};
  border: 1px solid rgba(60, 201, 240, 0.1);
  border-radius: ${props => props.borderRadius || '8px'};
  background-image: 
    linear-gradient(to right, rgba(60, 201, 240, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(60, 201, 240, 0.05) 1px, transparent 1px);
  background-size: 10px 10px;
  opacity: ${props => props.opacity || 0.2};
  z-index: -1;
  transition: border-color 1.2s ease, background-image 1.2s ease;
`;

const CodeBlock = styled(motion.div)`
  position: absolute;
  width: ${props => props.width || '200px'};
  height: ${props => props.height || '100px'};
  background-color: rgba(27, 38, 59, 0.3);
  border-radius: 4px;
  border-left: 2px solid ${props => props.color || props.theme.colors.accent};
  opacity: ${props => props.opacity || 0.15};
  overflow: hidden;
  z-index: -1;
  transition: background-color 1.2s ease, border-left 1.2s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 18px,
      rgba(255, 255, 255, 0.05) 18px,
      rgba(255, 255, 255, 0.05) 20px
    );
    transition: background-image 1.2s ease;
  }
`;

const Particle = styled(motion.div)`
  position: absolute;
  width: ${props => props.size || '3px'};
  height: ${props => props.size || '3px'};
  background-color: ${props => props.color || props.theme.colors.primary};
  border-radius: 50%;
  opacity: ${props => props.opacity || 0.6};
  z-index: -1;
  transition: background-color 1.2s ease;
`;

const CircularGlow = styled(motion.div)`
  position: absolute;
  width: ${props => props.size || '300px'};
  height: ${props => props.size || '300px'};
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${props => props.color || props.theme.colors.primary}10 0%,
    transparent 70%
  );
  opacity: ${props => props.opacity || 0.3};
  z-index: -1;
  transition: background 1.2s ease;
`;

const DecorativeElements = () => {
  return (
    <DecorativeContainer>
      {/* Neon Lines - Horizontal */}
      <NeonLine 
        width="20vw" 
        shadowColor="#4CC9F0"
        animate={{
          opacity: [0.4, 0.6, 0.4],
          boxShadow: [
            '0 0 10px #4CC9F0',
            '0 0 15px #4CC9F0',
            '0 0 10px #4CC9F0'
          ]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '15%', left: '10%' }}
      />
      
      <NeonLine 
        width="15vw"
        gradient={props => props.theme.gradients.accent}
        shadowColor="#8338EC"
        animate={{
          width: ['15vw', '18vw', '15vw'],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '20%', right: '5%' }}
      />
      
      {/* Neon Lines - Vertical & Diagonal */}
      <NeonLine 
        width="2px"
        height="15vh"
        shadowColor="#3A86FF"
        animate={{
          height: ['15vh', '20vh', '15vh'],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '30%', left: '25%' }}
      />
      
      <NeonLine 
        width="15vw"
        gradient="linear-gradient(45deg, #8338EC, #3A86FF)"
        shadowColor="#8338EC"
        animate={{
          filter: ['blur(1px)', 'blur(2px)', 'blur(1px)']
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ 
          top: '60%', 
          left: '60%',
          transform: 'rotate(45deg)'
        }}
      />
      
      {/* Circuit Nodes */}
      {[...Array(12)].map((_, index) => (
        <CircuitNode 
          key={`node-${index}`}
          color={index % 3 === 0 ? '#3A86FF' : index % 3 === 1 ? '#4CC9F0' : '#8338EC'}
          size={`${4 + (index % 3) * 2}px`}
          animate={{
            opacity: [0.4, 0.8, 0.4],
            boxShadow: [
              `0 0 5px ${index % 3 === 0 ? '#3A86FF' : index % 3 === 1 ? '#4CC9F0' : '#8338EC'}`,
              `0 0 10px ${index % 3 === 0 ? '#3A86FF' : index % 3 === 1 ? '#4CC9F0' : '#8338EC'}`,
              `0 0 5px ${index % 3 === 0 ? '#3A86FF' : index % 3 === 1 ? '#4CC9F0' : '#8338EC'}`
            ]
          }}
          transition={{
            duration: 3 + index % 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5
          }}
          style={{ 
            top: `${10 + (index * 7) % 80}%`, 
            left: `${5 + (index * 8) % 90}%` 
          }}
        />
      ))}
      
      {/* Grid Sections */}
      <GridSection 
        width="30vw"
        height="40vh"
        animate={{
          opacity: [0.1, 0.2, 0.1],
          borderColor: ['rgba(60, 201, 240, 0.05)', 'rgba(60, 201, 240, 0.1)', 'rgba(60, 201, 240, 0.05)']
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '10%', right: '5%' }}
      />
      
      <GridSection 
        width="25vw"
        height="30vh"
        borderRadius="50%"
        animate={{
          opacity: [0.1, 0.15, 0.1],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '10%', left: '10%' }}
      />
      
      {/* Code Blocks */}
      <CodeBlock 
        width="15vw"
        color="#4CC9F0"
        animate={{
          y: [0, -10, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '25%', left: '5%' }}
      />
      
      <CodeBlock 
        width="20vw"
        height="15vh"
        color="#8338EC"
        animate={{
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '15%', right: '15%' }}
      />
      
      {/* Particles */}
      {[...Array(30)].map((_, index) => (
        <Particle 
          key={`particle-${index}`}
          color={index % 5 === 0 ? '#3A86FF' : index % 5 === 1 ? '#4CC9F0' : index % 5 === 2 ? '#8338EC' : index % 5 === 3 ? '#06D6A0' : '#FF9F1C'}
          size={`${2 + (index % 3)}px`}
          opacity={0.2 + (index % 8) * 0.1}
          animate={{
            y: [0, -(10 + index % 30), 0],
            x: [0, (index % 2 === 0 ? 5 : -5), 0],
            opacity: [
              0.2 + (index % 8) * 0.1,
              0.4 + (index % 8) * 0.1,
              0.2 + (index % 8) * 0.1
            ]
          }}
          transition={{
            duration: 10 + index % 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2
          }}
          style={{ 
            bottom: `${10 + (index * 3) % 80}%`, 
            left: `${5 + (index * 3) % 90}%` 
          }}
        />
      ))}
      
      {/* Circular Glows */}
      <CircularGlow 
        size="50vh"
        color="#3A86FF"
        animate={{
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '-10%', right: '-10%' }}
      />
      
      <CircularGlow 
        size="40vh"
        color="#8338EC"
        animate={{
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '-10%', left: '-10%' }}
      />
    </DecorativeContainer>
  );
};

export default DecorativeElements;