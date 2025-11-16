import React, { useState, useCallback } from 'react';
import { generateEssay, EssaySource } from './services/geminiService';
import { Header } from './components/Header';
import { TopicForm } from './components/TopicForm';
import { EssayDisplay } from './components/EssayDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [essay, setEssay] = useState<string>('');
  const [sources, setSources] = useState<EssaySource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isThinkingMode, setIsThinkingMode] = useState<boolean>(false);
  const [essayLength, setEssayLength] = useState<string>('Estándar (Aprox. 4 cuartillas)');
  const [essayTone, setEssayTone] = useState<string>('Académico/Formal');

  const handleGenerateEssay = useCallback(async () => {
    if (!topic.trim()) {
      setError('Por favor, introduce un tema para el ensayo.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEssay('');
    setSources([]);

    try {
      const result = await generateEssay(topic, isThinkingMode, essayLength, essayTone);
      setEssay(result.essay);
      setSources(result.sources);
    } catch (err) {
      console.error(err);
      setError('Ocurrió un error al generar el ensayo. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, isThinkingMode, essayLength, essayTone]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-3xl">
          <TopicForm
            topic={topic}
            setTopic={setTopic}
            onSubmit={handleGenerateEssay}
            isLoading={isLoading}
            isThinkingMode={isThinkingMode}
            setIsThinkingMode={setIsThinkingMode}
            essayLength={essayLength}
            setEssayLength={setEssayLength}
            essayTone={essayTone}
            setEssayTone={setEssayTone}
          />
          {error && <ErrorMessage message={error} />}
          {isLoading && <LoadingSpinner />}
          <EssayDisplay essay={essay} sources={sources} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;