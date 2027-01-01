import { db } from "../database/connection.js";

export const createMessage = async (message) => {
    const { name, content } = message 
    const query = `
        INSERT INTO messages (name, content) VALUES ("${name}", "${content}")
    `
    return await db.query(query)

}

export const getAllMessages = async () => {
    const query = `
        SELECT * FROM messages;
    `
    const [ data ] = await db.query(query)
    return data
}

export const putMessage = async (id, data) => {
    const {
        name, 
        content
    } = data

    const query =
        "UPDATE `messages` " +
        "SET `name` = ?, `content` = ?" +
        "WHERE id = ?"
    

    return await db.query(query, [name, content, id])
}