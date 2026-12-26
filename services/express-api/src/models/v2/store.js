import pool from "../../config/database.js";
import { parsePayload } from "../../utils/parsePayload.js";

class Store {
    constructor() {
        this.db = pool;
        this.allowedFields = [
            "uuid", "name", "type", "status"
        ];
        this.writableFields = [
            "name", "type", "status"
        ]
    }

    async create(payload) {
        try {
            const data = { ...payload };

            const { fields, values } = parsePayload(data, this.writableFields);

            const placeholders = values
                .map((_, index) => `$${index + 1}`)
                .join(", ");
            
            const query = `
                INSERT INTO stores (${fields.join(", ")})
                VALUES (${placeholders})
                RETURNING *
            `;

            const result = await this.db.query(query, values);

            return result.rows[0];
        }
        catch (err) {
            throw err;
        }
    }
}

export default Store;