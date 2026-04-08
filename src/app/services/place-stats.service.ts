import { Injectable } from '@angular/core'
import { PlaceRecordRes } from '../models/place-record/place-record-res.model'

@Injectable({
    providedIn: 'root'
})
export class PlaceStatsService {

    //--------------------------------
    // visited prefectures
    //--------------------------------
    getVisitedPrefectures(places: PlaceRecordRes[]): Set<string> {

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
    getTopPrefecture(places: PlaceRecordRes[]): string {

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