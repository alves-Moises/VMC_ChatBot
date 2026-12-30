import makeWASocket, { DisconnectReason, useMultiFileAuthState } from '@whiskeysockets/baileys'
// import { Boom } from '@hapi/boom'
import qrcode from 'qrcode-terminal'
import chalk from 'chalk'

export async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('auth')

    const sock = makeWASocket({
        auth: state
    })

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update
        if (qr) {
            qrcode.generate(qr, { small: true })
        }
        if (connection === 'close') {

            const shouldReconnect =
                (lastDisconnect?.error)
                ?.output
                ?.statusCode !== DisconnectReason.loggedOut
                
            console.log(
                chalk.red(
                    'connection closed due to', 
                    lastDisconnect?.error, 
                    ', reconnecting:',
                    shouldReconnect
                )
            )
            
            if (shouldReconnect) {
                connectToWhatsApp()
            }
        } else if (connection === 'open') {
            console.log(chalk.green('opened connection'))
        }
    })

    sock.ev.on('messages.upsert', async (event) => {
        if (event.type !== 'notify') return
        for (const m of event.messages) {
            if (m.key.fromMe) continue
            console.log(JSON.stringify(m, undefined, 2))

            console.log('replying to', m.key.remoteJid)
            await sock.sendMessage(m.key.remoteJid, { text: 'Hello from Baileys!' })
        }
    })

    // Save credentials whenever they are updated
    sock.ev.on('creds.update', saveCreds)

    return sock
}


