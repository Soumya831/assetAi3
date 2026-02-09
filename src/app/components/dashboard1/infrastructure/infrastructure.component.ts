import { Component, ViewChild } from '@angular/core';
import { MaterialModule } from '../../../material.module';

import {
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexLegend,
  ApexStroke,
  ApexTooltip,
  ApexAxisChartSeries,
  ApexPlotOptions,
  NgApexchartsModule,
} from 'ng-apexcharts';

export interface yourperformanceChart {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  legend: ApexLegend;
}

interface performanceLists {
  id: number;
  color: string;
  icon: string;
  title: string;
  subtext: string;
}

@Component({
  selector: 'app-infrastructure',
  imports: [MaterialModule, NgApexchartsModule],
  templateUrl: './infrastructure.component.html',
  styleUrl: './infrastructure.component.scss',
})
export class InfrastructureComponent {
  @ViewChild('chart') chart: ChartComponent = Object.create(null);
  public yourperformanceChart!: Partial<yourperformanceChart> | any;

  constructor() {
    
  }

  performanceLists: performanceLists[] = [
    {
      id: 1,
      color: 'primary',
      icon: 'solar:shop-2-linear',
      title: '64 new orders',
      subtext: 'Processing',
    },
    {
      id: 2,
      color: 'error',
      icon: 'solar:filters-outline',
      title: '4 orders',
      subtext: 'On hold',
    },
    {
      id: 3,
      color: 'secondary',
      icon: 'solar:pills-3-linear',
      title: '12 orders',
      subtext: 'Delivered',
    },
  ];
}
