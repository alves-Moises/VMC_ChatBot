import chalk from "chalk"
import { configDotenv } from "dotenv"

import { buildApp } from "./app.js";

configDotenv()

const StartServer = async () => {
    console.log(
        chalk.blue("Starting server...")
    )

    const app = buildApp()
    app.listen(
        {
            port: process.env.PORT
        },
        (err, addr) => {
            if(err){
                app.log.error("err")
                process.exit(1)
            }

            console.log(
                "Back running on", 
                chalk.yellow(addr)
            )
        }
    )
}

StartServer()