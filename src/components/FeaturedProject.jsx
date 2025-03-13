import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaStar, FaUsers, FaChartLine, FaExternalLinkAlt } from 'react-icons/fa';

const FeaturedContainer = styled.section`
  padding: 80px 0;
  background-color: ${props => props.theme.colors.darkAccent};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${props => props.theme.colors.primary}, transparent);
  }
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.colors.light};
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60%;
    height: 3px;
    background: ${props => props.theme.gradients.primary};
  }
`;

const FeaturedContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const FeaturedImage = styled(motion.div)`
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  box-shadow: ${props => props.theme.boxShadow};
  position: relative;
  width: 100%;
  height: 0;
  padding-top: 75%; /* 4:3 aspect ratio */
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: ${props => props.theme.colors.darkAccent};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding-top: 56.25%; /* 16:9 aspect ratio on smaller screens */
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(rgba(13, 27, 42, 0), rgba(13, 27, 42, 0.8));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2rem;
  
  h3 {
    color: white;
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }
  
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: ${props => props.theme.colors.secondary};
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const FeaturedInfo = styled(motion.div)`
  color: ${props => props.theme.colors.light};
`;

const FeaturedTitle = styled.h3`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.light};
  
  span {
    color: ${props => props.theme.colors.accent};
  }
`;

const FeaturedDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  color: rgba(224, 225, 221, 0.9);
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(motion.div)`
  background-color: rgba(13, 27, 42, 0.5);
  border-radius: ${props => props.theme.borderRadius};
  padding: 1.5rem;
  border: 1px solid rgba(76, 201, 240, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  
  .icon {
    font-size: 2rem;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 1rem;
  }
  
  .value {
    font-size: 1.8rem;
    font-weight: 700;
    color: ${props => props.theme.colors.light};
    margin-bottom: 0.5rem;
  }
  
  .label {
    font-size: 0.9rem;
    color: ${props => props.theme.colors.secondary};
  }
`;

const CTAButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border-radius: ${props => props.theme.borderRadius};
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
  box-shadow: 0 8px 15px rgba(58, 134, 255, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 20px rgba(58, 134, 255, 0.3);
    color: white;
  }
`;

const FeaturedProject = () => {
  return (
    <FeaturedContainer>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Featured Project
        </SectionTitle>
        
        <FeaturedContent>
          <FeaturedImage
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img src="/images/projects/danipatstore.png" alt="DaNiPatStore on Etsy" />
            <ImageOverlay>
              <h3>DaNiPatStore</h3>
              <a href="https://www.etsy.com/shop/DaNiPatStore" target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt /> Visit the Store
              </a>
            </ImageOverlay>
          </FeaturedImage>
          
          <FeaturedInfo
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <FeaturedTitle>
              <span>DaNiPatStore:</span> My Thriving E-commerce Business
            </FeaturedTitle>
            
            <FeaturedDescription>
              As the founder of DaNiPatStore on Etsy, I've built a successful e-commerce business from the ground up. What started as a creative project has evolved into a brand that generates daily sales and connects with customers worldwide.
            </FeaturedDescription>
            
            <StatGrid>
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaChartLine className="icon" />
                <div className="value">22,000+</div>
                <div className="label">Store Views</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaUsers className="icon" />
                <div className="value">700+</div>
                <div className="label">Unique Visitors</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaShoppingCart className="icon" />
                <div className="value">10+</div>
                <div className="label">Sales and Growing</div>
              </StatCard>
              
              <StatCard 
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <FaStar className="icon" />
                <div className="value">100%</div>
                <div className="label">Organic Growth</div>
              </StatCard>
            </StatGrid>
            
            <FeaturedDescription>
              Beyond Etsy, I'm working on expanding my brand with its own dedicated website, optimizing the customer experience, and implementing strategies to scale the business. Every day brings new sales and opportunities to refine my approach to e-commerce.
            </FeaturedDescription>
            
            <CTAButton 
              href="https://www.etsy.com/shop/DaNiPatStore" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaShoppingCart /> Visit My Store
            </CTAButton>
          </FeaturedInfo>
        </FeaturedContent>
      </Container>
    </FeaturedContainer>
  );
};

export default FeaturedProject;