import Fastify from "fastify"
import cors from "@fastify/cors"

import { defaultRoutes } from "./routes/routes.js"

export function buildApp(){
    const app = Fastify({logger: true})

    app.register(
        cors,
        {
            origin: "*",
            methods: "*"
        }
    )

    app.register(
        defaultRoutes,
        {
            prefix: "/"
        }
    )

    return app
}