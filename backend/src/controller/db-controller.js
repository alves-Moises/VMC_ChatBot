import { createMessage, getAllMessages, putMessage } from "../models/message-model.js"

export async function getMessages(req, res){
    const data = await getAllMessages()
    res.code(200).send(data)
}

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

export async function updateMessage(req, res){
    const id = req.params.id 
    const { 
        name, 
        content
    } = req.body

    const response = await putMessage(
        id, 
        {
            name: name,
            content: content
        }
    )
    res.code(200).send(response)

}