import { AfterViewInit, Component, effect, OnDestroy } from '@angular/core'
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
export class MapPage implements OnDestroy, AfterViewInit {
  map!: L.Map
  geoLayer!: L.GeoJSON
  previousMarker: L.Marker | null = null
  geoJsonData: any
  placeList: PlaceRecordRes[] = []
  selectedPlace: PlaceRecordRes | null = null
  visitedPrefectures = new Set<string>()
  visitedCount = 0
  topPrefecture = "-"
  markerMap = new Map<number, L.Marker>()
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

  ngAfterViewInit(): void {
    this.initMap()
    this.loadPrefectureGeoJson()
    this.createPrefectureLayer()
  }

  constructor(
    private http: HttpClient,
    private placeRecordService: PlaceRecordService,
    private statsService: PlaceStatsService,
    private cd: ChangeDetectorRef
  ) {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.placeRecordService.records();
      if (records.length === 0) return;

      this.loadPlaces(records)
      this.updateMarkers(records)
      this.updatePrefectureStyle()
    });
  }

  /**
   * マップの初期化
   */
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

  /**
   * 訪問場所をロードしてマーカーをマップにセット
   */
  loadPlaces(places: PlaceRecordRes[]) {
    this.markerMap.forEach(m => m.remove())
    this.markerMap.clear()
    this.placeList = places
    places.forEach(p => {
      const marker = L.marker(
        [p.latitude, p.longitude],
        { icon: this.normalIcon }
      )
        .addTo(this.map)
        // .bindPopup(p.name)
        ; (marker as any).place = p
      marker.on("click", (e) => {
        const place = (e.target as any).place
        this.selectPlace(place)
      })
      this.markerMap.set(p.id, marker)
    })
    this.visitedPrefectures =
      this.statsService.getVisitedPrefectures(places)
    this.visitedCount =
      this.visitedPrefectures.size
    this.topPrefecture =
      this.statsService.getTopPrefecture(places)
    this.cd.detectChanges()
  }

  /**
   * GeOJsonを読み込みマップに反映
   */
  loadPrefectureGeoJson() {
    this.http.get('json/prefectures.geojson')
      .subscribe({
        next: (geo: any) => {
          this.geoJsonData = geo
          this.createPrefectureLayer()
        },
        error: (err) => {
          console.error("GeoJSON load error:", err)
        }
      })

  }

  updateMarkers(places: PlaceRecordRes[]) {

    // 既存マーカー削除
    this.markerMap.forEach(marker => marker.remove())
    this.markerMap.clear()

    // 新しいマーカー作成
    places.forEach(p => {

      const marker = L.marker(
        [p.latitude, p.longitude],
        { icon: this.normalIcon }
      )
        .addTo(this.map)
        // .bindPopup(p.name)

      marker.on("click", () => {
        this.selectPlace(p)
      })

      this.markerMap.set(p.id, marker)

    })

  }
  /**
   * 都道府県レイヤーを作成
   * @returns 
   */
  createPrefectureLayer() {
    if (!this.geoJsonData) return
    if (this.geoLayer) {
      this.map.removeLayer(this.geoLayer)
    }
    this.geoLayer = L.geoJSON(this.geoJsonData, {
      style: (feature: any) =>
        this.getPrefectureStyle(feature),
      onEachFeature: (_: any, layer: any) => {
        layer.on('click', () => {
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
  }

  /**
   * 地図のスタイル設定
   * @param feature 
   * @returns 
   */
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

  updatePrefectureStyle() {

    if (!this.geoLayer) return

    this.geoLayer.setStyle((feature: any) =>
      this.getPrefectureStyle(feature)
    )

  }
  /**
   * マーカーが選択されたときの処理
   * @param place 
   * @returns 
   */
  selectPlace(place: PlaceRecordRes) {
    const marker =
      this.markerMap.get(place.id)
    if (!marker) return
    if (this.previousMarker) {
      this.previousMarker.setIcon(this.normalIcon)
    }
    marker.setIcon(this.selectedIcon)
    marker.openPopup()
    this.map.panTo(marker.getLatLng())
    this.previousMarker = marker
    this.selectedPlace = place
  }

  /**
   * コンポーネントが破棄された際にマップも破棄する
   */
  ngOnDestroy(): void {
    this.map?.remove()
  }
}