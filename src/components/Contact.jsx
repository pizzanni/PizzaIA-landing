import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section className="p-6 bg-white rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
        <Mail size={24} /> Contacto
      </h2>

      <div className="space-y-2 text-gray-800 text-sm">
        <p>
          <strong>📧 Correo:</strong>{' '}
          <a
            href="mailto:luispizzanni@hotmail.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            luispizzanni@hotmail.com
          </a>
        </p>
        <p>
          <strong>🔗 LinkedIn:</strong>{' '}
          <a
            href="https://www.linkedin.com/in/luis-pizzanni-b9a93a283/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            linkedin.com/in/luis-pizzanni
          </a>
        </p>
        <p>
          <strong>💻 GitHub:</strong>{' '}
          <a
            href="https://github.com/pizzanni"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800"
          >
            github.com/pizzanni
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;

