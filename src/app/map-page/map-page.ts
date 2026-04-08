import { AfterViewInit, Component } from '@angular/core'
import { DatePipe } from '@angular/common'
import { ChangeDetectorRef } from '@angular/core'
import * as L from 'leaflet'
import { HttpClient } from '@angular/common/http'

import { PlaceRecordService } from '../services/place-record.service'
import { PlaceStatsService } from '../services/place-stats.service'
import { PlaceRecordRes } from '../models/place-record/place-record-res.model'

@Component({
  selector: 'app-map-page',
  imports: [DatePipe],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css',
})
export class MapPage implements AfterViewInit {

  map!: L.Map
  geoLayer!: L.GeoJSON

  placeList: PlaceRecordRes[] = []

  selectedPlace: PlaceRecordRes | null = null

  visitedPrefectures = new Set<string>()

  visitedCount = 0
  topPrefecture = "-"

  markerMap = new Map<number, L.Marker>()

  //--------------------------------
  // ICON
  //--------------------------------

  normalIcon = L.icon({
    iconUrl: 'images/map-marker/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
  })

  selectedIcon = L.icon({
    iconUrl: 'images/map-marker/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
  })

  //--------------------------------
  // CONSTRUCTOR
  //--------------------------------

  constructor(
    private http: HttpClient,
    private placeRecordService: PlaceRecordService,
    private statsService: PlaceStatsService,
    private cd: ChangeDetectorRef
  ) { }

  //--------------------------------
  // INIT
  //--------------------------------

  ngAfterViewInit() {

    this.initMap()
    this.loadPlaces()

    setTimeout(() => {
      this.loadPrefectureGeoJson()
    }, 200)

  }

  //--------------------------------
  // MAP INIT
  //--------------------------------

  initMap() {

    const japanBounds = L.latLngBounds(
      [24.0, 122.0],
      [46.0, 146.0]
    )

    this.map = L.map('map', {
      maxBounds: japanBounds,
      maxBoundsViscosity: 1.0,
      minZoom: 5
    }).setView([36.2048, 138.2529], 5)

  }

  //--------------------------------
  // LOAD PLACES
  //--------------------------------

  loadPlaces() {

    this.placeRecordService
      .loadMonthlyRecords("2025-01", "2026-12")
      .subscribe((places: PlaceRecordRes[]) => {

        this.placeList = places

        //--------------------------------
        // markers
        //--------------------------------

        places.forEach(p => {

          const marker = L.marker(
            [p.latitude, p.longitude],
            { icon: this.normalIcon }
          )
            .addTo(this.map)
            .bindPopup(p.name)

          marker.on("click", () => {
            this.selectPlace(p)
          })

          this.markerMap.set(p.id, marker)

        })

        //--------------------------------
        // stats
        //--------------------------------

        this.visitedPrefectures =
          this.statsService.getVisitedPrefectures(places)

        this.visitedCount =
          this.visitedPrefectures.size

        this.topPrefecture =
          this.statsService.getTopPrefecture(places)
        this.cd.detectChanges()
      })

  }

  //--------------------------------
  // GEOJSON
  //--------------------------------

  loadPrefectureGeoJson() {

    this.http.get('json/prefectures.geojson')
      .subscribe({

        next: (geo: any) => {

          this.geoLayer = L.geoJSON(geo, {

            style: (feature: any) =>
              this.getPrefectureStyle(feature),

            onEachFeature: (feature: any, layer: any) => {

              const pref = feature.properties.name

              layer.on('click', () => {

                this.loadPrefecturePlaces(pref)

                const bounds = layer.getBounds()
                this.map.fitBounds(bounds)

              })

              layer.on('mouseover', () => {

                layer.setStyle({
                  weight: 3,
                  color: "#000"
                })

              })

              layer.on('mouseout', () => {

                this.geoLayer.resetStyle(layer)

              })

            }

          }).addTo(this.map)

        },

        error: (err) => {
          console.error("GeoJSON load error:", err)
        }

      })

  }

  //--------------------------------
  // STYLE
  //--------------------------------

  getPrefectureStyle(feature: any) {

    const pref = feature.properties.name

    const visited =
      this.visitedPrefectures.has(pref)

    return {

      color: "#666",
      weight: 1,

      fillColor: visited
        ? "#FF7043"
        : "#FFCC80",

      fillOpacity: 1

    }

  }

  //--------------------------------
  // PREF PLACES
  //--------------------------------

  loadPrefecturePlaces(pref: string) {

    this.placeRecordService
      .loadMonthlyRecordsByPrefecture(
        "2025-01",
        "2026-12",
        pref
      )
      .subscribe((res: PlaceRecordRes[]) => {

        this.placeList = res

      })

  }

  //--------------------------------
  // SELECT PLACE
  //--------------------------------

  selectPlace(place: PlaceRecordRes) {

    this.selectedPlace = place

    const marker =
      this.markerMap.get(place.id)

    if (!marker) return

    marker.setIcon(this.selectedIcon)

    marker.openPopup()

    this.map.panTo(marker.getLatLng())
    this.cd.detectChanges()
  }

}