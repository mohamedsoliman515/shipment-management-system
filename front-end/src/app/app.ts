import { Component, signal } from '@angular/core';
import { ShipmentGrid } from './shipment-grid/shipment-grid';
import { CreateShipment } from './create-shipment/create-shipment';
@Component({
  imports: [ShipmentGrid, CreateShipment],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shipment-front-end');
}
