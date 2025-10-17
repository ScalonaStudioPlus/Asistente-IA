import React from 'react';
import { SparklesIcon } from './Icons';

interface CollectibleFigureDisplayProps {
  imageBase64: string;
}

export const CollectibleFigureDisplay: React.FC<CollectibleFigureDisplayProps> = ({ imageBase64 }) => {
  const imageUrl = `data:image/jpeg;base64,${imageBase64}`;

  return (
    <div className="mt-6 pt-6 border-t border-stone-200 animate-fade-in">
      <h3 className="text-xl font-bold text-stone-800 flex items-center gap-2 mb-4">
        <SparklesIcon className="w-6 h-6 text-purple-600"/>
        Tu Figura Coleccionable
      </h3>
      <div className="bg-white p-2 rounded-lg shadow-inner border border-stone-200">
         <img 
            src={imageUrl} 
            alt="Figura coleccionable generada"
            className="w-full h-auto object-contain rounded-md"
        />
      </div>
      <p className="text-xs text-stone-500 mt-2 text-center">
        Modelado 3D realista a escala 1/7.
      </p>
      <div className="text-xs text-stone-600 mt-3 text-center space-y-1 bg-stone-200/50 p-2 rounded-md">
            <p><strong className="font-semibold text-stone-700">Estilo:</strong> Realista</p>
            <p><strong className="font-semibold text-stone-700">Fondo:</strong> Sobre un escritorio</p>
        </div>
    </div>
  );
};