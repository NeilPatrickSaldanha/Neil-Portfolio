import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const ContactSection = styled.section`
  padding: 70px 0;
  background-color: ${props => props.theme.colors.background};
  position: relative;
`;

const Container = styled.div`
  width: 90%;
  max-width: 900px;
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

const Card = styled.div`
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(224, 236, 249, 0.6)'
    : 'rgba(27, 38, 59, 0.5)'};
  border: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.1)'
    : 'rgba(76, 201, 240, 0.1)'};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.boxShadow};
  padding: 2.5rem;
  margin-top: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: 1.5rem;
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 2.5rem;

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-right: 2.5rem;
  border-right: 1px solid ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.12)'
    : 'rgba(76, 201, 240, 0.1)'};

  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding-right: 0;
    padding-bottom: 2rem;
    border-right: none;
    border-bottom: 1px solid ${props => props.theme.name === 'light'
      ? 'rgba(30, 111, 234, 0.12)'
      : 'rgba(76, 201, 240, 0.1)'};
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
`;

const IconContainer = styled.div`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.primary};
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  background-color: ${props => props.theme.name === 'light'
    ? 'rgba(30, 111, 234, 0.1)'
    : 'rgba(58, 134, 255, 0.1)'};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ContactText = styled.div`
  h3 {
    font-size: 0.95rem;
    margin-bottom: 0.15rem;
    color: ${props => props.theme.name === 'light'
      ? props.theme.colors.dark
      : props.theme.colors.light};
  }

  p {
    font-size: 0.9rem;
    color: ${props => props.theme.name === 'light'
      ? props.theme.colors.text
      : 'rgba(224, 225, 221, 0.8)'};
    line-height: 1.4;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 0.5rem;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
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
  display: flex;
  flex-direction: column;
`;

const FormGroup = styled.div`
  margin-bottom: 1.1rem;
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
  min-height: 110px;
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

const ErrorMessage = styled(motion.div)`
  padding: 1rem;
  background-color: rgba(239, 68, 68, 0.1);
  border: 1px solid #EF4444;
  color: #EF4444;
  border-radius: ${props => props.theme.borderRadius};
  margin-top: 1rem;
`;

const ConnectTitle = styled.h3`
  font-size: 1rem;
  color: ${props => props.theme.name === 'light'
    ? props.theme.colors.primary
    : props.theme.colors.light};
  margin-bottom: 0.75rem;
`;

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaqrgvay';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setHasError(false);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      setHasError(true);
      setTimeout(() => {
        setHasError(false);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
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

        <Card>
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
                <p>neilpatsal@gmail.com</p>
              </ContactText>
            </ContactItem>

            <ContactItem>
              <IconContainer>
                <FaPhoneAlt />
              </IconContainer>
              <ContactText>
                <h3>Phone</h3>
                <p>+1 437-559-7528</p>
              </ContactText>
            </ContactItem>

            <ContactItem>
              <IconContainer>
                <FaMapMarkerAlt />
              </IconContainer>
              <ContactText>
                <h3>Location</h3>
                <p>Oakville, ON (Toronto area)</p>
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
                Thanks for reaching out! I'll get back to you soon.
              </SuccessMessage>
            )}

            {hasError && (
              <ErrorMessage
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Something went wrong sending your message. Mind trying again, or emailing me directly at neilpatsal@gmail.com?
              </ErrorMessage>
            )}
          </ContactForm>
        </ContactGrid>
        </Card>
      </Container>
    </ContactSection>
  );
};

export default Contact;