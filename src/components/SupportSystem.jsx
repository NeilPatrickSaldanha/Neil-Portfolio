import React, { useState } from 'react';
import styled from 'styled-components';

const SupportContainer = styled.div`
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background: ${props => props.theme.name === 'light' ? 'white' : props.theme.colors.cardBackground || '#1e293b'};
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const FormTitle = styled.h2`
  text-align: center;
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
`;

const FormSubtitle = styled.p`
  text-align: center;
  color: ${props => props.theme.name === 'light' ? '#666' : '#cbd5e1'};
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const ScopeInfo = styled.div`
  background: ${props => props.theme.name === 'light' ? '#f0f9ff' : 'rgba(59, 130, 246, 0.1)'};
  border: 1px solid #2196F3;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 2rem;
  
  h4 {
    color: #2196F3;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
  }
  
  ul {
    margin: 0;
    padding-left: 1.2rem;
    color: ${props => props.theme.name === 'light' ? '#555' : '#cbd5e1'};
    font-size: 0.85rem;
    
    li {
      margin-bottom: 0.3rem;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.name === 'light' ? '#e5e7eb' : '#374151'};
  border-radius: 8px;
  background: ${props => props.theme.name === 'light' ? 'white' : '#374151'};
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
    box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.name === 'light' ? '#e5e7eb' : '#374151'};
  border-radius: 8px;
  background: ${props => props.theme.name === 'light' ? 'white' : '#374151'};
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
    box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 2px solid ${props => props.theme.name === 'light' ? '#e5e7eb' : '#374151'};
  border-radius: 8px;
  background: ${props => props.theme.name === 'light' ? 'white' : '#374151'};
  color: ${props => props.theme.name === 'light' ? '#333' : '#fff'};
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #2196F3;
    box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(33, 150, 243, 0.4);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SuccessMessage = styled.div`
  background: #10B981;
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
`;

const ErrorMessage = styled.div`
  background: #EF4444;
  color: white;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 1rem;
`;

const SupportSystem = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    issue: '',
    priority: 'Medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      // Create the payload that matches your n8n workflow expectations
      const webhookPayload = {
        name: formData.name,
        email: formData.email,
        issue: formData.issue,
        priority: formData.priority,
        timestamp: new Date().toISOString(),
        ticketId: 'TKT-' + Date.now()
      };

      console.log('Sending to webhook:', webhookPayload); // Debug log
      
      const webhookUrl = process.env.REACT_APP_SUPPORT_WEBHOOK_URL || 'http://localhost:5678/webhook/support-ticket';
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(webhookPayload)
      });
      
      console.log('Response status:', response.status); // Debug log
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', issue: '', priority: 'Medium' });
        console.log('✅ Ticket submitted successfully!');
      } else {
        const errorText = await response.text();
        console.error('❌ Response error:', errorText);
        setError(`Submission failed: ${response.status} - ${errorText}`);
      }
    } catch (error) {
      console.error('❌ Network error:', error);
      setError('Network error. Please check your connection and try again.');
    }
    
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <SupportContainer>
        <SuccessMessage>
          ✅ Question Submitted Successfully!
          <br />
          You'll receive a personalized response about AI automation and web development within minutes.
          <br />
          <strong>Ticket ID:</strong> TKT-{Date.now()}
          <br />
          <button 
            onClick={() => setSubmitted(false)}
            style={{ 
              background: 'white', 
              color: '#10B981', 
              border: 'none', 
              padding: '0.5rem 1rem', 
              borderRadius: '4px', 
              marginTop: '1rem',
              cursor: 'pointer'
            }}
          >
            Ask Another Question
          </button>
        </SuccessMessage>
      </SupportContainer>
    );
  }

  return (
    <SupportContainer>
      <FormTitle>🤖 AI Automation Consultant</FormTitle>
      <FormSubtitle>
        Get instant expert advice on AI automation, web development, and tech solutions!
      </FormSubtitle>
      
      <ScopeInfo>
        <h4>💡 What I can help you with:</h4>
        <ul>
          <li><strong>AI Automation:</strong> n8n workflows, Make.com, process automation</li>
          <li><strong>Web Development:</strong> React, JavaScript, website solutions</li>
          <li><strong>Tech Consulting:</strong> Project planning, tech stack recommendations</li>
          <li><strong>Business Solutions:</strong> Automation strategies, efficiency improvements</li>
          <li><strong>Collaboration:</strong> Co-op opportunities, project partnerships</li>
        </ul>
      </ScopeInfo>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Your Name</Label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Email Address</Label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@company.com"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Inquiry Type</Label>
          <Select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">💡 General Question - AI/Tech Advice</option>
            <option value="Medium">🚀 Project Inquiry - Need Automation Help</option>
            <option value="High">🤝 Business Collaboration - Partnership/Co-op</option>
            <option value="Urgent">⚡ Urgent Consultation - Technical Issue</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label>Your Question</Label>
          <TextArea
            name="issue"
            value={formData.issue}
            onChange={handleChange}
            placeholder="e.g., 'I need help automating my customer onboarding process with n8n' or 'Can you build a React dashboard for my business?' or 'What's the best way to integrate AI into my workflow?'"
            required
          />
        </FormGroup>

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? '🤖 AI Analyzing...' : '🚀 Get Expert Advice'}
        </SubmitButton>
      </Form>
    </SupportContainer>
  );
};

export default SupportSystem;