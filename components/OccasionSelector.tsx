
import React from 'react';
import { OCCASIONS } from '../constants';

interface OccasionSelectorProps {
  selectedOccasion: string;
  setSelectedOccasion: (occasion: string) => void;
}

export const OccasionSelector: React.FC<OccasionSelectorProps> = ({ selectedOccasion, setSelectedOccasion }) => {
  return (
    <select
      value={selectedOccasion}
      onChange={(e) => setSelectedOccasion(e.target.value)}
      className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500 transition-colors"
    >
      {OCCASIONS.map((occasion) => (
        <option key={occasion} value={occasion}>
          {occasion}
        </option>
      ))}
    </select>
  );
};
