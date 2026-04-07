import { Injectable } from '@angular/core'

export interface Place {

    id: number
    name: string
    prefecture: string
    latitude: number
    longitude: number
    visitDate?: string

}

@Injectable({
    providedIn: 'root'
})
export class PlaceStatsService {

    //--------------------------------
    // visited prefectures
    //--------------------------------
    getVisitedPrefectures(places: Place[]): Set<string> {

        const set = new Set<string>()

        places.forEach(p => {
            if (p.prefecture) {
                set.add(p.prefecture)
            }
        })

        return set
    }

    //--------------------------------
    // top prefecture
    //--------------------------------
    getTopPrefecture(places: Place[]): string {

        const count: any = {}

        places.forEach(p => {

            count[p.prefecture] =
                (count[p.prefecture] || 0) + 1

        })

        let max = 0
        let top = "-"

        for (const pref in count) {

            if (count[pref] > max) {
                max = count[pref]
                top = pref
            }

        }

        return top

    }

}