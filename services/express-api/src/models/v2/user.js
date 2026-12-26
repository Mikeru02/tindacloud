import pool from "../../config/database.js";
import { parsePayload } from "../../utils/parsePayload.js";
import { hashPassword, verifyPassword } from "../../utils/hash.js";

class User {
    constructor() {
        this.db = pool;
        this.allowedFields = [
            "uuid", "username", "last_name", "given_name", "email", "phone",
            "status"
        ];
        this.writableFields = [
            ...this.allowedFields,
            "password"
        ]
    }

    async create(payload) {
        try {
            const data = { ...payload };

            if (data.password) {
                data.password = await hashPassword(data.password);
            }

            const { fields, values } = parsePayload(data, this.writableFields    );

            const placeholders = values
                .map((_, index) => `$${index + 1}`)
                .join(", ");

            const query = `
                INSERT INTO users (${fields.join(", ")})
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

    async verify(identifier, password) {
        try {
            const query = `
                SELECT *
                FROM users
                WHERE username = $1
                   OR uuid::text = $1
                   OR email = $1
                LIMIT 1
            `;

            const result = await this.db.query(
                query,
                [identifier]
            );

            const user = result.rows[0];

            if (!user) {
                return null;
            }

            const valid = await verifyPassword(
                password,
                user.password
            );

            if (!valid) {
                return null;
            }

            delete user.password;

            return user;
        }
        catch (err) {
            throw err;
        }
    }

    async get(payload) {
        try {
            const fields = payload?.fields?.length
                ? payload.fields
                : ["*"];

            const filters = payload?.filters || {};

            if (fields.includes("*")) {
                if (fields.length > 1) {
                    throw new Error(
                        "Cannot combine '*' with other fields"
                    );
                }
            } else {
                for (const field of fields) {
                    if (!this.allowedFields.includes(field)) {
                        throw new Error(`Invalid field: ${field}`);
                    }
                }
            }

            const values = [];
            const conditions = [];

            for (const [field, value] of Object.entries(filters)) {
                if (!this.allowedFields.includes(field)) {
                    throw new Error(`Invalid filter field: ${field}`);
                }

                values.push(value);
                conditions.push(`${field} = $${values.length}`);
            }

            const where = conditions.length
                ? `WHERE ${conditions.join(" AND ")}`
                : "";

            const query = `
                SELECT ${fields.join(", ")}
                FROM users
                ${where}
            `;

            const result = await this.db.query(query, values);

            return result.rows;
        }
        catch (err) {
            throw err;
        }
    }

    async update() {

    }

    async delete() {

    }
}

export default User;