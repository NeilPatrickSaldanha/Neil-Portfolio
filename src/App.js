import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import ThemeProvider, { ThemeContext } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import ResumePage from './pages/ResumePage'; // Make sure this import exists
import LinkedInAnalyzerPage from './pages/LinkedInAnalyzerPage';

function AppContent() {
  return (
    <ThemeContext.Consumer>
      {({ theme }) => (
        <StyledThemeProvider theme={theme}>
          <GlobalStyles />
          <Router>
            <div className="App">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/linkedin-analyzer" element={<LinkedInAnalyzerPage />} />
              </Routes>
              <ChatBot />
            </div>
          </Router>
        </StyledThemeProvider>
      )}
    </ThemeContext.Consumer>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;