import React from 'react';
import { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills" className="py-24">
      <h2 className="text-3xl font-bold text-center text-[#ccd6f6] mb-12">
        <span className="text-[#64ffda] mr-2">02.</span> My Skillset
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-6 bg-[#112240] rounded-lg shadow-lg border border-transparent hover:border-[#64ffda] transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-[#64ffda] mb-3 w-10 h-10">
              {React.cloneElement(skill.icon, { className: "w-full h-full" })}
            </div>
            <p className="text-[#ccd6f6] text-center font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;