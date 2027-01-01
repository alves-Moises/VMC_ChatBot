import { 
    getAllGroups,
    sendMessage
} from "../controller/message-controler.js"

export function botRoutes(app){
    app.get('/', (req, res) => {
        return res.code(200).send({message: "/bot ok!"})
    })

    
    app.get("/get-groups", getAllGroups)
    app.post("/send", sendMessage)
}