import React from 'react';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <header className="bg-gradient-to-r from-pink-500 to-yellow-500 p-6 text-white text-center rounded-b-2xl shadow-md">
        <h1 className="text-4xl font-extrabold tracking-wide">🍕 PizzaIA</h1>
        <p className="text-lg mt-2">Inteligencia Artificial para la Gestión Ágil</p>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-6">
        <AboutMe />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="text-center text-sm text-gray-500 py-6">
        © {new Date().getFullYear()} Luis Pizzanni · Proyecto académico · MIT License
      </footer>
    </div>
  );
}

export default App;

