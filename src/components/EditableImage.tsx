import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import axios from 'axios';

const API_URL = '/api';

interface EditableImageProps {
    id: string; // The path/key for the global image or the item ID
    defaultUrl: string;
    className?: string;
    alt?: string;
}

const EditableImage: React.FC<EditableImageProps> = ({
    id,
    defaultUrl,
    className = '',
    alt = 'Image'
}) => {
    const { isAdmin } = useAuth();
    const { globals, updateGlobalImage } = useData();
    const [value, setValue] = useState(globals[id] || defaultUrl);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (globals[id] !== undefined) {
            setValue(globals[id]);
        }
    }, [globals, id]);

    const handleClick = () => {
        if (isAdmin && !isUploading) {
            fileInputRef.current?.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setIsUploading(true);
        try {
            const res = await axios.post(`${API_URL}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                setValue(res.data.url);
                updateGlobalImage(id, res.data.url);
            }
        } catch (err) {
            console.error('Image upload failed', err);
            alert('Görsel yüklenirken bir hata oluştu.');
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    return (
        <div className={`relative ${isAdmin ? 'group cursor-pointer block' : ''} ${className}`} onClick={handleClick}>
            {isAdmin && (
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    ref={fileInputRef}
                />
            )}
            <img
                src={value}
                alt={alt}
                loading="lazy"
                className={`w-full h-full object-cover transition-opacity ${isAdmin ? 'group-hover:opacity-75' : ''} ${className}`}
            />
            {isAdmin && !isUploading && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black bg-opacity-40 rounded-[inherit]">
                    <span className="bg-primary-500 text-white font-bold py-1 px-2 text-xs md:py-2 md:px-4 md:text-base rounded-lg shadow-lg flex items-center gap-1 md:gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        <span className="hidden md:inline">Değiştir</span>
                    </span>
                </div>
            )}
            {isAdmin && isUploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 rounded-[inherit]">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
                </div>
            )}
        </div>
    );
};

export default EditableImage;
