import Store from "../../models/v2/store.js";
import Log from "../../models/v2/log.js";

class StoreController {
    constructor() {
        this.store = new Store();
        this.log = new Log();
    }

    async create(req, res) {
        try {
            const payload = req.body || {};
            const response = await this.store.create(payload);

            await this.log.create({
                level: "INFO",
                action: "CREATE",
                entity_type: "store",
                entity_id: response.id,
                description: "Store created",
                new_data: response
            });

            return res.status(201).json({
                success: true,
                statusCode: 201,
                message: "Store created successfully",
                data: response
            });
        }
        catch(err) { 
            await this.log.create({
                level: "ERROR",
                action: "CREATE",
                entity_type: "store",
                description: "Failed to create store",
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
            })
        }
    }
}

export default StoreController;