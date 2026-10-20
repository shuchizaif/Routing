import { Pool } from 'pg';
import { ConfigReader } from './config_reader';

type DbParams = any[] | Record<string, any>;

export class DBUtils {

    private static pool: Pool | undefined;

    // =========================================================
    // CREATE CONNECTION POOL
    // =========================================================

    private static getPool(): Pool {

        if (!this.pool) {

            console.log('');
            console.log(
                '============================================'
            );

            console.log(
                '       🗄️ INITIALIZING DATABASE'
            );

            console.log(
                '============================================'
            );

            this.pool = new Pool({

                host: ConfigReader.get('DB_HOST'),

                port: ConfigReader.getNumber(
                    'DB_PORT',
                    5432
                ),

                user: ConfigReader.get('DB_USER'),

                password: ConfigReader.get('DB_PASSWORD'),

                database: ConfigReader.get('DB_NAME'),

                ssl: {
                    rejectUnauthorized: false
                },

                max: 10,

                idleTimeoutMillis: 30000,

                connectionTimeoutMillis: 20000
            });

            console.log(
                '✅ Database connection pool created'
            );
        }

        return this.pool;
    }

    // =========================================================
    // TEST CONNECTION
    // =========================================================

    static async testConnection(): Promise<void> {

        console.log('');
        console.log(
            '🔌 Testing database connection...'
        );

        const pool = this.getPool();

        try {

            await pool.query('SELECT 1');

            console.log(
                '✅ Database connection successful'
            );

        } catch (error) {

            console.error(
                '❌ Database connection failed:',
                error
            );

            throw error;
        }
    }

    // =========================================================
    // SELECT QUERY
    // =========================================================

    static async query<T>(
        sql: string,
        params: DbParams = []
    ): Promise<T[]> {

        console.log('');
        console.log(
            '🗄️ Executing SELECT query'
        );

        console.log(
            `SQL: ${sql}`
        );

        const pool = this.getPool();

        const result = await pool.query(
            sql,
            Array.isArray(params)
                ? params
                : Object.values(params)
        );

        const rows = result.rows as T[];

        console.log(
            `✅ Records fetched: ${rows.length}`
        );

        return rows;
    }

    // =========================================================
    // INSERT / UPDATE / DELETE
    // =========================================================

    static async execute(
        sql: string,
        params: DbParams = []
    ): Promise<any> {

        console.log('');
        console.log(
            '🗄️ Executing database command'
        );

        console.log(
            `SQL: ${sql}`
        );

        const pool = this.getPool();

        const result = await pool.query(
            sql,
            Array.isArray(params)
                ? params
                : Object.values(params)
        );

        console.log(
            `✅ Affected rows: ${result.rowCount ?? 0}`
        );

        return result;
    }

    // =========================================================
    // GET SINGLE RECORD
    // =========================================================

    static async getSingleRecord<T>(
        sql: string,
        params: DbParams = []
    ): Promise<T | undefined> {

        const rows = await this.query<T>(
            sql,
            params
        );

        return rows[0];
    }

    // =========================================================
    // CLOSE CONNECTION POOL
    // =========================================================

    static async close(): Promise<void> {

        if (!this.pool) {
            return;
        }

        console.log('');
        console.log(
            '🔌 Closing database connection'
        );

        await this.pool.end();

        this.pool = undefined;

        console.log(
            '✅ Database connection closed'
        );
    }
}