export interface Player {
    type: string
    id: string
    score: number
    name: string
    isCoach: boolean
    teamId: number
    teamName: string
}

export interface ResponsePlayers {
    status: string
    response: {
        suggestions: Player[]
    }
}