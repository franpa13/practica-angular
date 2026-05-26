export interface Session {
    id: number
    session_name: string
    date: string
}


export interface Carrera {
    race_id: number
    name: string
    country: string
    status: string
    season: string
    track: string
    latitude: string
    longitude: string
    start_date: string
    end_date: string
    sessions: Session[]
}

export interface ResponseCarrers {
    meta: {
        title: string
        description: string
        fields: {
            race_id: string
            name: string
            country: string
            status: string
            season: string
            start_date: string
            end_date: string
            track: string
            session_array: {
                id: string
                session_name: string
                date: string
            }

        }

    }
    results: Carrera[]

}
