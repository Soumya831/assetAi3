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
  selector: 'app-network',
  imports: [MaterialModule, NgApexchartsModule],
  templateUrl: './network.component.html',
  styleUrl: './network.component.scss',
})
export class NetworkComponent {
  storageData: StorageItem[] = [
    { label: 'VLAN/VNI', value: 2.7, total: 100, used: 27 },
    { label: 'Public IP addresses', value: 4.9, total: 100, used: 27 },
    { label: 'Shared Network IPs', value: 4.5, total: 100, used: 27 },
    { label: 'Management IP addresses', value: 2.2, total: 100, used: 27 },
  ];
}
