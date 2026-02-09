import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { NgApexchartsModule } from 'ng-apexcharts';

interface StorageItem {
  label: string;
  value: number;
  total: number;
  used: number;
}

@Component({
  selector: 'app-compute',
  imports: [MaterialModule, NgApexchartsModule],
  templateUrl: './compute.component.html',
  styleUrl: './compute.component.scss',
})
export class ComputeComponent {
  storageData: StorageItem[] = [
    { label: 'Memory', value: 27, total: 100, used: 27 },
    { label: 'CPU', value: 49, total: 100, used: 49 },
    { label: 'CPU cores', value: 45, total: 100, used: 45 },
    { label: 'GPU', value: 22, total: 100, used: 22 },
  ];
}
