import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WidgetShell } from "@nocti-nexus/widget-shared";

@Component({
  selector: 'nn-dashboard',
  imports: [
    WidgetShell
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
}
