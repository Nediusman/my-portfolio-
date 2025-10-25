import React from 'react';
import ProfileImage from './ProfileImage';

const Hero: React.FC = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center -mt-10 md:-mt-16">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center max-w-6xl mx-auto px-4">
                <div className="md:col-span-3 text-center md:text-left">
                    <p className="text-lg text-[#64ffda] font-mono mb-3">Hi, my name is</p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#ccd6f6]">
                        Nedi Usman Hussen.
                    </h1>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#8892b0] mt-2">
                        I build and secure the web.
                    </h2>
                    <p className="mt-6 max-w-xl text-[#8892b0] text-lg leading-relaxed mx-auto md:mx-0">
                        I'm a computer science student specializing in full-stack development and cybersecurity. I enjoy creating solid and secure applications and am always looking for new challenges to tackle.
                    </p>
                    <div className="mt-10">
                        <a href="#contact" className="inline-block bg-transparent hover:bg-[#64ffda]/10 text-[#64ffda] font-mono py-4 px-7 border border-[#64ffda] rounded-md transition-all duration-300">
                            Get In Touch
                        </a>
                    </div>
                </div>
                <div className="md:col-span-2 flex justify-center md:justify-end">
                    <div className="relative w-72 h-72 sm:w-80 sm:h-80 group">
                        <div className="absolute inset-0 bg-[#112240] rounded-lg transform -translate-x-2 -translate-y-2 sm:-translate-x-4 sm:-translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"></div>
                        <div className="absolute inset-0 border-2 border-[#64ffda] rounded-lg transform translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"></div>
                        <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl">
                           <ProfileImage />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
