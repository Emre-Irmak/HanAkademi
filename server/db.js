const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Supabase URL veya Key eksik! .env dosyasını kontrol edin.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Bağlantı testi (Opsiyonel)
const testConnection = async () => {
    try {
        const { data, error } = await supabase.from('admins').select('count', { count: 'exact', head: true });
        if (error) throw error;
        console.log('✅ Supabase bağlantısı başarılı');
    } catch (err) {
        console.error('❌ Supabase bağlantı hatası:', err.message);
    }
};

testConnection();

module.exports = supabase;
