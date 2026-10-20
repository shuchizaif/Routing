import dotenv from 'dotenv';
import path from 'path';


// =========================================================
// LOAD .ENV FILE
// =========================================================

dotenv.config({
    path: path.resolve(
        process.cwd(),
        '.env'
    )
});


// =========================================================
// CONFIG READER
// =========================================================

export class ConfigReader {

    // =====================================================
    // GET REQUIRED STRING
    // =====================================================

    static get(key: string): string {

        const value =
            process.env[key];

        if (
            value === undefined ||
            value.trim() === ''
        ) {

            throw new Error(
                `❌ Required environment variable "${key}" is not set`
            );
        }

        return value.trim();
    }


    // =====================================================
    // GET OPTIONAL STRING
    // =====================================================

    static getOptional(
        key: string,
        defaultValue: string
    ): string {

        const value =
            process.env[key];

        if (
            value === undefined ||
            value.trim() === ''
        ) {

            return defaultValue;
        }

        return value.trim();
    }


    // =====================================================
    // GET NUMBER
    // =====================================================

    static getNumber(
        key: string,
        defaultValue?: number
    ): number {

        const value =
            process.env[key];

        // -------------------------------------------------
        // Variable not available
        // -------------------------------------------------

        if (
            value === undefined ||
            value.trim() === ''
        ) {

            if (
                defaultValue !== undefined
            ) {

                return defaultValue;
            }

            throw new Error(
                `❌ Required environment variable "${key}" is not set`
            );
        }


        // -------------------------------------------------
        // Convert to number
        // -------------------------------------------------

        const numberValue =
            Number(value);


        // -------------------------------------------------
        // Validate number
        // -------------------------------------------------

        if (
            Number.isNaN(numberValue)
        ) {

            throw new Error(
                `❌ Environment variable "${key}" must be a valid number. Received: "${value}"`
            );
        }


        return numberValue;
    }


    // =====================================================
    // GET BOOLEAN
    // =====================================================

    static getBoolean(
        key: string,
        defaultValue?: boolean
    ): boolean {

        const value =
            process.env[key];


        // -------------------------------------------------
        // Variable not available
        // -------------------------------------------------

        if (
            value === undefined ||
            value.trim() === ''
        ) {

            if (
                defaultValue !== undefined
            ) {

                return defaultValue;
            }

            throw new Error(
                `❌ Required environment variable "${key}" is not set`
            );
        }


        // -------------------------------------------------
        // Convert boolean
        // -------------------------------------------------

        const normalizedValue =
            value
                .trim()
                .toLowerCase();


        if (
            normalizedValue === 'true'
        ) {

            return true;
        }


        if (
            normalizedValue === 'false'
        ) {

            return false;
        }


        throw new Error(
            `❌ Environment variable "${key}" must be true or false. Received: "${value}"`
        );
    }


    // =====================================================
    // CHECK IF VARIABLE EXISTS
    // =====================================================

    static has(
        key: string
    ): boolean {

        const value =
            process.env[key];

        return (
            value !== undefined &&
            value.trim() !== ''
        );
    }


    // =====================================================
    // GET ALL CONFIG VALUES
    // =====================================================

    static getAll(): NodeJS.ProcessEnv {

        return {
            ...process.env
        };
    }


    // =====================================================
    // PRINT CONFIGURATION
    // =====================================================
    //
    // IMPORTANT:
    // Passwords/secrets are masked.
    //
    // =====================================================

    static print(
        keys: string[]
    ): void {

        console.log('');
        console.log(
            '============================================'
        );

        console.log(
            '           ⚙️ CONFIGURATION'
        );

        console.log(
            '============================================'
        );


        for (
            const key of keys
        ) {

            const value =
                process.env[key];


            if (
                value === undefined
            ) {

                console.log(
                    `${key}: NOT SET`
                );

                continue;
            }


            // -------------------------------------------------
            // Mask sensitive values
            // -------------------------------------------------

            const isSensitive =
                key
                    .toLowerCase()
                    .includes('password') ||
                key
                    .toLowerCase()
                    .includes('secret') ||
                key
                    .toLowerCase()
                    .includes('token') ||
                key
                    .toLowerCase()
                    .includes('key');


            if (isSensitive) {

                console.log(
                    `${key}: ********`
                );

            } else {

                console.log(
                    `${key}: ${value}`
                );
            }
        }


        console.log(
            '============================================'
        );
    }
}