
import React, { useState, useCallback } from 'react';
import { generateOutfit, generateCollectibleFigure } from './services/geminiService';
import type { OutfitResponse, UploadedFile } from './types';
import { ImageUploader } from './components/ImageUploader';
import { OccasionSelector } from './components/OccasionSelector';
import { OutfitResultDisplay } from './components/OutfitResultDisplay';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { InitialState } from './components/InitialState';
import { OCCASIONS } from './constants';
import { SingleImageUploader } from './components/SingleImageUploader';
import { CollectibleFigureDisplay } from './components/CollectibleFigureDisplay';

interface LoadingState {
    active: boolean;
    message: string;
}

const App: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [referenceImage, setReferenceImage] = useState<UploadedFile | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string>(OCCASIONS[0]);
  const [outfitResult, setOutfitResult] = useState<OutfitResponse | null>(null);
  const [collectibleFigure, setCollectibleFigure] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<LoadingState>({ active: false, message: '' });
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (uploadedFiles.length === 0) {
      setError('Por favor, sube al menos una imagen de una prenda.');
      return;
    }
    if (!referenceImage) {
        setError('Por favor, sube una imagen de referencia.');
        return;
    }
    setError(null);
    setOutfitResult(null);
    setCollectibleFigure(null);

    try {
      setIsLoading({ active: true, message: 'Analizando tus prendas...' });
      const result = await generateOutfit(uploadedFiles, selectedOccasion);
      setOutfitResult(result);

      const recommendedImages = result.recommended_filenames
        .map(filename => uploadedFiles.find(f => f.file.name === filename))
        .filter((file): file is UploadedFile => file !== undefined);

      if (recommendedImages.length > 0) {
        setIsLoading({ active: true, message: 'Creando tu figura coleccionable...' });
        const figureImage = await generateCollectibleFigure(referenceImage, recommendedImages);
        setCollectibleFigure(figureImage);
      }

    } catch (err) {
      console.error(err);
      const errorMessage = (err instanceof Error) ? err.message : 'Lo siento, ocurrió un error al generar el resultado. Por favor, inténtalo de nuevo.';
      setError(errorMessage);
    } finally {
      setIsLoading({ active: false, message: '' });
    }
  }, [uploadedFiles, selectedOccasion, referenceImage]);
  
  const handleReset = () => {
    setUploadedFiles([]);
    setReferenceImage(null);
    setSelectedOccasion(OCCASIONS[0]);
    setOutfitResult(null);
    setCollectibleFigure(null);
    setError(null);
    setIsLoading({ active: false, message: '' });
  };


  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        
        <main className="mt-8 bg-white shadow-lg rounded-xl p-6 md:p-10 border border-stone-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Input Column */}
            <div className="flex flex-col space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-stone-700 mb-3">1. Sube tus prendas</h2>
                <ImageUploader files={uploadedFiles} setFiles={setUploadedFiles} />
              </div>
               <div>
                <h2 className="text-xl font-semibold text-stone-700 mb-3">2. Sube foto de referencia</h2>
                <SingleImageUploader file={referenceImage} setFile={setReferenceImage} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-stone-700 mb-3">3. Elige la ocasión</h2>
                <OccasionSelector
                  selectedOccasion={selectedOccasion}
                  setSelectedOccasion={setSelectedOccasion}
                />
              </div>
              <div className="pt-4">
                <button
                  onClick={handleGenerateClick}
                  disabled={isLoading.active || uploadedFiles.length === 0 || !referenceImage}
                  className="w-full bg-stone-800 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500 transition-all duration-300 disabled:bg-stone-400 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading.active ? <Loader /> : 'Crear Atuendo y Figura'}
                </button>
              </div>
            </div>

            {/* Output Column */}
            <div className="bg-stone-100/70 p-6 rounded-lg border border-stone-200 min-h-[300px] flex flex-col justify-center">
              {error && <div className="text-red-500 text-center font-medium p-4 bg-red-50 rounded-lg">{error}</div>}
              
              {/* Initial loading state before any results */}
              {isLoading.active && !outfitResult && (
                  <div className="text-center text-stone-600">
                      <p className="font-semibold text-lg">{isLoading.message}</p>
                      <p className="text-sm mt-2">Esto puede tardar un momento...</p>
                  </div>
              )}

              {/* Default initial state */}
              {!isLoading.active && !error && !outfitResult && <InitialState />}
              
              {/* Display results progressively */}
              {outfitResult && !error && (
                  <div className="space-y-6">
                      <OutfitResultDisplay 
                          result={outfitResult} 
                          uploadedFiles={uploadedFiles} 
                          onReset={handleReset} 
                          isGeneratingFigure={isLoading.active}
                      />
                      
                      {/* Secondary loader for the figure */}
                      {isLoading.active && (
                          <div className="text-center text-stone-600 py-4 animate-fade-in">
                              <p className="font-semibold text-md">{isLoading.message}</p>
                          </div>
                      )}
                      
                      {collectibleFigure && <CollectibleFigureDisplay imageBase64={collectibleFigure} />}
                  </div>
              )}
            </div>
          </div>
        </main>

        {/* Fix: Corrected invalid JSX in footer. Replaced malformed h1 and a tags with valid HTML. */}
        <footer className="text-center mt-12 text-stone-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Asistente de Estilo Personal. Creado Por Jhon Mario Escalona.</p>
            <h2>Contactos:</h2>
            <div>
              -&gt; <a href="https://github.com/ScalonaStudioPlus" target="_blank" rel="noopener noreferrer">Github</a>
              {' '}-&gt; <a href="https://www.instagram.com/web_dedign/" target="_blank" rel="noopener noreferrer">Instagram</a>
              {' '}-&gt; <a href="https://www.linkedin.com/in/jhon-escalona-059037329/" target="_blank" rel="noopener noreferrer">linkedin</a>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
