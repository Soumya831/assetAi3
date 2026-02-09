import { Component } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { ComputeComponent } from 'src/app/components/dashboard1/compute/compute.component';
import { InfrastructureComponent } from 'src/app/components/dashboard1/infrastructure/infrastructure.component';
import { NetworkComponent } from "src/app/components/dashboard1/network/network.component";
import { StorageComponent } from 'src/app/components/dashboard1/storage/storage.component';
import { AlertsComponent } from "src/app/components/dashboard1/alerts/alerts.component";
import { EventsComponent } from "src/app/components/dashboard1/events/events.component";

@Component({
  selector: 'app-dashboard2',
  standalone: true,
  imports: [
    TablerIconsModule,
    InfrastructureComponent,
    StorageComponent,
    ComputeComponent,
    NetworkComponent,
    AlertsComponent,
    EventsComponent
],
  templateUrl: './dashboard2.component.html',
})
export class AppDashboard2Component {
  constructor() {}
}
