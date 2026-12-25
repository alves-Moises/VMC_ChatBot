import Fastify from "fastify"
import { routes } from "./routes/routes.js"

export const buildApp = () =>{
    const app = Fastify({logger: true})
    app.register(
        routes, 
        {
            prefix: "/bot"
        }
    )

    return app
}