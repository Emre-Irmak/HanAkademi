const express = require('express');
const cors = require('cors');
const supabase = require('./db'); // Now importing Supabase client
const multer = require('multer');
const path = require('path');

const compression = require('compression');

const app = express();
app.use(cors());
app.use(express.json());
app.use(compression()); // Enable Gzip compression

// Configure caching for static assets (images, videos, etc.)
const cacheOptions = {
    maxAge: '7d', // Cache for 1 week
    immutable: true
};
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), cacheOptions));

// Configure Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

const PORT = process.env.PORT || 3001;

// List of all basic collections matching SQL tables
const collections = [
    'classes', 'news', 'events', 'teachers', 'achievements',
    'announcements', 'faq', 'jobs', 'slides', 'messages'
];

app.get('/api/data', async (req, res) => {
    try {
        const fullData = {};

        // Fetch everything in parallel
        const fetchPromises = [
            ...collections.map(col => supabase.from(col).select('*')),
            supabase.from('globals').select('*'),
            supabase.from('global_lists').select('*')
        ];

        const results = await Promise.all(fetchPromises);

        // Process collection results
        collections.forEach((col, index) => {
            const { data, error } = results[index];
            if (error) {
                console.error(`Error fetching collection ${col}:`, error);
                throw error;
            }
            fullData[col] = (data || []).map(r => {
                if (r.read_status !== undefined) {
                    r.read = !!r.read_status;
                    delete r.read_status;
                }
                return r;
            });
        });

        // Process Globals
        const globalsResult = results[collections.length];
        if (globalsResult.error) throw globalsResult.error;
        fullData.globals = {};
        (globalsResult.data || []).forEach(r => fullData.globals[r.key_name] = r.value_text);

        // Process Global Lists
        const listsResult = results[collections.length + 1];
        if (listsResult.error) throw listsResult.error;
        fullData.globalLists = {};
        (listsResult.data || []).forEach(r => fullData.globalLists[r.list_key] = r.json_data);

        res.json(fullData);
    } catch (error) {
        console.error('Data Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch database.' });
    }
});

// Admin Login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const { data, error } = await supabase
            .from('admins')
            .select('*')
            .eq('username', username)
            .eq('password', password)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 is code for "no rows returned"
            throw error;
        }

        if (data) {
            res.json({ success: true, message: 'Giriş başarılı' });
        } else {
            res.status(401).json({ success: false, message: 'Hatalı kullanıcı adı veya şifre!' });
        }
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ success: false, message: 'Veritabanı hatası' });
    }
});

// Image File Upload
app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const fileUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    res.json({ success: true, url: fileUrl });
});

// Globals Update (Upsert)
app.post('/api/globals', async (req, res) => {
    try {
        const { key, value } = req.body;
        const { error } = await supabase
            .from('globals')
            .upsert({ key_name: key, value_text: value });

        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        console.error('Global Update Error:', error);
        res.status(500).json({ error: 'Failed to update global text.' });
    }
});

// Global Lists Update (Upsert)
app.post('/api/global_lists', async (req, res) => {
    try {
        const { key, value } = req.body;
        const { error } = await supabase
            .from('global_lists')
            .upsert({ list_key: key, json_data: value });

        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        console.error('Global List Update Error:', error);
        res.status(500).json({ error: 'Failed to update global list.' });
    }
});

// Generic Add Item
app.post('/api/:collection', async (req, res) => {
    const { collection } = req.params;
    if (!collections.includes(collection)) return res.status(400).json({ error: 'Invalid collection' });

    try {
        const data = req.body;
        // Transform JS specific names to DB columns
        if (data.read !== undefined) {
            data.read_status = !!data.read;
            delete data.read;
        }

        const { error } = await supabase.from(collection).insert(data);
        if (error) throw error;

        res.json({ success: true, item: req.body });
    } catch (error) {
        console.error('Insert Error:', error);
        res.status(500).json({ error: 'Failed to insert item.' });
    }
});

// Generic Delete
app.delete('/api/:collection/:id', async (req, res) => {
    const { collection, id } = req.params;
    if (!collections.includes(collection)) return res.status(400).json({ error: 'Invalid collection' });

    try {
        const { error } = await supabase.from(collection).delete().eq('id', id);
        if (error) throw error;

        res.json({ success: true });
    } catch (error) {
        console.error('Delete Error:', error);
        res.status(500).json({ error: 'Failed to delete item.' });
    }
});

// Generic Update
app.put('/api/:collection/:id', async (req, res) => {
    const { collection, id } = req.params;
    if (!collections.includes(collection)) return res.status(400).json({ error: 'Invalid collection' });

    try {
        const data = req.body;
        if (data.read !== undefined) {
            data.read_status = !!data.read;
            delete data.read;
        }

        const { error } = await supabase.from(collection).update(data).eq('id', id);
        if (error) throw error;

        res.json({ success: true, updated: req.body });
    } catch (error) {
        console.error('Update Error:', error);
        res.status(500).json({ error: 'Failed to update item.' });
    }
});

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../dist')));

app.listen(PORT, () => console.log(`Han Akademi API running on port ${PORT}`));

// All other GET requests not handled before will return the React app
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Prevent crashing on unhandled errors
process.on('unhandledRejection', (reason, promise) => {
    console.error('⚠️ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('⚠️ Uncaught Exception:', err.message);
});
