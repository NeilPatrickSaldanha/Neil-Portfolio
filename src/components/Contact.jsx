import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const ContactSection = styled.section`
  padding: 100px 0;
  background-color: ${props => props.theme.colors.background};
  position: relative;
  min-height: 70vh;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.primary
    : props.theme.colors.primary};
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

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-top: 3rem;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

const IconContainer = styled.div`
  font-size: 1.5rem;
  color: ${props => props.theme.colors.primary};
  width: 50px;
  height: 50px;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.1)'
    : 'rgba(58, 134, 255, 0.1)'};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${props => props.theme.name === 'light'
    ? '0 0 15px rgba(30, 111, 234, 0.15)'
    : '0 0 15px rgba(58, 134, 255, 0.15)'};
`;

const ContactText = styled.div`
  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    color: ${props => props.theme.name === 'light'
      ? props.theme.colors.dark
      : props.theme.colors.light};
  }
  
  p {
    font-size: 1rem;
    color: ${props => props.theme.name === 'light'
      ? props.theme.colors.text
      : 'rgba(224, 225, 221, 0.8)'};
    line-height: 1.5;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.1)'
    : 'rgba(58, 134, 255, 0.1)'};
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.primary
    : props.theme.colors.light};
  font-size: 1.2rem;
  transition: ${props => props.theme.transition};
  border: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.2)'
    : 'rgba(76, 201, 240, 0.2)'};
  
  &:hover {
    background-color: ${props => props.theme.colors.primary};
    color: white;
    transform: translateY(-3px);
    box-shadow: ${props => props.theme.name === 'light'
      ? '0 5px 15px rgba(30, 111, 234, 0.3)'
      : '0 5px 15px rgba(58, 134, 255, 0.3)'};
  }
`;

const ContactForm = styled(motion.form)`
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(224, 236, 249, 0.9)'
    : 'rgba(27, 38, 59, 0.7)'};
  padding: 2rem;
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  border: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.1)'
    : 'rgba(76, 201, 240, 0.1)'};
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.dark
    : props.theme.colors.light};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem;
  font-size: 1rem;
  border: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.2)'
    : 'rgba(76, 201, 240, 0.2)'};
  border-radius: ${props => props.theme.borderRadius};
  font-family: inherit;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(13, 27, 42, 0.7)'};
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.dark
    : props.theme.colors.light};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px ${props => props.theme.name === 'light'
      ? 'rgba(30, 111, 234, 0.2)'
      : 'rgba(76, 201, 240, 0.2)'};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.8rem;
  font-size: 1rem;
  border: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.2)'
    : 'rgba(76, 201, 240, 0.2)'};
  border-radius: ${props => props.theme.borderRadius};
  resize: vertical;
  min-height: 150px;
  font-family: inherit;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(13, 27, 42, 0.7)'};
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.dark
    : props.theme.colors.light};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 2px ${props => props.theme.name === 'light'
      ? 'rgba(30, 111, 234, 0.2)'
      : 'rgba(76, 201, 240, 0.2)'};
  }
`;

const SubmitButton = styled(motion.button)`
  padding: 1rem 2rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius};
  font-size: 1rem;
  cursor: pointer;
  transition: ${props => props.theme.transition};
  font-weight: 600;
  
  &:hover {
    box-shadow: ${props => props.theme.name === 'light'
      ? '0 5px 15px rgba(30, 111, 234, 0.3)'
      : '0 5px 15px rgba(58, 134, 255, 0.3)'};
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #555;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SuccessMessage = styled(motion.div)`
  padding: 1rem;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(10, 130, 97, 0.1)'
    : 'rgba(6, 214, 160, 0.1)'};
  border: 1px solid ${props => props.theme.colors.success};
  color: ${props => props.theme.colors.success};
  border-radius: ${props => props.theme.borderRadius};
  margin-top: 1rem;
`;

const ConnectTitle = styled.h3`
  font-size: 1.5rem;
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.primary
    : props.theme.colors.light};
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 40%;
    height: 2px;
    background: ${props => props.theme.colors.accent};
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };
  
  return (
    <ContactSection id="contact">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </SectionTitle>
        
        <ContactGrid>
          <ContactInfo
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ContactItem>
              <IconContainer>
                <FaEnvelope />
              </IconContainer>
              <ContactText>
                <h3>Email</h3>
                <p>saldanhn@sheridancollege.ca</p>
              </ContactText>
            </ContactItem>
            
            <ContactItem>
              <IconContainer>
                <FaPhoneAlt />
              </IconContainer>
              <ContactText>
                <h3>Phone</h3>
                <p>(437) 559-7528</p>
              </ContactText>
            </ContactItem>
            
            <ContactItem>
              <IconContainer>
                <FaMapMarkerAlt />
              </IconContainer>
              <ContactText>
                <h3>Location</h3>
                <p>Oakville, ON L6L 2T4, Canada</p>
              </ContactText>
            </ContactItem>
            
            <div>
              <ConnectTitle>Connect With Me</ConnectTitle>
              <SocialLinks>
                <SocialLink href="https://linkedin.com/in/neilpatsaldanha/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </SocialLink>
                <SocialLink href="https://github.com/NeilPatrickSaldanha" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub />
                </SocialLink>
                <SocialLink href="https://instagram.com/15._neil" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </SocialLink>
              </SocialLinks>
            </div>
          </ContactInfo>
          
          <ContactForm
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
          >
            <FormGroup>
              <Label htmlFor="name">Your Name</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="email">Your Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="message">Your Message</Label>
              <TextArea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <SubmitButton
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </SubmitButton>
            
            {isSubmitted && (
              <SuccessMessage
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Thank you for your message! I'll get back to you soon.
              </SuccessMessage>
            )}
          </ContactForm>
        </ContactGrid>
      </Container>
    </ContactSection>
  );
};

export default Contact;