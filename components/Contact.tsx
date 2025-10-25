
import React from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon, FacebookIcon, InstagramIcon, TelegramIcon } from './icons';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="py-16 bg-[#0a192f] text-center">
      <h2 className="text-3xl font-bold text-center text-[#ccd6f6] mb-4">
        <span className="text-[#64ffda] mr-2">04.</span> Get In Touch
      </h2>
      <p className="max-w-xl mx-auto text-lg text-[#8892b0] mb-8">
        I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. Let's connect and build something secure and amazing together!
      </p>
      <a 
        href="mailto:nedi.usman.hussen@example.com" 
        className="inline-block text-[#64ffda] border border-[#64ffda] rounded-md px-8 py-4 text-lg font-medium hover:bg-[#64ffda]/10 transition-colors duration-300 mb-16"
      >
        Say Hello
      </a>
      <div className="flex justify-center space-x-6 mb-8">
        <a href="https://github.com/Nediusman" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <GitHubIcon className="w-8 h-8" />
        </a>
        <a href="www.linkedin.com/in/nedi-usman-053997343" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <LinkedInIcon className="w-8 h-8" />
        </a>
        <a href="https://x.com/nediusmanx?t=w3uSpixDcrx-w_HjNrYKvg&s=09" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <XIcon className="w-8 h-8" />
        </a>
        <a href="https://facebook.com/Nediusman" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <FacebookIcon className="w-8 h-8" />
        </a>
        <a href="https://www.instagram.com/alehmudin?igsh=MTRic210Z24zOXFwNw==" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <InstagramIcon className="w-8 h-8" />
        </a>
        <a href="https://t.me/alehmudin" target="_blank" rel="noopener noreferrer" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <TelegramIcon className="w-8 h-8" />
        </a>
        <a href="mailto:nediusman92@gmail.com" className="text-[#8892b0] hover:text-[#64ffda] transition-colors duration-300">
          <MailIcon className="w-8 h-8" />
        </a>
      </div>
      <p className="text-[#8892b0] text-sm">
        Designed & Built by Nedi Usman Hussen
      </p>
    </footer>
  );
};

export default Contact;
