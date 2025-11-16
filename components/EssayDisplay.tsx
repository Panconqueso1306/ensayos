import React, { useState } from 'react';
import { EssaySource } from '../services/geminiService';

interface EssayDisplayProps {
  essay: string;
  sources: EssaySource[];
}

const ClipboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export const EssayDisplay: React.FC<EssayDisplayProps> = ({ essay, sources }) => {
  const [copyButtonText, setCopyButtonText] = useState('Copiar al portapapeles');

  const handleCopy = () => {
    navigator.clipboard.writeText(essay).then(() => {
      setCopyButtonText('¡Copiado!');
      setTimeout(() => {
        setCopyButtonText('Copiar al portapapeles');
      }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        setCopyButtonText('Error al copiar');
        setTimeout(() => {
          setCopyButtonText('Copiar al portapapeles');
        }, 2000);
    });
  };

  if (!essay) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 text-center text-slate-400">
        <h2 className="text-xl font-semibold text-slate-300 mb-2">Tu ensayo aparecerá aquí</h2>
        <p>Introduce un tema y haz clic en "Generar Ensayo" para comenzar.</p>
      </div>
    );
  }

  const sections = essay.split('Bibliografía');
  const mainContent = sections[0];
  const bibliography = sections.length > 1 ? `Bibliografía${sections[1]}` : '';

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 md:p-8 animate-fade-in">
      <div className="prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-sky-300 prose-strong:text-slate-100 whitespace-pre-wrap">
        {mainContent}
        {bibliography && (
            <div className="mt-8 pt-6 border-t border-slate-700">
               {bibliography}
            </div>
        )}
      </div>

      {sources && sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-700">
            <h3 className="text-xl font-semibold text-sky-300 mb-4">Fuentes Web</h3>
            <ul className="list-disc list-inside space-y-2">
                {sources.map((source, index) => (
                    <li key={index} className="text-slate-300">
                        <a 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                            title={source.uri}
                        >
                            {source.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-slate-700 text-center">
        <button
          onClick={handleCopy}
          className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-2 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 disabled:opacity-50"
          disabled={copyButtonText !== 'Copiar al portapapeles'}
        >
          {copyButtonText === '¡Copiado!' ? <CheckIcon /> : <ClipboardIcon />}
          {copyButtonText}
        </button>
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
// For simplicity, we can add it directly in index.html, but here's a CSS-in-JS way.
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
`;
document.head.appendChild(style);