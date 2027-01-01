import Fastify from "fastify"
import cors from '@fastify/cors'

import { routes } from "./routes/routes.js"

export const buildApp = () => {
    const app = Fastify({logger: true})

    app.register(
        cors,
        {
            origin: "*",
            methods: "*"
        }
    )
    
    app.register(
        routes, 
        {
            prefix: "/"
        }
    )

    return app
}