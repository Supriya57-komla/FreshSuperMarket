import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Database Connection Pool
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '31012005@Lucky',
  database: process.env.DB_NAME || 'tcw_db',
  port: Number(process.env.DB_PORT) || 3306
};

let pool;

try {
  pool = mysql.createPool(dbConfig);
  console.log(`[MySQL] Connection pool created for database: ${dbConfig.database}`);
} catch (err) {
  console.error('[MySQL] Initialization error:', err.message);
}

// 1. STORE PASSWORD VALIDATION API ENDPOINT
app.post('/api/auth/validate-store', async (req, res) => {
  const { storeId, password } = req.body;

  if (!storeId || !password) {
    return res.status(400).json({
      success: false,
      message: 'Store ID and Password are required.'
    });
  }

  const cleanStoreId = storeId.trim().toUpperCase();
  const cleanPassword = password.trim();

  try {
    const [rows] = await pool.execute(
      'SELECT store_id, store_name, password, city, state, phone, email FROM store_credentials WHERE store_id = ? AND status = "ACTIVE"',
      [cleanStoreId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Store ID ${cleanStoreId} not found in database.`
      });
    }

    const store = rows[0];

    // Password Validation Match
    if (store.password === cleanPassword) {
      return res.json({
        success: true,
        message: `Validation successful for ${store.store_name} (${store.store_id})`,
        store: {
          storeId: store.store_id,
          storeName: store.store_name,
          city: store.city,
          state: store.state,
          email: store.email,
          phone: store.phone
        }
      });
    } else {
      return res.status(401).json({
        success: false,
        message: `Invalid password for Store ID ${cleanStoreId}.`
      });
    }
  } catch (error) {
    console.error('[MySQL Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Database server error while validating credentials.',
      error: error.message
    });
  }
});

// 2. GET ALL STORES LIST ENDPOINT
app.get('/api/stores', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT store_id, store_name, city, state FROM store_credentials ORDER BY store_id ASC'
    );
    res.json({ success: true, count: rows.length, stores: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 TCW MySQL Backend Server running on http://localhost:${PORT}`);
});
