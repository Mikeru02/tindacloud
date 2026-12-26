import jwt from "jsonwebtoken";
import User from "../../models/v2/user.js";
import Log from "../../models/v2/log.js";

class UserController {
    constructor() {
        this.user = new User();
        this.log = new Log();
    }

    async create(req, res) {
        try {
            const payload = req.body || {};
            const response = await this.user.create(payload);

            await this.log.create({
                level: "INFO",
                action: "CREATE",
                entity_type: "users",
                entity_id: response.id,
                description: "User created",
                new_data: response
            });

            return res.status(201).json({
                success: true,
                statusCode: 201,
                message: "User created successfully",
                data: response
            });
        }
        catch(err) {
            await this.log.create({
                level: "ERROR",
                action: "CREATE",
                entity_type: "users",
                description: "Failed to create user",
                metadata: {
                    error: err.message
                },
                ip_address: req.ip,
                user_agent: req.get("user-agent")
            });

            return res.status(500).json({
                success: false,
                statusCode: 500,
                message: err.message
            });
        }
    }

    async verify(req, res) {
        try {
            const { identifier, password } = req.body || {};
            console.log(`DEBUG: Identifier ${identifier} Password ${password}`)
            const response = await this.user.verify(identifier, password);

            if (!response) {
                await this.log.create({
                    level: "WARN",
                    action: "VERIFY",
                    entity_type: "users",
                    description: "Invalid user credentials",
                    metadata: {
                        identifier
                    },
                    ip_address: req.ip,
                    user_agent: req.get("user-agent")
                });

                return res.status(401).json({
                    success: false,
                    statusCode: 401,
                    message: "Invalid credentials"
                });
            }

            await this.log.create({
                level: "INFO",
                action: "VERIFY",
                entity_type: "users",
                entity_id: response.id,
                description: "User verified",
                new_data: response
            });

            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: "User verified successfully",
                data: {
                    ...response,
                    token: jwt.sign({
                        "uuid": response.uuid,
                    }, process.env.API_SECRET_KEY, {
                        expiresIn: "1d"
                    })
                }
            })
        }
        catch(err) {
            await this.log.create({
                level: "ERROR",
                action: "VERIFY",
                entity_type: "users",
                description: "Failed to verify user",
                metadata: {
                    error: err.message
                },
                ip_address: req.ip,
                user_agent: req.get("user-agent")
            });

            return res.status(500).json({
                success: false,
                statusCode: 500,
                message: err.message
            });
        }
    }
}

export default UserController;