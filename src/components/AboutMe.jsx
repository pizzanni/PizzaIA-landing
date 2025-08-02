import React from 'react';
import { User } from 'lucide-react';

const AboutMe = () => {
  return (
    <section className="p-6 bg-white rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
        <User size={24} /> Sobre mí
      </h2>
      <p className="text-base text-gray-700 leading-relaxed">
        ¡Hola! Soy <strong>Luis Pizzanni</strong>, un desarrollador apasionado por la tecnología y la innovación en la gestión de proyectos. Con experiencia en metodologías ágiles, inteligencia artificial aplicada y desarrollo frontend, actualmente estoy desarrollando <strong>PizzaIA</strong>, una solución que integra predicción de impedimentos, métricas de calidad y principios éticos de IA para mejorar el rendimiento de equipos ágiles.
      </p>
    </section>
  );
};

export default AboutMe;


