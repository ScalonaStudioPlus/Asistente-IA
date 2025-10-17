import React from 'react';
import { ART_STYLES } from '../constants';
import type { StyleOptions } from '../types';

interface StyleSelectorProps {
    styleOptions: StyleOptions;
    setStyleOptions: React.Dispatch<React.SetStateAction<StyleOptions>>;
}

const inputBaseClass = "w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500 transition-colors bg-white";

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styleOptions, setStyleOptions }) => {
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setStyleOptions(prevOptions => ({
            ...prevOptions,
            [name]: value
        }));
    };

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="artStyle" className="block text-sm font-medium text-stone-600 mb-1">
                    Estilo de Arte
                </label>
                <select
                    id="artStyle"
                    name="artStyle"
                    value={styleOptions.artStyle}
                    onChange={handleInputChange}
                    className={inputBaseClass}
                >
                    {ART_STYLES.map((style) => (
                        <option key={style} value={style}>
                            {style}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="colorPalette" className="block text-sm font-medium text-stone-600 mb-1">
                    Paleta de Colores (Opcional)
                </label>
                <input
                    type="text"
                    id="colorPalette"
                    name="colorPalette"
                    value={styleOptions.colorPalette}
                    onChange={handleInputChange}
                    className={inputBaseClass}
                    placeholder="Ej: Tonos pastel, neón, sepia"
                />
            </div>
            <div>
                <label htmlFor="background" className="block text-sm font-medium text-stone-600 mb-1">
                    Fondo (Opcional)
                </label>
                <input
                    type="text"
                    id="background"
                    name="background"
                    value={styleOptions.background}
                    onChange={handleInputChange}
                    className={inputBaseClass}
                    placeholder="Ej: Un laboratorio futurista, un bosque mágico"
                />
            </div>
        </div>
    );
};
