import React from 'react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-24">
      <h2 className="text-3xl font-bold text-center text-[#ccd6f6] mb-12">
        <span className="text-[#64ffda] mr-2">03.</span> Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="bg-[#112240] p-8 rounded-lg shadow-xl transition-transform transform hover:-translate-y-2 duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="text-[#64ffda] w-10 h-10">
                 {React.cloneElement(project.icon, { className: "w-full h-full" })}
              </div>
            </div>
            <h3 className="text-2xl font-bold text-[#ccd6f6] mb-3">{project.title}</h3>
            <p className="text-[#8892b0] mb-6 flex-grow">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span key={i} className="bg-[#0a192f] text-[#64ffda] text-xs font-semibold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;