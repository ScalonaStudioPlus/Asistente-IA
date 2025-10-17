import React, { useCallback } from 'react';
import type { UploadedFile } from '../types';
import { UploadIcon, XCircleIcon, CameraIcon } from './Icons';

interface SingleImageUploaderProps {
  file: UploadedFile | null;
  setFile: React.Dispatch<React.SetStateAction<UploadedFile | null>>;
}

export const SingleImageUploader: React.FC<SingleImageUploaderProps> = ({ file, setFile }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const newFile = event.target.files[0];
      setFile({
        file: newFile,
        preview: URL.createObjectURL(newFile),
      });
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const onDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      const newFile = event.dataTransfer.files[0];
      setFile({
        file: newFile,
        preview: URL.createObjectURL(newFile),
      });
      event.dataTransfer.clearData();
    }
  }, [setFile]);

  const onDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  if (file) {
    return (
      <div className="relative group aspect-video">
        <img src={file.preview} alt={file.file.name} className="w-full h-full object-cover rounded-md" />
        <button
          onClick={removeFile}
          className="absolute top-1 right-1 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Remove image"
        >
          <XCircleIcon className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <label 
      htmlFor="single-file-upload" 
      className="relative block w-full p-6 text-center border-2 border-dashed border-stone-300 rounded-lg cursor-pointer hover:border-stone-400 transition-colors"
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <div className="flex flex-col items-center">
        <CameraIcon className="w-8 h-8 text-stone-400" />
        <span className="mt-2 text-sm text-stone-600">
          <span className="font-semibold text-stone-700">Haz clic para subir</span> o arrastra
        </span>
        <p className="text-xs text-stone-500">PNG, JPG, WEBP</p>
      </div>
       <input id="single-file-upload" name="single-file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
    </label>
  );
};
