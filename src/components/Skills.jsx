import React from 'react';
import { Code, Cpu, GitBranch, Languages } from 'lucide-react';

const Skills = () => {
  return (
    <section className="p-6 bg-white rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
        <Code size={24} /> Habilidades Técnicas
      </h2>
      <ul className="grid grid-cols-2 gap-4 text-gray-800 text-base list-disc list-inside">
        <li className="flex items-center gap-2"><Cpu size={18} /> Inteligencia Artificial aplicada a proyectos ágiles</li>
        <li className="flex items-center gap-2"><GitBranch size={18} /> Control de versiones con Git & GitHub</li>
        <li className="flex items-center gap-2"><Languages size={18} /> React, Vite, Tailwind CSS</li>
        <li className="flex items-center gap-2"><Code size={18} /> Diseño de dashboards y landing pages modernas</li>
      </ul>
    </section>
  );
};

export default Skills;


