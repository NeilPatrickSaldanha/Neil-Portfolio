import React, { useEffect, useRef, useContext } from 'react';
import styled from 'styled-components';
import { useTheme } from 'styled-components';
import { ThemeContext } from '../context/ThemeContext';

const ParticleCanvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
`;

// Background decoration elements specific to light mode
const LightModeDecorations = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: ${props => props.isDarkMode ? 0 : 1};
  transition: opacity 0.5s ease;
  pointer-events: none;
`;

const Circle = styled.div`
  position: absolute;
  border-radius: 50%;
  background: ${props => props.color || 'rgba(58, 134, 255, 0.05)'};
  width: ${props => props.size || '300px'};
  height: ${props => props.size || '300px'};
  opacity: ${props => props.opacity || 0.5};
  top: ${props => props.top || '10%'};
  left: ${props => props.left || '10%'};
  z-index: 0;
  filter: blur(${props => props.blur || '0px'});
`;

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const theme = useTheme();
  const { isDarkMode } = useContext(ThemeContext);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5; // Slightly larger particles
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = isDarkMode 
          ? Math.random() > 0.5 ? theme.colors.primary : theme.colors.accent
          : Math.random() > 0.5 ? '#3A86FF' : '#4CC9F0';
        this.alpha = Math.random() * 0.6 + 0.1; // Transparency
        // More opacity in light mode
        if (!isDarkMode) {
          this.alpha += 0.2;
        }
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) {
          this.speedX = -this.speedX;
        }
        
        if (this.y > canvas.height || this.y < 0) {
          this.speedY = -this.speedY;
        }
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + Math.floor(this.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();
      }
    }
    
    // Initialize particles
    const initParticles = () => {
      particles = [];
      // Increase particle count for light mode
      const particleMultiplier = isDarkMode ? 1 : 2.5;
      const particleCount = Math.min(Math.floor((canvas.width * canvas.height) / 8000) * particleMultiplier, 200);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };
    
    // Connect particles with lines if they're close enough
    const connectParticles = () => {
      // Increase connection distance for light mode
      const connectionDistance = isDarkMode ? 120 : 150;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < connectionDistance) {
            const opacity = isDarkMode ? 40 : 60; // Higher opacity for light mode
            ctx.beginPath();
            ctx.strokeStyle = theme.colors.primary + Math.floor((1 - distance / connectionDistance) * opacity).toString(16).padStart(2, '0');
            ctx.lineWidth = isDarkMode ? 0.5 : 0.7; // Thicker lines for light mode
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };
    
    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw all particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      
      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    };
    
    // Listen for resize events
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
    
    // Mouse interaction
    const mouse = {
      x: null,
      y: null,
      radius: isDarkMode ? 150 : 180 // Larger radius for light mode
    };
    
    window.addEventListener('mousemove', (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      
      // Add stronger attraction to mouse in light mode
      const attractionStrength = isDarkMode ? 0.02 : 0.03;
      
      // Add slight attraction to mouse
      particles.forEach(particle => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (mouse.radius - distance) / mouse.radius;
          
          particle.speedX += forceDirectionX * force * attractionStrength;
          particle.speedY += forceDirectionY * force * attractionStrength;
        }
      });
    });
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', () => {});
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, isDarkMode]);
  
  return (
    <>
      <ParticleCanvas ref={canvasRef} />
      <LightModeDecorations isDarkMode={isDarkMode}>
        {/* Top right decorative circle */}
        <Circle 
          size="400px" 
          color="rgba(58, 134, 255, 0.05)" 
          top="-100px" 
          left="70%" 
          blur="50px"
        />
        {/* Bottom left decorative circle */}
        <Circle 
          size="350px" 
          color="rgba(76, 201, 240, 0.06)" 
          top="65%" 
          left="-100px" 
          blur="30px"
        />
        {/* Center decorative circle */}
        <Circle 
          size="250px" 
          color="rgba(131, 56, 236, 0.03)" 
          top="40%" 
          left="50%" 
          blur="40px"
        />
        {/* Additional small accent circles */}
        <Circle 
          size="100px" 
          color="rgba(58, 134, 255, 0.04)" 
          top="20%" 
          left="30%" 
          blur="15px"
        />
        <Circle 
          size="150px" 
          color="rgba(76, 201, 240, 0.05)" 
          top="70%" 
          left="80%" 
          blur="25px"
        />
      </LightModeDecorations>
    </>
  );
};

export default ParticleBackground;