import {connectToWhatsApp} from "./ClientStart.js"
import chalk from "chalk"
import { buildApp } from "./app.js"

const StartServer = async () => {
    console.log(chalk.yellow("Starting server.."))
    const app = buildApp()

    app.listen(
        {port: 9000},
        (err, addr) => {
            if(err){
                app.log.error(err)
                process.exit(1)
            }

            console.log(
                chalk.green(`Servidor rodando em: `), 
                chalk.yellow(addr)
            )
        }
    )

    
}

StartServer()

console.log(chalk.yellow("Connecting chatbot.."))
export const sock = await connectToWhatsApp()
