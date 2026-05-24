import { AfterViewInit, ChangeDetectorRef, Component, effect, OnDestroy } from '@angular/core'
import { DatePipe } from '@angular/common'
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
  markerLayer!: L.LayerGroup
  geoJsonData: any
  placeList: PlaceRecordRes[] = []
  selectedPlace: PlaceRecordRes | null = null
  visitedPrefectures = new Set<string>()
  visitedCount = 0
  topPrefecture = "-"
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
    this.markerLayer = L.layerGroup().addTo(this.map)
    this.loadPrefectureGeoJson()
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
      if (!this.map || !this.markerLayer) return
      this.updateStats(records);
      this.updateMarkers(records);
      this.updatePrefectureStyle();
      this.placeList = records;
      this.cd.detectChanges();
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
   * 統計情報更新
   * @param places 
   */
  updateStats(places: PlaceRecordRes[]) {
    this.visitedPrefectures =
      this.statsService.getVisitedPrefectures(places)
    this.visitedCount =
      this.visitedPrefectures.size
    this.topPrefecture =
      this.statsService.getTopPrefecture(places)
  }

  /**
   * GeOJson読み込み&都道府県レイヤー作成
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

  /**
   * マーカー更新
   * @param places 
   * @returns 
   */
  updateMarkers(places: PlaceRecordRes[]) {
    if (!this.markerLayer) return
    this.markerLayer.clearLayers()
    places.forEach(p => {
      const marker = L.marker(
        [p.latitude, p.longitude],
        { icon: this.normalIcon }
      ).bindPopup(p.placename)
        ; (marker as any).place = p
      marker.on("click", (e) => {
        const place = (e.target as any).place
        this.selectPlace(place)
      })
      marker.addTo(this.markerLayer)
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

  /**
   * 地図のスタイル更新
   * @returns 
   */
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
    this.selectedPlace = place
    this.markerLayer.eachLayer((layer: any) => {
    const p = layer.place
    if (!p) return
    layer.setIcon(this.normalIcon)
    if (p.id === place.id) {
      layer.setIcon(this.selectedIcon)
      layer.openPopup()
      this.map.panTo(layer.getLatLng())
    }
  })
    this.cd.detectChanges()
  }

  /**
   * コンポーネントが破棄された際にマップも破棄する
   */
  ngOnDestroy(): void {
    this.map?.remove()
  }
}