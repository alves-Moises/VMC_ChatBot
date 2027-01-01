import mysql from "mysql2/promise"
import chalk from "chalk"

import { configDotenv } from "dotenv";

configDotenv()

export const db = await mysql.createConnection(
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DATABASE,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    }
)

console.log(chalk.greenBright("Conectado ao mysql!"))
const Host = `${db.host}/${db.port}`
db.on(
    "conection", 
    () => {
        console.log(`${yellow("Database conected on")} ${bgYellow(Host)}`)
    }
)