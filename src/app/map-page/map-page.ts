import { AfterViewInit, Component } from '@angular/core'
import * as L from 'leaflet'
import { PlaceRecordService } from '../services/place-record.service'
import { HttpClient } from '@angular/common/http'

@Component({
  selector: 'app-map-page',
  imports: [],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css',
})
export class MapPage implements AfterViewInit {

  map!: L.Map
  geoLayer!: L.GeoJSON

  placeList: any[] = []

  visitedPrefectures = new Set<string>()
  markerMap = new Map<number, L.Marker>()

  normalIcon = L.icon({
    iconUrl: 'assets/marker.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
  })

  selectedIcon = L.icon({
    iconUrl: 'assets/marker-red.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
  })

  constructor(
    private http: HttpClient,
    private placeRecordService: PlaceRecordService
  ) { }

  ngAfterViewInit() {

    this.initMap()

    this.loadPlaces()

    setTimeout(() => {
      this.loadPrefectureGeoJson()
    }, 300)

  }

  //--------------------------------
  // MAP INITIALIZE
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

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',
      {
        maxZoom: 18,
        updateWhenZooming: false,
        keepBuffer: 4
      }
    ).addTo(this.map)
  }

  //--------------------------------
  // LOAD PLACES
  //--------------------------------
  loadPlaces() {

    this.placeRecordService
      .loadMonthlyRecords("2025-01", "2026-12")
      .subscribe((places: any) => {

        places.forEach((p: any) => {

          const marker = L.marker(
            [p.latitude, p.longitude],
            { icon: this.normalIcon }
          )
            .addTo(this.map)
            .bindPopup(p.name)

          this.markerMap.set(p.id, marker)

          if (p.prefecture) {
            this.visitedPrefectures.add(p.prefecture)
          }

        })

      })

  }

  //--------------------------------
  // LOAD GEOJSON
  //--------------------------------
  loadPrefectureGeoJson() {

    this.http.get('json/prefectures.geojson')
      .subscribe({
        next: (geo: any) => {

          console.log("GeoJSON loaded", geo)

          this.geoLayer = L.geoJSON(geo, {
            style: (feature: any) => this.getPrefectureStyle(feature),

            onEachFeature: (feature: any, layer: any) => {

              const pref = feature.properties.name

              //--------------------------------
              // CLICK
              //--------------------------------
              layer.on('click', () => {

                this.loadPrefecturePlaces(pref)

                const bounds = layer.getBounds()
                this.map.fitBounds(bounds)

              })

              //--------------------------------
              // HOVER
              //--------------------------------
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

        //--------------------------------
        // ERROR
        //--------------------------------
        error: (err) => {
          console.error("GeoJSON load error:", err)
        }

      })

  }

  //--------------------------------
  // PREF STYLE
  //--------------------------------
  getPrefectureStyle(feature: any) {

    const pref = feature.properties.name

    const visited = this.visitedPrefectures.has(pref)

    return {
      color: "#666",
      weight: 1,
      fillColor: visited ? "#FF7043" : "#FFCC80",
      fillOpacity: 1
    }

  }

  //--------------------------------
  // LOAD PREF PLACES
  //--------------------------------
  loadPrefecturePlaces(pref: string) {

    this.placeRecordService
      .loadMonthlyRecordsByPrefecture("2025-01", "2026-12", pref)
      .subscribe((res: any) => {

        this.placeList = res

      })

  }

  //--------------------------------
  // SELECT PLACE
  //--------------------------------
  selectPlace(place: any) {

    const marker = this.markerMap.get(place.id)

    if (!marker) return

    marker.setIcon(this.selectedIcon)

    marker.openPopup()

    this.map.panTo(marker.getLatLng())

  }

}