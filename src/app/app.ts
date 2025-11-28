import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from '@features/counter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
