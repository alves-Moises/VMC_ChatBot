import { getGroups } from "../services/chatbot-service.js"

export async function sendMessage(client, groups, message, category = "vendas"){
    
    return
}

export async function getAllGroups(req, res){
    const groups = await getGroups()

    res.status(200).send(groups)
}