import React from 'react';

interface TopicFormProps {
  topic: string;
  setTopic: (topic: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  isThinkingMode: boolean;
  setIsThinkingMode: (value: boolean) => void;
  essayLength: string;
  setEssayLength: (value: string) => void;
  essayTone: string;
  setEssayTone: (value: string) => void;
}

const PenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);


export const TopicForm: React.FC<TopicFormProps> = ({ 
    topic, setTopic, onSubmit, isLoading, 
    isThinkingMode, setIsThinkingMode, 
    essayLength, setEssayLength, 
    essayTone, setEssayTone 
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <label htmlFor="topic" className="block text-lg font-medium text-slate-300 mb-2">
        Tema del Ensayo
      </label>
      <textarea
        id="topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Ej: El impacto de la inteligencia artificial en la educación superior..."
        className="w-full h-32 p-3 bg-slate-800 border-2 border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 resize-none"
        disabled={isLoading}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label htmlFor="essay-length" className="block text-sm font-medium text-slate-300 mb-2">
            Longitud del Ensayo
          </label>
          <select
            id="essay-length"
            value={essayLength}
            onChange={(e) => setEssayLength(e.target.value)}
            disabled={isLoading}
            className="w-full p-2.5 bg-slate-800 border-2 border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 appearance-none bg-no-repeat bg-right-in-select"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundSize: '1.5em 1.5em',
            }}
          >
            <option>Breve (Aprox. 2 cuartillas)</option>
            <option>Estándar (Aprox. 4 cuartillas)</option>
            <option>Extenso (Aprox. 6 cuartillas)</option>
          </select>
        </div>
        <div>
          <label htmlFor="essay-tone" className="block text-sm font-medium text-slate-300 mb-2">
            Tono del Ensayo
          </label>
          <select
            id="essay-tone"
            value={essayTone}
            onChange={(e) => setEssayTone(e.target.value)}
            disabled={isLoading}
            className="w-full p-2.5 bg-slate-800 border-2 border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 appearance-none bg-no-repeat bg-right-in-select"
             style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundSize: '1.5em 1.5em',
            }}
         >
            <option>Académico/Formal</option>
            <option>Informativo</option>
            <option>Persuasivo</option>
            <option>Crítico</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center">
        <input
          type="checkbox"
          id="thinking-mode"
          checked={isThinkingMode}
          onChange={(e) => setIsThinkingMode(e.target.checked)}
          disabled={isLoading}
          className="h-4 w-4 rounded border-slate-600 bg-slate-700 text-sky-500 focus:ring-sky-500 cursor-pointer"
        />
        <label htmlFor="thinking-mode" className="ml-3 text-sm font-medium text-slate-400 cursor-pointer select-none">
          Activar modo de alta precisión (para temas complejos, tarda más)
        </label>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-4 w-full flex items-center justify-center bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 shadow-lg"
      >
        <PenIcon />
        {isLoading ? 'Generando...' : 'Generar Ensayo'}
      </button>
    </form>
  );
};