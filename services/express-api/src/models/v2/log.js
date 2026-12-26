import pool from "../../config/database.js";
import { parseLogPayload } from "../../utils/parsePayload.js";

class Log {
    constructor() {
        this.db = pool;
    }

    async create(payload) {
        try {
            const allowedFields = [
                "user_id",
                "action",
                "entity_type",
                "entity_id",
                "description",
                "old_data",
                "new_data",
                "metadata",
                "ip_address",
                "user_agent"
            ];

            const { fields, values } = parseLogPayload(payload, allowedFields);

            const placeholders = values
                .map((_, index) => `$${index + 1}`)
                .join(", ");

            const query = `
                INSERT INTO audit_logs (${fields.join(", ")})
                VALUES (${placeholders})
                RETURNING *
            `;

            const result = await this.db.query(query, values);

            return result.rows[0];

        } catch (err) {
            console.error("[ERROR] log.create", err);
            throw err;
        }
    }

    async get(payload = {}) {
        try {
            const { fields, values } = parseLogPayload(payload);


            let query = `
                SELECT *
                FROM audit_logs
            `;

            if (fields.length > 0) {
                const conditions = fields
                    .map((field, index) => `${field} = $${index + 1}`)
                    .join(" AND ");

                query += ` WHERE ${conditions}`;
            }

            query += ` ORDER BY created_at DESC`;

            const result = await this.db.query(query, values);

            return result.rows;

        } 
        catch (err) {
            console.error("[ERROR] log.get", err);
            throw err;
        }
    }
}

export default Log;