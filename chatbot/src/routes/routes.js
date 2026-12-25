import {
    getAllGroups,
    sendMessage
} from "../controller/MessageController.js"
export const routes = (app) => {
    app.get("/", (req, res) => {
        return res.code(200).send({message: "/ defauld ok!"})
    })
}