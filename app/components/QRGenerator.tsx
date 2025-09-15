"use client";

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import Image from 'next/image';

interface QRGeneratorProps {
  data: string;
  title?: string;
  description?: string;
  size?: number;
  className?: string;
}

export default function QRGenerator({ 
  data, 
  title = "Whisper QR Code", 
  description,
  size = 200,
  className = "" 
}: QRGeneratorProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const generateQRCode = async () => {
      if (!data) return;
      
      setIsGenerating(true);
      try {
        const dataUrl = await QRCode.toDataURL(data, {
          width: size,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        setQrDataUrl(dataUrl);
      } catch (error) {
        console.error('Failed to generate QR code:', error);
      } finally {
        setIsGenerating(false);
      }
    };

    generateQRCode();
  }, [data, size]);

  const downloadQR = () => {
    if (!qrDataUrl) return;
    
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `whisper-qr-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const shareQR = async () => {
    if (!qrDataUrl) return;

    try {
      // Convert data URL to blob
      const response = await fetch(qrDataUrl);
      const blob = await response.blob();
      const file = new File([blob], 'whisper-qr.png', { type: 'image/png' });

      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: title,
          text: description || 'Scan this QR code to discover whispers!',
          files: [file]
        });
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(data);
        alert('QR code data copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing QR code:', error);
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(data);
        alert('QR code data copied to clipboard!');
      } catch (clipboardError) {
        console.error('Clipboard error:', clipboardError);
      }
    }
  };

  return (
    <div className={`bg-white rounded-lg p-6 shadow-md ${className}`}>
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        {description && (
          <p className="text-gray-600 text-sm mb-4">{description}</p>
        )}
        
        <div className="mb-4">
          {isGenerating ? (
            <div className="flex items-center justify-center" style={{ height: size, width: size }}>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
            </div>
          ) : qrDataUrl ? (
            <Image 
              src={qrDataUrl} 
              alt="QR Code" 
              width={size}
              height={size}
              className="mx-auto border border-gray-200 rounded"
            />
          ) : (
            <div 
              className="bg-gray-100 border border-gray-200 rounded flex items-center justify-center"
              style={{ height: size, width: size }}
            >
              <span className="text-gray-500">No QR Code</span>
            </div>
          )}
        </div>

        {qrDataUrl && (
          <div className="flex gap-2 justify-center">
            <button
              onClick={downloadQR}
              className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
            >
              📥 Download
            </button>
            <button
              onClick={shareQR}
              className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600"
            >
              📤 Share
            </button>
          </div>
        )}

        {data && (
          <div className="mt-4 p-2 bg-gray-50 rounded text-xs text-gray-600 break-all">
            <strong>Data:</strong> {data}
          </div>
        )}
      </div>
    </div>
  );
}
