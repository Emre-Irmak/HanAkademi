import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import axios from 'axios';
import { Video, Youtube, Upload } from 'lucide-react';

const API_URL = '/api';

interface EditableVideoProps {
    id: string; // Global key
    defaultUrl: string;
    className?: string;
    videoClassName?: string;
    backgroundMode?: boolean;
}

const EditableVideo: React.FC<EditableVideoProps> = ({
    id,
    defaultUrl,
    className = '',
    videoClassName = '',
    backgroundMode = false
}) => {
    const { isAdmin } = useAuth();
    const { globals, updateGlobalText } = useData();
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(globals[id] || defaultUrl);
    const [isUploading, setIsUploading] = useState(false);
    const [editMode, setEditMode] = useState<'url' | 'upload'>('url'); // Toggle between input types

    useEffect(() => {
        if (globals[id] !== undefined) {
            setValue(globals[id]);
        }
    }, [globals, id]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file); // API expects 'image' key from previous setup but it accepts any file type

        setIsUploading(true);
        try {
            const res = await axios.post(`${API_URL}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                setValue(res.data.url);
            }
        } catch (err) {
            console.error('Video upload failed', err);
            alert('Video yüklenirken bir hata oluştu.');
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = () => {
        setIsEditing(false);
        if (value !== globals[id]) {
            // Re-using updateGlobalText since it just saves a string path (URL or local path)
            updateGlobalText(id, value);
        }
    };

    // Helper to determine if the URL is youtube
    const isYoutube = (url: string) => url.includes('youtube.com') || url.includes('youtu.be');

    // Helper to extract Youtube Embed URL
    const getYoutubeEmbed = (url: string) => {
        let videoId = '';
        if (url.includes('v=')) {
            videoId = url.split('v=')[1]?.split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1]?.split('?')[0];
        } else if (url.includes('embed/')) {
            return url; // Already embed format
        }
        return `https://www.youtube.com/embed/${videoId}`;
    };

    const renderVideo = () => {
        const currentSrc = globals[id] || defaultUrl;

        if (!currentSrc && backgroundMode) {
            return null;
        }

        if (isYoutube(currentSrc)) {
            let embedUrl = getYoutubeEmbed(currentSrc);
            if (backgroundMode) {
                const videoIdMatch = embedUrl.match(/embed\/([^?]+)/);
                const videoId = videoIdMatch ? videoIdMatch[1] : '';
                embedUrl = `${embedUrl}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&playlist=${videoId}`;
            }

            return (
                <iframe
                    src={embedUrl}
                    title="Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className={`w-full h-full object-cover ${backgroundMode ? 'pointer-events-none' : ''} ${videoClassName}`}
                ></iframe>
            );
        } else {
            return (
                <video
                    key={currentSrc}
                    controls={!backgroundMode}
                    autoPlay={backgroundMode}
                    muted={backgroundMode}
                    loop={backgroundMode}
                    playsInline={backgroundMode}
                    className={`w-full h-full object-cover px-0 ${backgroundMode ? 'pointer-events-none' : ''} ${videoClassName}`}
                    src={currentSrc}
                >
                    Tarayıcınız bu videoyu desteklemiyor.
                </video>
            );
        }
    };

    if (isEditing) {
        const editingUI = (
            <div className={`relative border-4 border-dashed border-primary-500 bg-gray-100 flex flex-col items-center justify-center p-6 rounded-xl ${backgroundMode ? 'w-full max-w-lg mx-auto shadow-2xl pointer-events-auto' : className}`}>
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => setEditMode('url')}
                        className={`px-4 py-2 flex items-center gap-2 rounded-lg font-bold transition-colors ${editMode === 'url' ? 'bg-primary-500 text-white' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'}`}
                    >
                        <Youtube className="w-5 h-5" /> YouTube Linki
                    </button>
                    <button
                        onClick={() => setEditMode('upload')}
                        className={`px-4 py-2 flex items-center gap-2 rounded-lg font-bold transition-colors ${editMode === 'upload' ? 'bg-primary-500 text-white' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'}`}
                    >
                        <Upload className="w-5 h-5" /> Bilgisayardan Yükle
                    </button>
                </div>

                {editMode === 'url' ? (
                    <div className="w-full max-w-md flex flex-col items-center">
                        <p className="font-bold text-gray-700 mb-2 text-center text-sm md:text-base">Yeni Video Linkini Girin (YouTube URL)</p>
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            className="w-full p-2 border-2 border-gray-300 rounded mb-4 text-sm"
                            placeholder="https://www.youtube.com/watch?v=..."
                            autoFocus
                        />
                    </div>
                ) : (
                    <div className="w-full max-w-md flex flex-col items-center">
                        <p className="font-bold text-gray-700 mb-2 text-center text-sm md:text-base">Bilgisayarınızdan Video Seçin (.mp4 vb.)</p>
                        <input
                            type="file"
                            accept="video/*"
                            onChange={handleFileChange}
                            className="w-full p-2 border-2 border-gray-300 rounded mb-4 text-sm bg-white"
                        />
                        {isUploading && <p className="text-secondary-500 font-bold mb-2">Video Yükleniyor... Lütfen bekleyin.</p>}
                        {value !== (globals[id] || defaultUrl) && !isUploading && !isYoutube(value) && (
                            <p className="text-green-600 font-bold mb-2 text-sm">Video Seçildi! Kaydetmek için alttaki butona basın.</p>
                        )}
                    </div>
                )}

                <div className="flex gap-2 mt-2">
                    <button
                        onClick={handleSave}
                        className="btn-primary text-sm px-6 py-2"
                        disabled={isUploading}
                    >
                        Kaydet
                    </button>
                    <button
                        onClick={() => { setValue(globals[id] || defaultUrl); setIsEditing(false); }}
                        className="bg-gray-400 text-white font-bold py-2 px-6 rounded hover:bg-gray-500 transition text-sm"
                        disabled={isUploading}
                    >
                        İptal
                    </button>
                </div>
            </div>
        );

        if (backgroundMode) {
            return (
                <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
                    {editingUI}
                </div>
            );
        }

        return editingUI;
    }

    return (
        <div className={`${backgroundMode ? '' : 'relative'} group ${className} ${backgroundMode ? 'pointer-events-none' : ''}`}>
            {renderVideo()}

            {isAdmin && (
                <div className={`${backgroundMode ? 'fixed bottom-4 right-4 z-[90] pointer-events-auto' : 'absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl z-30'}`}>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-white text-gray-800 font-bold py-2 px-4 rounded shadow-lg hover:bg-gray-200 transition flex items-center gap-2"
                    >
                        <Video className="w-5 h-5" /> {backgroundMode ? 'Arka Plan Videosunu Düzenle' : 'Videoyu Düzenle'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default EditableVideo;
