import { db } from "../database/connection.js";

export const createMessage = async (message) => {
    const { name, content } = message 
    const query = `
        INSERT INTO messages (name, content) VALUES ("${name}", "${content}")
    `
    return await db.query(query)

}