import { Component, signal } from '@angular/core';
import { ShipmentGrid } from './shipment-grid/shipment-grid';
@Component({
  imports: [ShipmentGrid],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shipment-front-end');
}
