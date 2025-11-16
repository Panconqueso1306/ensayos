
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center py-4 mt-8 border-t border-slate-800">
      <p className="text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} Generador de Ensayos Académicos. Todos los derechos reservados.
      </p>
    </footer>
  );
};
