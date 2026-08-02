import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const TextContainer = styled(motion.div)`
  display: block;
  overflow: visible;
  white-space: nowrap;
  
  @media (max-width: 768px) {
    white-space: normal;
    
    h1 {
      display: inline-block;
    }
  }
`;

const Text = styled(motion.h1)`
  display: inline-block;
  font-size: ${props => props.$size || '3rem'};
  font-weight: 700;
  color: ${props => props.$color || props.theme.colors.light};
  margin: 0;
  position: relative;
  background: ${props => props.$gradient ? props.theme.gradients.primary : 'none'};
  -webkit-background-clip: ${props => props.$gradient ? 'text' : 'none'};
  -webkit-text-fill-color: ${props => props.$gradient ? 'transparent' : 'inherit'};
  text-shadow: ${props => props.$glow ? `0 0 10px ${props.theme.colors.primary}40` : 'none'};
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: ${props => props.$mobileSize || '2.5rem'};
  }
`;

const HackerEffect = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: ${props => props.theme.colors.background};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  
  &.active {
    opacity: 1;
    animation: glitch 0.2s linear;
  }
  
  @keyframes glitch {
    0% {
      transform: translate(0);
    }
    20% {
      transform: translate(-2px, 2px);
    }
    40% {
      transform: translate(-2px, -2px);
    }
    60% {
      transform: translate(2px, 2px);
    }
    80% {
      transform: translate(2px, -2px);
    }
    100% {
      transform: translate(0);
    }
  }
`;

const AnimatedText = ({ 
  text, 
  delay = 0, 
  duration = 0.05, 
  size, 
  color,
  gradient = true,
  glow = true,
  hackerEffect = true,
  mobileSize
}) => {
  // Split text into array of words instead of letters for better handling
  const words = text.split(' ');
  
  // Framer Motion variants
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: duration, delayChildren: delay * i },
    }),
  };
  
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <TextContainer
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <React.Fragment key={index}>
          <Text
            $size={size}
            $mobileSize={mobileSize}
            $color={color}
            $gradient={gradient}
            $glow={glow}
            variants={child}
            style={{ 
              display: 'inline-block',
              marginRight: '0.4em',
              position: 'relative'
            }}
          >
            {word}
            {hackerEffect && (
              <HackerEffect 
                className={Math.random() > 0.95 ? 'active' : ''}
              >
                {String.fromCharCode(33 + Math.floor(Math.random() * 94))}
              </HackerEffect>
            )}
          </Text>
          {index === words.length - 1 ? null : ' '}
        </React.Fragment>
      ))}
    </TextContainer>
  );
};

export default AnimatedText;