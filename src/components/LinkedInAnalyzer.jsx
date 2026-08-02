import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaChartLine, 
  FaHashtag, 
  FaClock, 
  FaThumbsUp, 
  FaEye, 
  FaLightbulb,
  FaRocket,
  FaSpinner,
  FaCopy,
  FaDownload,
  FaBrain,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';
import ParticleBackground from './ParticleBackground';
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
`;

const progressSlide = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(350%); }
`;
const AnalyzerContainer = styled.section`
  padding: 50px 0;
  background: transparent;
  position: relative;
  min-height: 100vh;
  overflow: hidden;
`;

const ParticleWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const WorkflowShowcase = styled(motion.div)`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(13, 27, 42, 0.8)'
  };
  border-radius: 20px;
  padding: 2.5rem;
  margin-bottom: 4rem;
  box-shadow: ${props => props.theme.name === 'light' 
    ? '0 20px 40px rgba(0, 0, 0, 0.1)' 
    : '0 20px 40px rgba(0, 0, 0, 0.3)'
  };
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  backdrop-filter: blur(10px);
`;

const WorkflowTitle = styled.h3`
  font-size: 1.5rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const WorkflowDescription = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.name === 'light' ? '#333' : 'rgba(224, 225, 221, 0.9)'};
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const WorkflowSteps = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const WorkflowStep = styled.div`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.05)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  position: relative;
  
  &::before {
    content: '${props => props.step}';
    position: absolute;
    top: -10px;
    left: 20px;
    background: ${props => props.theme.colors.primary};
    color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
  }
`;

const StepIcon = styled.div`
  font-size: 2rem;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 1rem;
`;

const PageTitle = styled(motion.h1)`
  font-size: 3rem;
  color: #4CC9F0;
  text-align: center;
  margin-bottom: 3rem;
  font-weight: 700;
  text-shadow: 0 0 20px rgba(76, 201, 240, 0.3);
`;

const StepTitle = styled.h4`
  font-size: 1.1rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.5rem;
`;

const StepDescription = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.7)'};
  line-height: 1.4;
`;

const TechBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  justify-content: center;
  margin-top: 1.5rem;
`;

const TechBadge = styled.div`
  background: ${props => props.theme.gradients.primary};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
`;

const AnalyzerGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const InputSection = styled(motion.div)`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(13, 27, 42, 0.8)'
  };
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: ${props => props.theme.name === 'light' 
    ? '0 20px 40px rgba(0, 0, 0, 0.1)' 
    : '0 20px 40px rgba(0, 0, 0, 0.3)'
  };
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  backdrop-filter: blur(10px);
`;

const FormGroup = styled.div`
  margin-bottom: 2rem;
`;

const Label = styled.label`
  display: block;
  font-size: 1rem;
  font-weight: 600;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.8rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 150px;
  padding: 1rem;
  border: 2px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.2)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(255, 255, 255, 0.8)' 
    : 'rgba(13, 27, 42, 0.9)'
  };
  color: ${props => props.theme.name === 'light' ? '#333' : props.theme.colors.light};
  resize: vertical;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.name === 'light' 
      ? 'rgba(58, 134, 255, 0.1)' 
      : 'rgba(76, 201, 240, 0.1)'
    };
  }
  
  &::placeholder {
    color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.5)'};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem;
  border: 2px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.2)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-radius: 12px;
  font-size: 1rem;
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(255, 255, 255, 0.8)' 
    : 'rgba(13, 27, 42, 0.9)'
  };
  color: ${props => props.theme.name === 'light' ? '#333' : props.theme.colors.light};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px ${props => props.theme.name === 'light' 
      ? 'rgba(58, 134, 255, 0.1)' 
      : 'rgba(76, 201, 240, 0.1)'
    };
  }
`;

const AnalyzeButton = styled(motion.button)`
  width: 100%;
  padding: 1.2rem 2rem;
  background: ${props => props.theme.gradients.primary};
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(58, 134, 255, 0.4);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;



const LoadingSpinnerIcon = styled(FaSpinner)`
  animation: ${spin} 1s linear infinite;
`;

const ResultsSection = styled(motion.div)`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(255, 255, 255, 0.9)'
    : 'rgba(13, 27, 42, 0.8)'
  };
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: ${props => props.theme.name === 'light' 
    ? '0 20px 40px rgba(0, 0, 0, 0.1)' 
    : '0 20px 40px rgba(0, 0, 0, 0.3)'
  };
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  backdrop-filter: blur(10px);
`;

const ScoreCard = styled.div`
  background: ${props => props.theme.gradients.primary};
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  color: white;
`;

const OverallScore = styled.div`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const ScoreLabel = styled.div`
  font-size: 1.1rem;
  opacity: 0.9;
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const MetricCard = styled.div`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.05)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 120px;
  justify-content: center;
`;

const MetricIcon = styled.div`
  font-size: 1.5rem;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const MetricValue = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.3rem;
  text-align: center;
  line-height: 1.2;
`;

const MetricLabel = styled.div`
  font-size: 0.8rem;
  color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.7)'};
  text-align: center;
`;

const SuggestionsSection = styled.div`
  margin-top: 1.5rem;
`;

const SectionHeader = styled.h3`
  font-size: 1.1rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SuggestionItem = styled.div`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(76, 201, 240, 0.05)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  border-left: 4px solid ${props => props.theme.colors.secondary};
  padding: 0.8rem;
  margin-bottom: 0.8rem;
  border-radius: 0 8px 8px 0;
  color: ${props => props.theme.name === 'light' ? '#333' : 'rgba(224, 225, 221, 0.9)'};
  font-size: 0.9rem;
  line-height: 1.4;
`;

const HashtagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.8rem;
`;

const HashtagTag = styled.div`
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.1)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  color: ${props => props.theme.name === 'light' ? '#0077B6' : props.theme.colors.secondary};
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.2)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.name === 'light' 
      ? 'rgba(58, 134, 255, 0.2)' 
      : 'rgba(76, 201, 240, 0.2)'
    };
    transform: translateY(-2px);
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const ActionButton = styled(motion.button)`
  flex: 1;
  padding: 0.8rem 1.2rem;
  border: 2px solid ${props => props.theme.colors.primary};
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &.primary {
    background: ${props => props.theme.colors.primary};
    color: white;
    
    &:hover {
      background: ${props => props.theme.colors.secondary};
      transform: translateY(-2px);
    }
  }
  
  &.secondary {
    background: transparent;
    color: ${props => props.theme.colors.primary};
    
    &:hover {
      background: ${props => props.theme.name === 'light' 
        ? 'rgba(58, 134, 255, 0.1)' 
        : 'rgba(76, 201, 240, 0.1)'
      };
      transform: translateY(-2px);
    }
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding: 0.8rem;
  border-radius: 8px;
  background: ${props => 
    props.status === 'success' 
      ? 'rgba(16, 185, 129, 0.1)' 
      : props.status === 'error' 
        ? 'rgba(239, 68, 68, 0.1)' 
        : 'rgba(59, 130, 246, 0.1)'
  };
  border: 1px solid ${props => 
    props.status === 'success' 
      ? 'rgba(16, 185, 129, 0.2)' 
      : props.status === 'error' 
        ? 'rgba(239, 68, 68, 0.2)' 
        : 'rgba(59, 130, 246, 0.2)'
  };
  color: ${props => 
    props.status === 'success' 
      ? '#10B981' 
      : props.status === 'error' 
        ? '#EF4444' 
        : '#3B82F6'
  };
`;
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  text-align: center;
  min-height: 500px;
`;

const LoadingSpinner = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.2)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-top: 4px solid ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
  margin-bottom: 2rem;
`;

const LoadingTitle = styled.h3`
  font-size: 1.8rem;
  color: ${props => props.theme.name === 'light' ? '#0D1B2A' : props.theme.colors.light};
  margin-bottom: 0.5rem;
  font-weight: 700;
`;

const LoadingSubtitle = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.7)'};
  margin-bottom: 2rem;
`;

const LoadingSteps = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  width: 100%;
  max-width: 300px;
`;

const LoadingStep = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem;
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.05)' 
    : 'rgba(76, 201, 240, 0.1)'
  };
  border-radius: 8px;
  border-left: 3px solid ${props => props.active 
    ? props.theme.colors.primary 
    : 'rgba(128, 128, 128, 0.3)'
  };
`;

const StepNumber = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
  flex-shrink: 0;
`;

const StepText = styled.span`
  font-size: 0.9rem;
  color: ${props => props.theme.name === 'light' ? '#333' : props.theme.colors.light};
  flex: 1;
`;

const StepCheck = styled.span`
  color: #10B981;
  font-size: 1.2rem;
  font-weight: bold;
`;

const StepPending = styled.span`
  color: #F59E0B;
  font-size: 1rem;
`;

const LoadingDots = styled.div`
  display: flex;
  gap: 3px;
`;

const Dot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary};
  animation: ${bounce} 1.4s ease-in-out infinite both;
  animation-delay: ${props => props.delay}s;
`;


const LoadingProgress = styled.div`
  width: 100%;
  max-width: 250px;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: ${props => props.theme.name === 'light' 
    ? 'rgba(58, 134, 255, 0.2)' 
    : 'rgba(76, 201, 240, 0.2)'
  };
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
  
  &::after {
    content: '';
    display: block;
    width: 30%;
    height: 100%;
    background: ${props => props.theme.gradients.primary};
    border-radius: 4px;
    animation: ${progressSlide} 2s ease-in-out infinite;
  }
`;

const ProgressText = styled.div`
  font-size: 0.85rem;
  color: ${props => props.theme.name === 'light' ? '#666' : 'rgba(224, 225, 221, 0.7)'};
  text-align: center;
`;
const LinkedInAnalyzer = () => {
  const [formData, setFormData] = useState({
    post_content: '',
    industry: 'Technology',
    target_audience: 'Tech Professionals',
    timezone: 'EST'
  });
  
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const analyzeContent = async () => {
    if (!formData.post_content.trim()) {
      setError('Please enter your LinkedIn post content');
      return;
    }

    setIsLoading(true);
    setError('');
    setStatus('processing');
    
    try {
      console.log('Sending request with data:', formData);
      
      const response = await fetch('https://neilsautomation.app.n8n.cloud/webhook/linkedin-analyzer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Raw response data:', data);
      
      let processedData = data;
      
      if (data.ai_analysis) {
        if (typeof data.ai_analysis === 'string') {
          try {
            processedData.ai_analysis = JSON.parse(data.ai_analysis);
          } catch (e) {
            console.error('Error parsing ai_analysis:', e);
          }
        }
      }
      
      console.log('Processed data:', processedData);
      setResults(processedData);
      setStatus('success');
      
    } catch (error) {
      console.error('Error analyzing content:', error);
      setError('Network error. Please check your connection and try again.');
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setStatus('success');
    setTimeout(() => setStatus(''), 3000);
  };

  const downloadReport = () => {
    if (!results) return;
    
    const reportData = {
      analysis: results,
      generated: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-analysis-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getNestedValue = (obj, path, defaultValue = 'N/A') => {
    try {
      const value = path.split('.').reduce((current, key) => current?.[key], obj);
      
      if (value === null || value === undefined || value === '') {
        return defaultValue;
      }
      
      if (typeof value === 'number') {
        return value;
      }
      
      if (typeof value === 'string' && value.trim() !== '') {
        return value;
      }
      
      return defaultValue;
    } catch (e) {
      console.error('Error getting nested value:', e);
      return defaultValue;
    }
  };

  const getArrayValue = (obj, path, defaultValue = []) => {
    try {
      const value = path.split('.').reduce((current, key) => current?.[key], obj);
      if (Array.isArray(value)) {
        return value;
      }
      if (typeof value === 'string') {
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed) ? parsed : defaultValue;
        } catch (e) {
          return defaultValue;
        }
      }
      return defaultValue;
    } catch (e) {
      return defaultValue;
    }
  };

  return (
    <AnalyzerContainer data-section="linkedin-analyzer">
      <ParticleWrapper>
        <ParticleBackground />
      </ParticleWrapper>
      
      <Container>
        <PageTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          LinkedIn Content Analyzer
        </PageTitle>
        
        <WorkflowShowcase
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <WorkflowTitle>
            <FaBrain />
            How It Works
          </WorkflowTitle>
          <WorkflowDescription>
            This advanced n8n workflow leverages AI to analyze your LinkedIn content and predict its performance. 
            The system processes your post through multiple analysis stages to provide comprehensive insights and optimization recommendations.
          </WorkflowDescription>
          
          <WorkflowSteps>
            <WorkflowStep step="1">
              <StepIcon><FaRocket /></StepIcon>
              <StepTitle>Webhook Reception</StepTitle>
              <StepDescription>Receives your post data via secure API endpoint</StepDescription>
            </WorkflowStep>
            
            <WorkflowStep step="2">
              <StepIcon><FaEye /></StepIcon>
              <StepTitle>Data Processing</StepTitle>
              <StepDescription>Extracts and standardizes content fields for analysis</StepDescription>
            </WorkflowStep>
            
            <WorkflowStep step="3">
              <StepIcon><FaBrain /></StepIcon>
              <StepTitle>AI Analysis</StepTitle>
              <StepDescription>Advanced AI analyzes engagement potential and sentiment</StepDescription>
            </WorkflowStep>
            
            <WorkflowStep step="4">
              <StepIcon><FaChartLine /></StepIcon>
              <StepTitle>Results Generation</StepTitle>
              <StepDescription>Compiles insights, scores, and actionable recommendations</StepDescription>
            </WorkflowStep>
          </WorkflowSteps>
          
          <TechBadges>
            <TechBadge>n8n Automation</TechBadge>
            <TechBadge>AI Processing</TechBadge>
            <TechBadge>Webhook API</TechBadge>
            <TechBadge>JSON Processing</TechBadge>
            <TechBadge>Real-time Analysis</TechBadge>
          </TechBadges>
        </WorkflowShowcase>
        
        <AnalyzerGrid>
          <InputSection
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FormGroup>
              <Label htmlFor="post_content">Your LinkedIn Post Content</Label>
              <TextArea
                id="post_content"
                name="post_content"
                value={formData.post_content}
                onChange={handleInputChange}
                placeholder="Paste your LinkedIn post content here. Include hashtags, mentions, and any formatting you plan to use..."
                rows={6}
              />
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="industry">Your Industry</Label>
              <Select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
              >
                <option value="Technology">Technology</option>
                <option value="Business">Business & Finance</option>
                <option value="Marketing">Marketing & Advertising</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="Consulting">Consulting</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Retail">Retail</option>
                <option value="Other">Other</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="target_audience">Target Audience</Label>
              <Select
                id="target_audience"
                name="target_audience"
                value={formData.target_audience}
                onChange={handleInputChange}
              >
                <option value="Tech Professionals">Tech Professionals</option>
                <option value="Business Leaders">Business Leaders</option>
                <option value="Students">Students</option>
                <option value="Job Seekers">Job Seekers</option>
                <option value="Entrepreneurs">Entrepreneurs</option>
                <option value="Industry Experts">Industry Experts</option>
                <option value="General Professional">General Professional</option>
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label htmlFor="timezone">Your Timezone</Label>
              <Select
                id="timezone"
                name="timezone"
                value={formData.timezone}
                onChange={handleInputChange}
              >
                <option value="EST">Eastern (EST)</option>
                <option value="CST">Central (CST)</option>
                <option value="PST">Pacific (PST)</option>
                <option value="GMT">GMT</option>
                <option value="CET">Central European (CET)</option>
              </Select>
            </FormGroup>
            
            {error && (
              <div style={{ 
                color: '#EF4444', 
                marginBottom: '1rem', 
                padding: '0.8rem', 
                background: 'rgba(239, 68, 68, 0.1)', 
                borderRadius: '8px',
                border: '1px solid rgba(239, 68, 68, 0.2)'
              }}>
                {error}
              </div>
            )}
            
            <AnalyzeButton
              onClick={analyzeContent}
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
              {isLoading ? (
                <>
                  <LoadingSpinnerIcon />
                  Analyzing Content...
                </>
              ) : (
                <>
                  <FaRocket />
                  Analyze My Post
                </>
              )}
            </AnalyzeButton>
          </InputSection>
          
          <AnimatePresence mode="wait">
            {isLoading ? (
              <ResultsSection
                key="loading"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5 }}
              >
                <LoadingContainer>
                  <LoadingSpinner />
                  <LoadingTitle>Analyzing Your Content</LoadingTitle>
                  <LoadingSubtitle>Our AI is examining your LinkedIn post...</LoadingSubtitle>
                  
                  <LoadingSteps>
                    <LoadingStep active={true}>
                      <StepNumber>1</StepNumber>
                      <StepText>Processing content structure</StepText>
                      <StepCheck>✓</StepCheck>
                    </LoadingStep>
                    
                    <LoadingStep active={true} delay={1}>
                      <StepNumber>2</StepNumber>
                      <StepText>Analyzing engagement potential</StepText>
                      <LoadingDots>
                        <Dot delay={0} />
                        <Dot delay={0.2} />
                        <Dot delay={0.4} />
                      </LoadingDots>
                    </LoadingStep>
                    
                    <LoadingStep active={false} delay={2}>
                      <StepNumber>3</StepNumber>
                      <StepText>Generating recommendations</StepText>
                      <StepPending>⏳</StepPending>
                    </LoadingStep>
                  </LoadingSteps>
                  
                  <LoadingProgress>
                    <ProgressBar />
                    <ProgressText>Calculating precise scores...</ProgressText>
                  </LoadingProgress>
                </LoadingContainer>
              </ResultsSection>
            ) : results ? (
              <ResultsSection
                key="results"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5 }}
              >
                <ScoreCard>
                  <OverallScore>
                    {results?.overall_score !== undefined && results?.overall_score !== null ? 
                      results.overall_score : 
                      results?.ai_analysis?.overall_score !== undefined && results?.ai_analysis?.overall_score !== null ?
                      results.ai_analysis.overall_score :
                      'N/A'
                    }
                  </OverallScore>
                  <ScoreLabel>Overall Performance Score</ScoreLabel>
                </ScoreCard>
                
                <MetricsGrid>
                  <MetricCard>
                    <MetricIcon><FaChartLine /></MetricIcon>
                    <MetricValue>{getNestedValue(results, 'ai_analysis.engagement_potential')}</MetricValue>
                    <MetricLabel>Engagement Potential</MetricLabel>
                  </MetricCard>
                  
                  <MetricCard>
                    <MetricIcon><FaThumbsUp /></MetricIcon>
                    <MetricValue>{getNestedValue(results, 'ai_analysis.sentiment_score')}</MetricValue>
                    <MetricLabel>Sentiment Score</MetricLabel>
                  </MetricCard>
                  
                  <MetricCard>
                    <MetricIcon><FaEye /></MetricIcon>
                    <MetricValue>{getNestedValue(results, 'ai_analysis.readability_score')}</MetricValue>
                    <MetricLabel>Readability Score</MetricLabel>
                  </MetricCard>
                  
                  <MetricCard>
                    <MetricIcon><FaClock /></MetricIcon>
                    <MetricValue>{getNestedValue(results, 'ai_analysis.estimated_read_time')}</MetricValue>
                    <MetricLabel>Read Time</MetricLabel>
                  </MetricCard>
                </MetricsGrid>
                
                <SuggestionsSection>
                  <SectionHeader>
                    <FaLightbulb />
                    Improvement Suggestions
                  </SectionHeader>
                  {getArrayValue(results, 'ai_analysis.improvement_suggestions', []).length > 0 ? (
                    getArrayValue(results, 'ai_analysis.improvement_suggestions', []).map((suggestion, index) => (
                      <SuggestionItem key={index}>
                        {suggestion}
                      </SuggestionItem>
                    ))
                  ) : (
                    <SuggestionItem>
                      {getNestedValue(results, 'ai_analysis.improvement_suggestions', 'No specific suggestions available. Your content looks good!')}
                    </SuggestionItem>
                  )}
                </SuggestionsSection>
                
                <SuggestionsSection>
                  <SectionHeader>
                    <FaHashtag />
                    Recommended Hashtags
                  </SectionHeader>
                  <HashtagContainer>
                    {getArrayValue(results, 'ai_analysis.hashtag_suggestions', []).length > 0 ? (
                      getArrayValue(results, 'ai_analysis.hashtag_suggestions', []).map((hashtag, index) => (
                        <HashtagTag 
                          key={index}
                          onClick={() => copyToClipboard(hashtag)}
                          title="Click to copy"
                        >
                          {hashtag.startsWith('#') ? hashtag : `#${hashtag}`}
                        </HashtagTag>
                      ))
                    ) : (
                      <HashtagTag>
                        {getNestedValue(results, 'ai_analysis.hashtag_suggestions', 'No hashtag suggestions available')}
                      </HashtagTag>
                    )}
                  </HashtagContainer>
                </SuggestionsSection>
                
                <SuggestionsSection>
                  <SectionHeader>
                    <FaClock />
                    Optimal Posting Time
                  </SectionHeader>
                  <SuggestionItem>
                    <strong>{getNestedValue(results, 'ai_analysis.posting_time_recommendation', 'Tuesday-Thursday, 9-11 AM or 1-3 PM in your timezone')}</strong>
                  </SuggestionItem>
                </SuggestionsSection>
                
                <ActionButtons>
                  <ActionButton 
                    className="primary"
                    onClick={() => copyToClipboard(JSON.stringify(results, null, 2))}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaCopy />
                    Copy Results
                  </ActionButton>
                  
                  <ActionButton 
                    className="secondary"
                    onClick={downloadReport}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaDownload />
                    Download Report
                  </ActionButton>
                </ActionButtons>
              </ResultsSection>
            ) : null}
          </AnimatePresence>
        </AnalyzerGrid>
      </Container>
    </AnalyzerContainer>
  );
};

export default LinkedInAnalyzer;