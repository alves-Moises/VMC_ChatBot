import { sock } from "../server.js"

export const getGroups = async () => {

    console.log("getting groups...")
    const data = await sock.groupFetchAllParticipating()
    return data
}