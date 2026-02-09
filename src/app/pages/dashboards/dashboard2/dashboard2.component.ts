import { Component } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppRevenueProductComponent } from 'src/app/components/dashboard1/revenue-product/revenue-product.component';
import { AppAnnualProfitComponent } from 'src/app/components/dashboard2/annual-profit/annual-profit.component';
import { CurrentMonthComponent } from 'src/app/components/dashboard2/current-month/current-month.component';
import { LastMonthComponent } from 'src/app/components/dashboard2/last-month/last-month.component';
import { MonthEndComponent } from 'src/app/components/dashboard2/month-end/month-end.component';
import { AppRevenueForecastComponent } from 'src/app/components/dashboard2/revenue-forecast/revenue-forecast.component';
import { AppSalesLocationsComponent } from 'src/app/components/dashboard2/sales-locations/sales-locations.component';
import { AppSubscriptionsComponent } from 'src/app/components/dashboard2/subscriptions/subscriptions.component';
import { AppYourPerformanceComponent } from "src/app/components/dashboard1/your-performance/your-performance.component";
import { InfrastructureComponent } from "src/app/components/dashboard1/infrastructure/infrastructure.component";
import { StorageComponent } from "src/app/components/dashboard1/storage/storage.component";
import { ComputeComponent } from "src/app/components/dashboard1/compute/compute.component";

@Component({
  selector: 'app-dashboard2',
  standalone: true,
  imports: [
    TablerIconsModule,
    AppSubscriptionsComponent,
    AppRevenueForecastComponent,
    AppRevenueProductComponent,
    AppAnnualProfitComponent,
    AppSalesLocationsComponent,
    LastMonthComponent,
    CurrentMonthComponent,
    MonthEndComponent,
    AppYourPerformanceComponent,
    InfrastructureComponent,
    StorageComponent,
    ComputeComponent
],
  templateUrl: './dashboard2.component.html',
})
export class AppDashboard2Component {
  constructor() {}
}
