
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { Project, Skill } from './types';
import { MernIcon, NodeJsIcon, PythonIcon, PenTestIcon, EthicalHackingIcon, AwsIcon, MySqlIcon, SecureCodeIcon, VulnerabilityIcon, CodeIcon, DatabaseIcon, ShieldIcon, WebIcon } from './components/icons';

const App: React.FC = () => {
  const skills: Skill[] = [
    { name: 'MERN Stack', icon: <MernIcon /> },
    { name: 'Node.js', icon: <NodeJsIcon /> },
    { name: 'Python', icon: <PythonIcon /> },
    { name: 'Penetration Testing', icon: <PenTestIcon /> },
    { name: 'Ethical Hacking', icon: <EthicalHackingIcon /> },
    { name: 'AWS Basics', icon: <AwsIcon /> },
    { name: 'MySQL', icon: <MySqlIcon /> },
    { name: 'Secure E-Commerce', icon: <SecureCodeIcon /> },
    { name: 'Vulnerability Audits', icon: <VulnerabilityIcon /> },
  ];

  const projects: Project[] = [
    {
      title: 'IoT Honeypot + Real-Time Attack Visualization',
      description: "A system mimicking vulnerable IoT devices to capture attacker info. Features a real-time visualization dashboard of cyber attacks. Currently a final year project at INSA.",
      tags: ['IoT', 'Cyber Security', 'Python', 'Data Visualization'],
      icon: <ShieldIcon />
    },
    {
      title: 'Malware Detector',
      description: "A specialized tool designed to detect, analyze, and handle encrypted malicious files, enhancing system security against hidden threats. A project developed at INSA.",
      tags: ['Malware Analysis', 'Encryption', 'System Security'],
      icon: <PenTestIcon />
    },
    {
      title: 'Haramaya University School Digital Platform',
      description: "Developing a full-stack website to digitize student registration, academic tracking, and parent-school communication, transitioning the school from analog to a modern digital system.",
      tags: ['Full Stack', 'MySQL', 'React', 'Node.js', 'In Progress'],
      icon: <WebIcon />
    },
    {
      title: 'Chercher School Registration System',
      description: "A comprehensive student registration and management system for Chercher Secondary School, streamlining administrative tasks with a robust MySQL backend.",
      tags: ['System Development', 'MySQL', 'PHP', 'Past Project'],
      icon: <DatabaseIcon />
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0a192f] font-sans">
      <Header />
      <main className="container mx-auto px-6 md:px-12 flex-grow">
        <Hero />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
      </main>
      <Contact />
    </div>
  );
};

export default App;
