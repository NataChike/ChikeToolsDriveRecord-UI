import { AfterViewInit, Component } from '@angular/core';
import * as L from 'leaflet'
import { PlaceRecordService } from '../services/place-record.service';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-map-page',
  imports: [],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css',
})
export class MapPage implements AfterViewInit {
  map: any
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
  initMap() {
    // 日本だけ表示
    const japanBounds = L.latLngBounds(
      [24.0, 122.0],  // 南西
      [46.0, 146.0]   // 北東
    )
    this.map = L.map('map', {
      maxBounds: japanBounds,
      maxBoundsViscosity: 1.0,
      minZoom: 5
    }).setView([36.2048, 138.2529], 5)

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 18 }
    ).addTo(this.map)
    // 前面レイヤー作成
    this.map.createPane('prefecturePane')
    this.map.getPane('prefecturePane')!.style.zIndex = '400'

  }
  loadPlaces() {

    this.placeRecordService.loadMonthlyRecords("2025-01", "2026-12")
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

  loadPrefectureGeoJson() {

    this.http.get('assets/japan.geojson')
      .subscribe((geo: any) => {

        L.geoJSON(geo, {

          style: (feature) => ({
            weight: 2,
            color: "#666",
            fillColor: "#FFCC80",
            fillOpacity: 0.9
          }),

          onEachFeature: (feature, layer) => {

            layer.on('click', () => {

              const pref = feature.properties.nam_ja
              this.loadPrefecturePlaces(pref)

            })

          }

        }).addTo(this.map)

      })

  }

  loadPrefecturePlaces(pref: string) {

    this.placeRecordService
      .loadMonthlyRecordsByPrefecture("2025-01", "2026-12", pref)
      .subscribe((res: any) => {

        this.placeList = res

      })

  }

  selectPlace(place: any) {

    const marker = this.markerMap.get(place.id)

    if (marker) {
      marker.setIcon(this.selectedIcon)
      marker.openPopup()
    }

  }
}
