import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WidgetShell } from "@nocti-nexus/widget-shell";

@Component({
  imports: [RouterModule, WidgetShell],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
}
