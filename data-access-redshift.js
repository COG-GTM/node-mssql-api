const { Pool } = require('pg');

let pool;

const poolConfig = () => ({
    host: process.env.REDSHIFT_HOST,
    port: process.env.REDSHIFT_PORT || 5439,
    database: process.env.REDSHIFT_DATABASE,
    user: process.env.REDSHIFT_USER,
    password: process.env.REDSHIFT_PASSWORD,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000
});

const connect = async () => {
    if (!pool) {
        pool = new Pool(poolConfig());
    }
    return pool;
};

const query = async (command, params = []) => {
    await connect();
    const client = await pool.connect();
    try {
        const result = await client.query(command, params);
        return result;
    } finally {
        client.release();
    }
};

module.exports = {
    pool,
    connect,
    query
};
