import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true, // ✅ Needed for standalone apps
})
export class AppComponent {
  title = 'My CV Project';
}
