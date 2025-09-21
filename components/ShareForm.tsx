
import React, { useState } from 'react';

const ShareForm: React.FC = () => {
  const [formData, setFormData] = useState({
    toName: '',
    message: '',
    fromName: '',
    closing: '',
    imageUrl: '',
  });
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();

    if (formData.toName) params.set('toName', formData.toName);
    if (formData.message) params.set('message', formData.message);
    if (formData.fromName) params.set('fromName', formData.fromName);
    if (formData.closing) params.set('closing', formData.closing);
    if (formData.imageUrl) params.set('imageUrl', formData.imageUrl);

    setGeneratedUrl(`${baseUrl}?${params.toString()}`);
  };

  const handleCopyUrl = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const inputClass = "w-full px-3 py-2 bg-white/50 border border-rose-200 rounded-md focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition duration-200 text-gray-700";
  const labelClass = "block text-sm font-medium text-rose-600 text-left mb-1";

  return (
    <div id="share-form" className="w-full bg-white/80 backdrop-blur-sm rounded-lg shadow-2xl p-4 md:p-6 text-center">
      <h3 className="font-pacifico text-2xl md:text-3xl text-rose-500 mb-4">Crea tu Propia Tarjeta</h3>
      <form onSubmit={handleGenerateUrl} className="space-y-4">
        <div>
          <label htmlFor="toName" className={labelClass}>Nombre del Destinatario:</label>
          <input type="text" id="toName" name="toName" value={formData.toName} onChange={handleChange} placeholder="Ej: mi amor" className={inputClass} />
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>Mensaje (usa '|' para nuevas líneas):</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Línea 1|Línea 2|Línea 3" rows={3} className={inputClass}></textarea>
        </div>
        <div>
          <label htmlFor="closing" className={labelClass}>Cierre:</label>
          <input type="text" id="closing" name="closing" value={formData.closing} onChange={handleChange} placeholder="Ej: Con cariño" className={inputClass} />
        </div>
        <div>
          <label htmlFor="fromName" className={labelClass}>Tu Nombre:</label>
          <input type="text" id="fromName" name="fromName" value={formData.fromName} onChange={handleChange} placeholder="Ej: Tu admirador" className={inputClass} />
        </div>
        <div>
          <label htmlFor="imageUrl" className={labelClass}>URL de la Imagen (opcional):</label>
          <input type="url" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." className={inputClass} />
        </div>
        <button type="submit" className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-105">
          Generar Enlace
        </button>
      </form>

      {generatedUrl && (
        <div className="mt-6">
          <label htmlFor="generatedUrl" className="block text-sm font-medium text-rose-600 text-left mb-1">Tu Enlace para Compartir:</label>
          <div className="flex gap-2">
            <input
              id="generatedUrl"
              type="text"
              readOnly
              value={generatedUrl}
              className={`${inputClass} select-all`}
              onFocus={(e) => e.target.select()}
            />
            <button
              onClick={handleCopyUrl}
              className="flex-shrink-0 bg-rose-500 text-white font-bold py-2 px-4 rounded-full shadow-lg hover:bg-rose-600 transition-all transform hover:scale-105"
            >
              {copied ? '¡Copiado!' : 'Copiar'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareForm;
