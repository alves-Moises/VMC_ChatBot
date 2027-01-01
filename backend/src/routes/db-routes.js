import { 
    getMessages, 
    postMessage,
    updateMessage
} from "../controller/db-controller.js"

export async function dbRoutes (app) {
    app.post("/message", postMessage)
}