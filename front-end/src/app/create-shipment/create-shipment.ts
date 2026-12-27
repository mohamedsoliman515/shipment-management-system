import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ShipmentService } from '../services/shipment-service';
import { CreateShipmentRequest } from '../models/shipment.model';
import { catchError, of } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-create-shipment',
  styleUrl: './create-shipment.css',
  templateUrl: './create-shipment.html',
})
export class CreateShipment {
  private shipmentService = inject(ShipmentService);
  private fb = inject(FormBuilder);
  isSubmitting = signal(false);

  shipmentForm = this.fb.group({
    origin: ['', [Validators.required, Validators.minLength(3)]],
    destination: ['', [Validators.required, Validators.minLength(3)]],
    estimatedDelivery: [''],
  });

  // methods
  createShipment() {
    if (this.shipmentForm.invalid || this.isSubmitting()) {
      this.shipmentForm.markAllAsTouched();
      return;
    }
    this.isSubmitting.set(true);
    const shipment: CreateShipmentRequest = this.shipmentForm.value as CreateShipmentRequest;

    this.shipmentService
      .createShipment(shipment)
      .pipe(
        catchError(() => {
          console.error('Error creating shipment:');
          this.isSubmitting.set(false);
          return of(null);
        }),
      )
      .subscribe(() => {
        this.shipmentForm.reset();
        this.isSubmitting.set(false);
      });
  }

  hasError(fieldName: string): boolean {
    const field = this.shipmentForm.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }
  getErrorMessage(fieldName: string): string {
    const field = this.shipmentForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'This field is required';
    }
    if (field?.hasError('minlength')) {
      return 'Please enter at least 3 characters';
    }
    return '';
  }
}
