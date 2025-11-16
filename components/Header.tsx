
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 text-center py-6 shadow-lg sticky top-0 z-10">
      <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
        Generador de Ensayos Académicos
      </h1>
      <p className="text-slate-400 mt-2 text-sm md:text-base">
        Impulsado por la IA para una redacción impecable y estructurada.
      </p>
    </header>
  );
};
