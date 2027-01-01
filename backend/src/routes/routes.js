import { botRoutes } from "./bot-routes.js"
import { dbRoutes } from "./db-routes.js"

export async function defaultRoutes(app){
    app.get(
        "/",
        (req, res) => {
            res
                .code(200)
                .send(
                    {message: "Default route OK!"}
                )
        }
    )
    //TODO: FIX IT!
    app.register(
        botRoutes,
        {
            prefix: "/bot"
        }
    )

    app.register(
        dbRoutes,
        {
            prefix: "/db"
        }
    )
}