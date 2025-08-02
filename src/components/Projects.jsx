import React from 'react';
import { FolderKanban, LayoutDashboard, Brain } from 'lucide-react';

const Projects = () => {
  return (
    <section className="p-6 bg-white rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
        <FolderKanban size={24} /> Portafolio de Proyectos
      </h2>

      <div className="grid gap-4">
        <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Brain size={18} /> PizzaIA - IA para Gestión Ágil
          </h3>
          <p className="text-sm text-gray-700 mt-1">
            Plataforma que integra Inteligencia Artificial en el ciclo de vida de proyectos Scrum. Predice impedimentos, evalúa métricas y propone acciones. Incluye marco de gobernanza ética y pruebas QA integradas.
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <LayoutDashboard size={18} /> Dashboard QA de Sprint
          </h3>
          <p className="text-sm text-gray-700 mt-1">
            Interfaz interactiva que visualiza métricas de calidad de software por módulo, integrando datos de pruebas automatizadas (unitarias, integración, funcionales) en tiempo real.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;






