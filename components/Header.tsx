
import React from 'react';
import { WardrobeIcon } from './Icons';

export const Header: React.FC = () => (
  <header className="text-center">
    <div className="flex justify-center items-center gap-4">
      <WardrobeIcon className="w-10 h-10 text-stone-600" />
      <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight">
        Asistente de Estilo Personal
      </h1>
    </div>
    <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto">
      Sube fotos de tu ropa, elige una ocasión y deja que la IA cree el atuendo perfecto para ti.
    </p>
  </header>
);
