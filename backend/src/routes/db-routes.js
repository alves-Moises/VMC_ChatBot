import { 
    getMessages, 
    postMessage,
    updateMessage
} from "../controller/db-controller.js"

export async function dbRoutes (app) {
    app.get("/messages", getMessages)
    app.post("/message", postMessage)
    app.put("/message/:id", updateMessage)
}
