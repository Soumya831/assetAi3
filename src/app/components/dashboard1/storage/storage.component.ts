import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { NgApexchartsModule } from 'ng-apexcharts';

interface StorageItem {
  label: string;
  value: number;
  total: number;
  used: number
}

@Component({
  selector: 'app-storage',
  imports: [MaterialModule, NgApexchartsModule],
  templateUrl: './storage.component.html',
  styleUrl: './storage.component.scss',
})
export class StorageComponent {
  storageData: StorageItem[] = [
    { label: 'Primary Storage Used', value: 7,  total: 100, used: 27 },
    { label: 'Primary Storage Allocated', value: 19,  total: 100, used: 27 },
    { label: 'Secondary Storage', value: 25,  total: 100, used: 27 },
    { label: 'Backup Storage', value: 52,  total: 100, used: 27 },
  ];
}
