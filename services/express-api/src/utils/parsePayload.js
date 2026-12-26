export function parsePayload(payload, allowedFields) {
    if (!payload || Object.keys(payload).length === 0) {
        throw new Error("Payload is required!");
    }

    const fields = Object.keys(payload);
    const values = Object.values(payload);

    for (const field of fields) {
        if (!allowedFields.includes(field)) {
            throw new Error(`Invalid field: ${field}`);
        }
    }

    return {
        fields,
        values
    }
}

export function parseLogPayload(payload, allowedFields) {
    if (!payload || Object.keys(payload).length === 0) {
        throw new Error("Log payload is required!");
    }

    const fields = Object.keys(payload);
    const values = Object.values(payload);

    return {
        fields,
        values
    }
}