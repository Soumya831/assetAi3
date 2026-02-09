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

  constructor() {}

  performanceLists: performanceLists[] = [
  {
    id: 1,
    color: 'success', // Pods usually running
    icon: 'solar:widget-5-linear',
    title: 'Pods',
    subtext: 'Processing',
  },
  {
    id: 2,
    color: 'primary', // Hosts active infra
    icon: 'solar:monitor-linear',
    title: 'Hosts',
    subtext: 'Running',
  },
  {
    id: 3,
    color: 'secondary', // Storage usually neutral info
    icon: 'solar:database-outline',
    title: 'Primary Storage',
    subtext: 'Available',
  },
  {
    id: 4,
    color: 'primary', // Networking infra active
    icon: 'solar:share-linear',
    title: 'Virtual Routers',
    subtext: 'Active',
  },
  {
    id: 5,
    color: 'success', // Cluster healthy
    icon: 'solar:server-linear',
    title: 'Clusters',
    subtext: 'Healthy',
  },
  {
    id: 6,
    color: 'error', // Alert state = critical
    icon: 'solar:danger-triangle-linear',
    title: 'Hosts in alert state',
    subtext: 'Critical',
  },
  {
    id: 7,
    color: 'primary', // System VMs core infra
    icon: 'solar:bolt-linear',
    title: 'System VMs',
    subtext: 'Running',
  },
  {
    id: 8,
    color: 'warning', // Instances may need attention
    icon: 'solar:filters-outline',
    title: 'Instances',
    subtext: 'Pending',
  },
];

}
