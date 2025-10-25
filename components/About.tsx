import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24">
      <h2 className="text-3xl font-bold text-center text-[#ccd6f6] mb-12">
        <span className="text-[#64ffda] mr-2">01.</span> About Me
      </h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className="md:col-span-3 text-lg text-[#8892b0] leading-relaxed">
          <p className="mb-4">
            Hello! I'm Nedi, a passionate Computer Science student with a dual focus on creating robust, full-stack web applications and reinforcing digital infrastructures against cyber threats. My journey in technology is driven by a desire to build solutions that are not only functional and user-friendly but also secure by design.
          </p>
          <p className="mb-4">
            From developing management systems with <strong className="text-[#ccd6f6]">MySQL</strong> to building modern web platforms with the <strong className="text-[#ccd6f6]">MERN stack</strong>, I enjoy tackling challenges across the technology spectrum. On the security front, I'm actively involved in projects like creating an <strong className="text-[#ccd6f6]">IoT Honeypot</strong> to study cyber attackers and developing <strong className="text-[#ccd6f6]">malware detection</strong> tools.
          </p>
          <p>
            I thrive on solving complex problems, whether it's architecting a scalable backend, developing an intuitive user interface, or identifying and mitigating security vulnerabilities. I'm actively seeking opportunities where I can contribute my skills and continue to grow as both a developer and a security professional.
          </p>
        </div>
        <div className="md:col-span-2 flex items-center justify-center">
            <ul className="text-mono text-sm space-y-2">
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>JavaScript (ES6+)</li>
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>React & Node.js</li>
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>Python</li>
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>MySQL</li>
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>Ethical Hacking</li>
                <li className="flex items-center"><span className="text-[#64ffda] mr-2">▹</span>Penetration Testing</li>
            </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
