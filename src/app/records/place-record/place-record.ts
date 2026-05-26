import { Component, AfterViewInit, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';
import * as L from 'leaflet';
import { PlaceRecordService } from '../../services/place-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-place-record',
  standalone: true,
    imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './place-record.html',
    styleUrls: [
    './place-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class PlaceRecord implements AfterViewInit {

  private placeRecordService = inject(PlaceRecordService);
  private readonly dialogRef = inject(MatDialogRef<PlaceRecord>);
  submitted: boolean = false;

  placeForm = new FormGroup({
    placename: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required)
  });

  miniMap!: L.Map;
  marker!: L.Marker;

  ngAfterViewInit() {
    this.initMiniMap();

    this.placeForm.get('address')?.valueChanges
      .pipe(debounceTime(800))
      .subscribe(address => {

        if (!address) return;

        this.placeRecordService
          .geocodeAddress(address)
          .subscribe((res: any[]) => {

            if (!res.length) return;

            const lat = Number(res[0].lat);
            const lon = Number(res[0].lon);

            this.updateMiniMap(lat, lon);
          });

      });
  }

  initMiniMap() {

    this.miniMap = L.map('miniMap').setView([35.681236, 139.767125], 13);

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 18 }
    ).addTo(this.miniMap);

    // ⭐ 地図クリックイベント
    this.miniMap.on("click", (e: L.LeafletMouseEvent) => {

      const lat = e.latlng.lat;
      const lon = e.latlng.lng;

      this.updateMiniMap(lat, lon);

      // 住所取得
      this.placeRecordService
        .reverseGeocode(lat, lon)
        .subscribe(address => {

          this.placeForm.patchValue({
            address: address
          });

        });

    });

  }

  updateMiniMap(lat: number, lon: number) {

    this.miniMap.setView([lat, lon], 15);

    if (this.marker) {
      this.marker.remove();
    }

    this.marker = L.marker([lat, lon])
      .addTo(this.miniMap);

  }

  // 今日ボタン
  setToday() {

    const today = new Date();

    const value = today
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .replace(' ', 'T')
      .slice(0, 10);

    this.placeForm.patchValue({
      date: value
    });

  }

  // 登録ボタン
  onSubmit() {
    this.submitted = true;
    if (this.placeForm.invalid) {
      return;
    }
    if (this.placeForm.invalid) return;

    const { placename, address, date } = this.placeForm.value;

    this.placeRecordService
      .createPlaceRecordFromAddress(
        placename!,
        address!,
        date!
      )
      .subscribe({
        next: () => {
          alert('登録が完了しました');
          this.placeForm.reset();
          this.dialogRef.close(true);
        },
        error: (err) => {
          console.error("登録失敗", err);
        }
      });

  }
  //閉じるボタンが実行されたとき
  close() {
    this.dialogRef.close();
  }
}