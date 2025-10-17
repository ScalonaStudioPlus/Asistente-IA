
import React from 'react';
import { ShirtIcon } from './Icons';

export const InitialState: React.FC = () => (
    <div className="text-center text-stone-500 flex flex-col items-center justify-center h-full animate-fade-in">
        <ShirtIcon className="w-16 h-16 text-stone-300 mb-4"/>
        <h3 className="font-semibold text-lg text-stone-600">Tu próximo atuendo te espera</h3>
        <p className="text-sm mt-1">Sube tus prendas y elige una ocasión para recibir una recomendación de estilo personalizada.</p>
    </div>
);
