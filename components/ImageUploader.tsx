import React, { useCallback } from 'react';
import type { UploadedFile } from '../types';
import { UploadIcon, XCircleIcon } from './Icons';

interface ImageUploaderProps {
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ files, setFiles }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      // Fix for error on line 16: Explicitly type `file` as `File` to resolve type inference issue.
      const newFiles = Array.from(event.target.files).map((file: File) => ({
        file,
        preview: URL.createObjectURL(file),
      }));
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  };

  const removeFile = (fileName: string) => {
    setFiles(prevFiles => prevFiles.filter(f => f.file.name !== fileName));
  };

  const onDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      // Fix for error on line 32: Explicitly type `file` as `File` to resolve type inference issue.
      const newFiles = Array.from(event.dataTransfer.files).map((file: File) => ({
        file,
        preview: URL.createObjectURL(file),
      }));
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
      event.dataTransfer.clearData();
    }
  }, [setFiles]);

  const onDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div>
      <label 
        htmlFor="file-upload" 
        className="relative block w-full p-6 text-center border-2 border-dashed border-stone-300 rounded-lg cursor-pointer hover:border-stone-400 transition-colors"
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <div className="flex flex-col items-center">
          <UploadIcon className="w-8 h-8 text-stone-400" />
          <span className="mt-2 text-sm text-stone-600">
            <span className="font-semibold text-stone-700">Haz clic para subir</span> o arrastra y suelta
          </span>
          <p className="text-xs text-stone-500">PNG, JPG, WEBP</p>
        </div>
        <input id="file-upload" name="file-upload" type="file" multiple className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
      </label>

      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
          {files.map((uploadedFile) => (
            <div key={uploadedFile.file.name} className="relative group aspect-square">
              <img src={uploadedFile.preview} alt={uploadedFile.file.name} className="w-full h-full object-cover rounded-md" />
              <button
                onClick={() => removeFile(uploadedFile.file.name)}
                className="absolute top-1 right-1 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                <XCircleIcon className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};