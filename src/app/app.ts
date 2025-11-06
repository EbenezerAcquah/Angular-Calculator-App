import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { First } from "./first/first";
import { Second } from "./second/second";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, First, Second],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-102');
  calcResult: number | null = null;
}
