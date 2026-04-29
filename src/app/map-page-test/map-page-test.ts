import { Component, AfterViewInit } from '@angular/core'
import * as L from 'leaflet'

@Component({
  selector: 'app-map-page-test',
  templateUrl: './map-page-test.html',
  styleUrl: './map-page-test.css',
})
export class MapPageTest implements AfterViewInit {

  map!: L.Map

  ngAfterViewInit(): void {
    // 地図の作成（タイルなし）
    this.map = L.map('map').setView([36.2048, 138.2529], 5);

    // -----------------------------
    // GeoJSONレイヤーのみで地図を描画
    // -----------------------------
    fetch('json/prefectures.geojson')
      .then(res => res.json())
      .then(data => {
        L.geoJSON(data, {
          style: {
            color: "#666",
            weight: 1,
            fillColor: "#FFCC80",
            fillOpacity: 1
          },
          onEachFeature: (feature, layer) => {
            // クリックでズーム
            layer.on('click', () => {
              const bounds = (layer as L.Polygon).getBounds()
              this.map.fitBounds(bounds)
            })
          }
        }).addTo(this.map);
      });
  }
}