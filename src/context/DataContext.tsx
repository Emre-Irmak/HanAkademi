import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import initialData from '../data/mockData';

const API_URL = '/api';

interface HistoryAction {
    type: 'globalText' | 'globalImage' | 'globalList';
    path: string;
    previousValue: any;
}

interface DataContextType {
    data: typeof initialData;
    globals: Record<string, string>;
    globalLists: Record<string, any[]>;
    isLoading: boolean;
    updateGlobalText: (path: string, newValue: string, skipHistory?: boolean) => void;
    updateGlobalImage: (path: string, newUrl: string, skipHistory?: boolean) => void;
    updateItem: (collection: keyof typeof initialData, id: string, newValues: any) => void;
    addItem: (collection: keyof typeof initialData, newItem: any) => void;
    deleteItem: (collection: keyof typeof initialData, id: string) => void;

    // Global Lists API
    updateGlobalListItem: (listKey: string, index: number, newValue: any, defaultList?: any[], skipHistory?: boolean) => void;
    addGlobalListItem: (listKey: string, newItem: any, defaultList?: any[], skipHistory?: boolean) => void;
    deleteGlobalListItem: (listKey: string, index: number, defaultList?: any[], skipHistory?: boolean) => void;

    // Undo API
    undo: () => void;
    canUndo: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Empty skeleton matching initialData shape — prevents any mock data from flashing
const emptyData: typeof initialData = {
    classes: [],
    news: [],
    events: [],
    teachers: [],
    achievements: [],
    announcements: [],
    faq: [],
    jobs: [],
    slides: [],
    messages: [],
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Start with EMPTY data — prevents mockData flash while DB loads
    const [data, setData] = useState<typeof initialData>(emptyData);
    const [globals, setGlobals] = useState<Record<string, string>>({});
    const [globalLists, setGlobalLists] = useState<Record<string, any[]>>({});
    const [history, setHistory] = useState<HistoryAction[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch from Supabase Backend on mount
    useEffect(() => {
        const fetchDatabase = async () => {
            try {
                const response = await axios.get(`${API_URL}/data`);
                const fullData = response.data;

                // Merge fetched collections with initial structure to ensure arrays exist
                const mergedData = { ...initialData };
                Object.keys(initialData).forEach(key => {
                    if (fullData[key] && Array.isArray(fullData[key])) {
                        mergedData[key as keyof typeof initialData] = fullData[key];
                    }
                });

                setData(mergedData);
                if (fullData.globals) setGlobals(fullData.globals);
                if (fullData.globalLists) setGlobalLists(fullData.globalLists);
                console.log('🔗 Sourced Data from Supabase Backend');
            } catch (error) {
                console.error('Failed to connect to Supabase backend', error);
                // Fallback to mock data only if DB unreachable
                setData(initialData);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDatabase();
    }, []);


    // Mutation API

    const updateGlobalText = async (path: string, newValue: string, skipHistory?: boolean) => {
        if (!skipHistory) {
            setHistory(prev => [...prev, { type: 'globalText', path, previousValue: globals[path] || '' }]);
        }
        setGlobals(prev => ({ ...prev, [path]: newValue }));
        try { await axios.post(`${API_URL}/globals`, { key: path, value: newValue }); } catch (e) { console.error(e) }
    };

    const updateGlobalImage = async (path: string, newUrl: string, skipHistory?: boolean) => {
        if (!skipHistory) {
            setHistory(prev => [...prev, { type: 'globalImage', path, previousValue: globals[path] || '' }]);
        }
        setGlobals(prev => ({ ...prev, [path]: newUrl }));
        try { await axios.post(`${API_URL}/globals`, { key: path, value: newUrl }); } catch (e) { console.error(e) }
    };

    const updateItem = async (collection: keyof typeof initialData, id: string, newValues: any) => {
        setData((prev: any) => ({
            ...prev,
            [collection]: prev[collection].map((item: any) =>
                item.id === id ? { ...item, ...newValues } : item
            ),
        }));
        try { await axios.put(`${API_URL}/${String(collection)}/${id}`, newValues); } catch (e) { console.error(e) }
    };

    const addItem = async (collection: keyof typeof initialData, newItem: any) => {
        setData((prev: any) => ({
            ...prev,
            [collection]: [...prev[collection], newItem],
        }));
        try { await axios.post(`${API_URL}/${String(collection)}`, newItem); } catch (e) { console.error(e) }
    };

    const deleteItem = async (collection: keyof typeof initialData, id: string) => {
        setData((prev: any) => ({
            ...prev,
            [collection]: prev[collection].filter((item: any) => item.id !== id),
        }));
        try { await axios.delete(`${API_URL}/${String(collection)}/${id}`); } catch (e) { console.error(e) }
    };

    const updateGlobalListItem = async (listKey: string, index: number, newValue: any, defaultList: any[] = [], skipHistory?: boolean) => {
        if (!skipHistory) {
            setHistory(prev => [...prev, { type: 'globalList', path: listKey, previousValue: globalLists[listKey] ? [...globalLists[listKey]] : [...defaultList] }]);
        }
        let newList: any[] = [];
        setGlobalLists(prev => {
            const list = prev[listKey] ? [...prev[listKey]] : [...defaultList];
            list[index] = newValue;
            newList = list;
            return { ...prev, [listKey]: list };
        });
        setTimeout(async () => {
            try { await axios.post(`${API_URL}/global_lists`, { key: listKey, value: newList }); } catch (e) { console.error(e) }
        }, 100);
    }

    const addGlobalListItem = async (listKey: string, newItem: any, defaultList: any[] = [], skipHistory?: boolean) => {
        if (!skipHistory) {
            setHistory(prev => [...prev, { type: 'globalList', path: listKey, previousValue: globalLists[listKey] ? [...globalLists[listKey]] : [...defaultList] }]);
        }
        let newList: any[] = [];
        setGlobalLists(prev => {
            const list = prev[listKey] ? [...prev[listKey]] : [...defaultList];
            newList = [...list, newItem];
            return { ...prev, [listKey]: newList };
        });
        setTimeout(async () => {
            try { await axios.post(`${API_URL}/global_lists`, { key: listKey, value: newList }); } catch (e) { console.error(e) }
        }, 100);
    }

    const deleteGlobalListItem = async (listKey: string, index: number, defaultList: any[] = [], skipHistory?: boolean) => {
        if (!skipHistory) {
            setHistory(prev => [...prev, { type: 'globalList', path: listKey, previousValue: globalLists[listKey] ? [...globalLists[listKey]] : [...defaultList] }]);
        }
        let newList: any[] = [];
        setGlobalLists(prev => {
            const list = prev[listKey] ? [...prev[listKey]] : [...defaultList];
            list.splice(index, 1);
            newList = list;
            return { ...prev, [listKey]: list };
        });
        setTimeout(async () => {
            try { await axios.post(`${API_URL}/global_lists`, { key: listKey, value: newList }); } catch (e) { console.error(e) }
        }, 100);
    }

    const undo = () => {
        if (history.length === 0) return;
        const lastAction = history[history.length - 1];
        setHistory(prev => prev.slice(0, -1)); // pop action

        switch (lastAction.type) {
            case 'globalText':
                updateGlobalText(lastAction.path, lastAction.previousValue, true);
                break;
            case 'globalImage':
                updateGlobalImage(lastAction.path, lastAction.previousValue, true);
                break;
            case 'globalList':
                setGlobalLists(prev => ({ ...prev, [lastAction.path]: lastAction.previousValue }));
                setTimeout(async () => {
                    try { await axios.post(`${API_URL}/global_lists`, { key: lastAction.path, value: lastAction.previousValue }); } catch (e) { console.error(e) }
                }, 100);
                break;
        }
    }

    return (
        <DataContext.Provider value={{
            data,
            globals,
            globalLists,
            isLoading,
            updateGlobalText,
            updateGlobalImage,
            updateItem,
            addItem,
            deleteItem,
            updateGlobalListItem,
            addGlobalListItem,
            deleteGlobalListItem,
            undo,
            canUndo: history.length > 0
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
