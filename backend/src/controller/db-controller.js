import { createMessage } from "../models/message-model.js"

export async function postMessage(req, res){
    const { 
        name, 
        content 
    } = req.body

    const response = await  createMessage(
        {
            name: name, 
            content: content
        }
    )
    await res.code(201).send(response)
}