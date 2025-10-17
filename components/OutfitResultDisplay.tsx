import React from 'react';
import type { OutfitResponse, UploadedFile } from '../types';
import { SparklesIcon, LightbulbIcon, CheckCircleIcon, RefreshIcon } from './Icons';

interface OutfitResultDisplayProps {
  result: OutfitResponse;
  uploadedFiles: UploadedFile[];
  onReset: () => void;
  isGeneratingFigure?: boolean;
}

export const OutfitResultDisplay: React.FC<OutfitResultDisplayProps> = ({ result, uploadedFiles, onReset, isGeneratingFigure }) => {

  const recommendedImages = result.recommended_filenames
    .map(filename => uploadedFiles.find(f => f.file.name === filename))
    .filter((file): file is UploadedFile => file !== undefined);

  return (
    <div className="animate-fade-in space-y-6 text-left">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-stone-800">{result.title}</h3>
        <p className="text-sm font-semibold text-stone-500 bg-stone-200 inline-block px-2 py-0.5 rounded-full mt-1">{result.occasion}</p>
      </div>

      <div className="space-y-4">
        <div>
            <h4 className="font-semibold text-lg text-stone-700 flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-600"/>
                Atuendo Recomendado
            </h4>
            
            {recommendedImages.length > 0 && (
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {recommendedImages.map((file) => (
                        <div key={file.file.name} className="aspect-square">
                            <img 
                                src={file.preview} 
                                alt={file.file.name} 
                                className="w-full h-full object-cover rounded-md" 
                            />
                        </div>
                    ))}
                </div>
            )}

            <ul className="list-disc list-inside text-stone-600 mt-3 space-y-1 pl-2">
                {result.recommended_outfit.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
        
        <div>
            <h4 className="font-semibold text-lg text-stone-700 flex items-center gap-2">
                <SparklesIcon className="w-5 h-5 text-purple-600"/>
                ¿Por qué funciona?
            </h4>
            <p className="text-stone-600 mt-2 text-sm">{result.why_it_works}</p>
        </div>
      </div>

      <div className="p-4 bg-stone-200/50 rounded-lg">
        <h4 className="font-semibold text-lg text-stone-700 flex items-center gap-2">
            <LightbulbIcon className="w-5 h-5 text-yellow-600"/>
            {result.suggestions_title}
        </h4>
        <div className="mt-3 space-y-3">
            {result.suggestions.map((suggestion, index) => (
                <div key={index} className="text-sm">
                    <p className="font-semibold text-stone-800">{suggestion.item}</p>
                    <p className="text-stone-600">{suggestion.reason}</p>
                </div>
            ))}
        </div>
      </div>
      
      {!isGeneratingFigure && (
        <div className="pt-2">
            <button
                onClick={onReset}
                className="w-full text-stone-700 font-semibold py-2 px-4 rounded-lg border border-stone-300 hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-400 transition-all duration-300 flex items-center justify-center gap-2"
            >
                <RefreshIcon className="w-5 h-5" />
                Crear otro atuendo
            </button>
        </div>
      )}
    </div>
  );
};
