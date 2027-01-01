import { getGroups } from "../services/chatbot-service.js"
import { sock } from "../server.js"

export async function sendMessage(req, res){
        const groups = await req.body.groups
        const messageContent = await req.body.message

        groups.forEach(
            async group => {
                await sock.sendMessage(group, messageContent)
            }
        )
        
    res.status(200).send({message: "SENT!"})
}

export async function getAllGroups(req, res){
    const groups = await getGroups()

    res.status(200).send(groups)
}