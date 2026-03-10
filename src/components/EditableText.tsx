import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

interface EditableTextProps {
    id: string; // the path/key for global text or the item ID
    defaultText: string;
    elementType?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'li';
    className?: string;
    multiline?: boolean;
}

const EditableText: React.FC<EditableTextProps> = ({
    id,
    defaultText,
    elementType: Element = 'span',
    className = '',
    multiline = false
}) => {
    const { isAdmin } = useAuth();
    const { globals, updateGlobalText } = useData();
    const [isEditing, setIsEditing] = useState(false);
    const getValue = () => {
        // Fallback to defaultText if the global value is an empty string
        return globals[id] || defaultText;
    };

    const ObjectValues = globals[id];

    const [value, setValue] = useState(getValue());

    // Sync with global state if it changes externally
    useEffect(() => {
        setValue(getValue());
    }, [ObjectValues, id, defaultText]);

    const handleSave = () => {
        setIsEditing(false);
        if (value !== globals[id]) {
            updateGlobalText(id, value);
        }
    };

    if (isEditing) {
        return (
            <div className={`relative inline - block w - full ${className} `}>
                {multiline ? (
                    <textarea
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="w-full p-2 border-2 border-primary-500 rounded-md bg-white text-black shadow-inner"
                        rows={4}
                        autoFocus
                        onBlur={handleSave}
                    />
                ) : (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="w-full p-1 border-2 border-primary-500 rounded-md bg-white text-black shadow-inner"
                        autoFocus
                        onBlur={handleSave}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSave();
                        }}
                    />
                )}
                <div className="absolute top-1 right-2 text-xs text-gray-400">Esc - Çık, Enter/Tık - Kaydet</div>
            </div>
        );
    }

    return (
        <Element
            className={`${className} ${isAdmin ? 'hover:outline hover:outline-2 hover:outline-dashed hover:outline-primary-500 hover:cursor-text relative group' : ''} `}
            onClick={() => isAdmin && setIsEditing(true)}
        >
            {value}
            {isAdmin && (
                <span className="opacity-0 group-hover:opacity-100 absolute -top-3 -right-3 bg-primary-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10 pointer-events-none transition-opacity">
                    Düzenle
                </span>
            )}
        </Element>
    );
};

export default EditableText;
