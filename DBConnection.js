const mssql = require('mssql');

const dbConfig = {
    server: 'DESKTOP-BHC6PKF\\SQLEXPRESS',
    // port: 1433,
    database: 'ReceiptScan',
    user: 'firat',
    password: 'password',
    options: {
        encrypt: true,
        useUTC: true,
        trustServerCertificate: true // For development only
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 60000
    }
};

let pool = null;

async function getPool() {
    if (!pool) {
        try {
            pool = await mssql.connect(dbConfig);
            console.log('Database connected successfully');
        } catch (err) {
            console.error('Database connection failed:', err);
            throw err;
        }
    }
    return pool;
}

async function request(query, callback) {
    try {
        const pool = await getPool();
        const request = new mssql.Request(pool);
        
        const result = await request.query(query);
        console.log('Query executed successfully');
        
        if (callback && typeof callback === 'function') {
            callback(result);
        }
        
        return result;
    } catch (err) {
        console.error('Database query error:', err);
        
        if (callback && typeof callback === 'function') {
            callback(null, err);
        }
        
        throw err;
    }
}

// Graceful shutdown
process.on('SIGINT', async () => {
    try {
        if (pool) {
            await pool.close();
            console.log('Database connection closed');
        }
        process.exit(0);
    } catch (err) {
        console.error('Error closing database connection:', err);
        process.exit(1);
    }
});

module.exports = {
    request,
    getPool
};

