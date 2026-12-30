import { botRoutes } from "./bot-routes.js"

export const routes = (app) => {
    app.get("/", (req, res) => {
        return res.code(200).send({message: "/ defauld ok!"})
    })
    app.register(
        botRoutes, 
        {
            prefix: "/bot"
        }
    )
}