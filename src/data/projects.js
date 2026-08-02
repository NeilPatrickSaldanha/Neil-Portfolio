const projects = [
  {
    id: 1,
    title: "LinkedIn Content Analyzer",
    description: "An AI-powered content optimization tool that analyzes LinkedIn posts for engagement potential, suggests hashtags, optimal posting times, and provides actionable insights. Built with n8n automation workflows and OpenAI integration.",
    technologies: ["n8n Automation", "OpenAI API", "React", "AI Analysis", "Webhook Integration", "Real-time Processing"],
    image: "/images/projects/linkedin-analyzer.png",
    githubLink: null,
    liveLink: "/linkedin-analyzer",
    featured: true,
    category: "AI Automation",
    isInternal: true // This indicates it's an internal page, not external
  },
  {
    id: 2,
    title: "AI Chatbot Assistant",
    description: "An intelligent chatbot that provides information about my automation services, technical expertise, and project portfolio. Features real-time responses and contextual understanding of user queries.",
    technologies: ["n8n Workflow", "AI Integration", "Real-time Chat", "Webhook API", "Natural Language Processing"],
    image: "/images/projects/ai-chatbot.png",
    githubLink: null,
    liveLink: "chatbot-demo",
    featured: false,
    category: "AI Automation",
    isChatbot: true // This indicates it should trigger the chatbot
  },
  {
    id: 3,
    title: "Speed Typing Test",
    description: "A dynamic typing speed test application that measures words per minute (WPM) and accuracy. Features customizable difficulty levels and real-time feedback on user performance.",
    technologies: ["JavaScript", "HTML", "CSS", "React"],
    image: "/images/projects/speedtyping.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SpeedTypingTest",
    liveLink: "https://67d8e215cb9aee85d819179c--bright-tarsier-1d1a15.netlify.app/",
  },
  {
    id: 4,
    title: "Weather Forecast App",
    description: "A beautiful weather application with real-time data visualization, city search suggestions, and animated weather conditions. Features current weather and 5-day forecast with responsive design.",
    technologies: ["JavaScript", "React", "CSS", "API Integration"],
    image: "/images/projects/weatherforecast.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/WeatherforecastProj",
    liveLink: "https://67df44c419cc590008597afd--willowy-duckanoo-c1c9f5.netlify.app/",
  },
  {
    id: 5,
    title: "Sanskrit Word Match Game",
    description: "An interactive game for teaching Sanskrit vocabulary with multiple difficulty levels. Features timer and progress tracking systems for real-time user feedback.",
    technologies: ["JavaScript", "HTML", "CSS", "JSON"],
    image: "/images/projects/trilingual-word-match.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SansWordMatch",
    liveLink: "https://67d8a32b98132f2bec59640a--lively-muffin-dda167.netlify.app/",
  },
  {
    id: 6,
    title: "Sanskrit Word Search Game",
    description: "A Sanskrit search game with randomized grid generation and input validation for real-time feedback in multiple languages. Compatible across desktop and mobile devices.",
    technologies: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/trilingual-word-search.jpg",
    githubLink: "https://github.com/NeilPatrickSaldanha/SanskritWordSearch",
    liveLink: "https://67d8a51998eb043132147aab--stupendous-croquembouche-3330df.netlify.app/",
  }
];

export default projects;